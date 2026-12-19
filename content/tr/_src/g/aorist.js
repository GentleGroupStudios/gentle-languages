const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-aorist', level: 'A2', cat: 'verbs',
  t: 'The aorist (simple present): okur, yapar, gelir – yapmaz // Der Aorist (allgemeines Präsens): okur, yapar, gelir – yapmaz // Aorist (opće sadašnje vrijeme): okur, yapar, gelir – yapmaz', tr: 'Geniş zaman',
  e: {
    en: `## The aorist: habits, facts, offers

-Iyor (present continuous) = what is happening now or these days. The **aorist** = what you do **in general**, timeless facts, offers and promises:

- *Her sabah çay **içerim**.* – I drink tea every morning. (habit)
- *Kediler süt **sever**.* – Cats like milk. (general fact)
- *Kapıyı **açar mısınız**?* – Would you open the door? (polite request)
- *Yarın **ararım**.* – I'll call tomorrow. (promise)

### Forming the positive
| stem | suffix | example |
|---|---|---|
| ends in a vowel | **-r** | oku**r**, bekle**r**, ye → yer |
| one syllable + consonant | **-Ar** (a/e) | yap**ar**, iç**er**, git → gid**er** |
| two+ syllables | **-Ir** (ı/i/u/ü) | çalış**ır**, otur**ur**, öğren**ir** |
| 13 exceptions (one syllable) | **-Ir** | al**ır**, bil**ir**, bul**ur**, dur**ur**, gel**ir**, gör**ür**, kal**ır**, ol**ur**, öl**ür**, san**ır**, var**ır**, ver**ir**, vur**ur** |

### Personal endings (same as "to be")
| | yapmak | gelmek |
|---|---|---|
| ben | yapar**ım** | gelir**im** |
| sen | yapar**sın** | gelir**sin** |
| o | yapar | gelir |
| biz | yapar**ız** | gelir**iz** |
| siz | yapar**sınız** | gelir**siniz** |
| onlar | yapar**lar** | gelir**ler** |

### Questions
*Yapar mısın? Gelir misiniz? Çay içer mi?* – mI after the aorist, carrying the personal ending.

The negative (*yapmam, yapmaz*) is irregular – see the next lesson.`,
    de: `## Der Aorist: Gewohnheiten, Tatsachen, Angebote

-Iyor = was gerade / zurzeit passiert. Der **Aorist** = was man **allgemein** tut, zeitlose Tatsachen, Angebote und Versprechen:

- *Her sabah çay **içerim**.* – Ich trinke jeden Morgen Tee.
- *Kediler süt **sever**.* – Katzen mögen Milch.
- *Kapıyı **açar mısınız**?* – Würden Sie die Tür öffnen?
- *Yarın **ararım**.* – Ich rufe morgen an. (Versprechen)

### Bildung
| Stamm | Endung | Beispiel |
|---|---|---|
| auf Vokal | **-r** | okur, bekler |
| einsilbig + Konsonant | **-Ar** | yapar, içer, gider |
| mehrsilbig | **-Ir** | çalışır, oturur, öğrenir |
| 13 Ausnahmen | **-Ir** | alır, bilir, bulur, durur, gelir, görür, kalır, olur, ölür, sanır, varır, verir, vurur |

### Personalendungen
*yaparım, yaparsın, yapar, yaparız, yaparsınız, yaparlar*

### Fragen
*Yapar mısın? Gelir misiniz?*

Die Verneinung (*yapmam, yapmaz*) ist unregelmäßig – nächste Lektion.`,
    bs: `## Aorist: navike, činjenice, ponude

-Iyor = ono što se dešava sada ili ovih dana. **Aorist** = ono što radiš **općenito**, bezvremenske činjenice, ponude i obećanja:

- *Her sabah çay **içerim**.* – Svako jutro pijem čaj.
- *Kediler süt **sever**.* – Mačke vole mlijeko.
- *Kapıyı **açar mısınız**?* – Biste li otvorili vrata?
- *Yarın **ararım**.* – Nazvat ću sutra. (obećanje)

Pažnja: turski „aorist“ nije isto što i bosanski aorist (*rekoh, dođoh*)! Turski aorist je opće sadašnje vrijeme.

### Građenje
| osnova | nastavak | primjer |
|---|---|---|
| na vokal | **-r** | okur, bekler |
| jednosložna + suglasnik | **-Ar** | yapar, içer, gider |
| višesložna | **-Ir** | çalışır, oturur, öğrenir |
| 13 izuzetaka | **-Ir** | alır, bilir, bulur, durur, gelir, görür, kalır, olur, ölür, sanır, varır, verir, vurur |

### Lični nastavci
*yaparım, yaparsın, yapar, yaparız, yaparsınız, yaparlar*

### Pitanja
*Yapar mısın? Gelir misiniz?*

Odrični oblik (*yapmam, yapmaz*) je nepravilan – sljedeća lekcija.`,
  },
  rules: [
    ['-r / -Ar / -Ir', 'Vowel stem: -r; one syllable: -Ar (13 exceptions -Ir); longer stems: -Ir. // Vokalstamm: -r; einsilbig: -Ar (13 Ausnahmen -Ir); mehrsilbig: -Ir. // Vokalna osnova: -r; jednosložna: -Ar (13 izuzetaka -Ir); višesložna: -Ir.', [
      ['Babam her akşam gazete okur.', 'My father reads the paper every evening. // Mein Vater liest jeden Abend Zeitung. // Otac svako veče čita novine.'],
      ['Hafta sonları geç kalkarım.', 'At weekends I get up late. // Am Wochenende stehe ich spät auf. // Vikendom kasno ustajem.'],
      ['Annem çok güzel yemek pişirir.', 'My mother cooks very well. // Meine Mutter kocht sehr gut. // Mama jako dobro kuha.'],
    ]],
    ['Negative -mAz // Verneinung -mAz // Odrično -mAz', 'ben -mAm, sen -mAzsIn, o -mAz, biz -mAyIz, siz -mAzsInIz, onlar -mAzlAr. // ben -mAm, sen -mAzsIn, o -mAz, biz -mAyIz … // ben -mAm, sen -mAzsIn, o -mAz, biz -mAyIz …', [
      ['Ben et yemem.', 'I don\'t eat meat. // Ich esse kein Fleisch. // Ne jedem meso.'],
      ['Kardeşim hiç kitap okumaz.', 'My brother never reads books. // Mein Bruder liest nie Bücher. // Brat nikad ne čita knjige.'],
    ]],
    ['Offers and requests // Angebote und Bitten // Ponude i molbe', 'A 2nd-person aorist question = offer or polite request. // Aorist-Frage in der 2. Person = Angebot oder höfliche Bitte. // Pitanje u aoristu u 2. licu = ponuda ili ljubazna molba.', [
      ['Bir çay içer misiniz?', 'Would you like a tea? // Möchten Sie einen Tee? // Hoćete li čaj?'],
      ['Pencereyi açar mısın?', 'Would you open the window? // Machst du das Fenster auf? // Hoćeš li otvoriti prozor?'],
    ]],
  ],
  mist: [
    ['Ben gelerim.', 'Ben gelirim.', 'gel- is one of the 13 exceptions: -Ir. // gel- ist eine der 13 Ausnahmen. // gel- je jedan od 13 izuzetaka.'],
    ['Ben yapmazım.', 'Ben yapmam.', '1st person negative: -mAm, -mAyIz. // 1. Person verneint: -mAm, -mAyIz. // 1. lice odrično: -mAm, -mAyIz.'],
    ['Okuyur.', 'Okur.', 'Vowel stem + -r only. // Vokalstamm + nur -r. // Vokalna osnova + samo -r.'],
    ['Gitir.', 'Gider.', 'git → gider (one syllable -Ar, t → d). // git → gider. // git → gider.'],
  ],
  x: [
    Z('affix_exercise', 'oku___ · yap___ · çalış___ · gel___', ['r :: r,ar,ır', 'ar :: ar,ır,r', 'ır :: ır,ar,er', 'ir :: ir,er,r']),
    M('word_matching', [['yapmak', 'yapmaz'], ['gelmek', 'gelmez'], ['okumak', 'okumaz'], ['içmek', 'içmez']], { i: 'Match infinitive and negative aorist (o). // Ordne Infinitiv und verneinten Aorist (o) zu. // Spoji infinitiv i odrični aorist (o).' }),
    C('tense_selection', 'Ben genellikle sabah yedide ___. // Ich stehe normalerweise um sieben auf. // Obično ustajem u sedam.', ['kalkarım', 'kalkıyorum şimdi', 'kalktım'], 0),
  ],
  rel: 'present-continuous verb-negation-me polite-requests ability-ebil past-habitual-irdi',
};
