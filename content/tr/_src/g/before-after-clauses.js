const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-before-after-clauses', level: 'A2', cat: 'subordinate-clauses',
  t: 'Before and after: -mAdAn önce, -DIktAn sonra // Vorher und nachher: -mAdAn önce, -DIktAn sonra // Prije i poslije: -mAdAn önce, -DIktAn sonra', tr: 'Önce ve sonra: -mAdAn önce, -DIktAn sonra',
  e: {
    en: `## "Before eating", "after eating"

### 1. With nouns: -DAn önce / -DAn sonra
You already know: *yemek**ten** önce* (before the meal), *ders**ten** sonra* (after the lesson), *saat beş**ten** sonra*. The noun takes the **ablative**.

### 2. With verbs – before: stem + -mAdAn önce
| verb | before … |
|---|---|
| yemek | ye**meden** önce – before eating |
| yatmak | yat**madan** önce – before going to bed |
| çıkmak | çık**madan** önce – before leaving |

> Bu ilacı **yatmadan önce** için. – Take this medicine before going to bed.

The form looks negative (-mA-), but the meaning is simply *before*. The suffix never changes for person – the subject is clear from the main verb.

### 3. With verbs – after: stem + -DIktAn sonra
| verb | after … |
|---|---|
| yemek | ye**dikten** sonra – after eating |
| almak | al**dıktan** sonra – after taking |
| uyumak | uyu**duktan** sonra – after sleeping |
| içmek | iç**tikten** sonra – after drinking |

**D** becomes **t** after voiceless consonants (iç-**t**ikten, kalk-**t**ıktan); **I** follows four-way harmony.

> **Yemek yedikten sonra** dişlerini fırçala. – Brush your teeth after eating.

### Order
The *önce/sonra* clause comes **first**, the main verb at the end:
*Kahvaltı **yaptıktan sonra** işe gidiyorum.*

### Bonus: -mAdAn alone = without
*Kahvaltı yap**madan** çıktım.* – I left without having breakfast.`,
    de: `## „Vor dem Essen“, „nach dem Essen“

### 1. Mit Nomen: -DAn önce / -DAn sonra
*yemekten önce* (vor dem Essen), *dersten sonra* (nach dem Unterricht) – Nomen im **Ablativ**.

### 2. Mit Verben – bevor: Stamm + -mAdAn önce
*yemeden önce* (bevor man isst), *yatmadan önce* (vor dem Schlafengehen), *çıkmadan önce* (bevor man geht).
> Bu ilacı yatmadan önce için. – Nehmen Sie dieses Medikament vor dem Schlafengehen.

Die Form sieht verneint aus (-mA-), bedeutet aber einfach *bevor*. Sie ändert sich nicht nach Person.

### 3. Mit Verben – nachdem: Stamm + -DIktAn sonra
*yedikten sonra* (nach dem Essen), *aldıktan sonra* (nachdem man genommen hat), *içtikten sonra* (nach dem Trinken). D → t nach stimmlosen Konsonanten.
> Yemek yedikten sonra dişlerini fırçala.

### Bonus: -mAdAn allein = ohne zu
*Kahvaltı yapmadan çıktım.* – Ich bin ohne Frühstück gegangen.`,
    bs: `## „Prije jela“, „poslije jela“

### 1. S imenicama: -DAn önce / -DAn sonra
*yemekten önce* (prije jela), *dersten sonra* (poslije časa) – imenica u **ablativu**.

### 2. S glagolima – prije nego: osnova + -mAdAn önce
*yemeden önce* (prije nego što jedeš), *yatmadan önce* (prije spavanja), *çıkmadan önce* (prije izlaska).
> Bu ilacı yatmadan önce için. – Ovaj lijek pijte prije spavanja.

Oblik izgleda odrično (-mA-), ali znači samo *prije nego*. Ne mijenja se po licu.

### 3. S glagolima – nakon što: osnova + -DIktAn sonra
*yedikten sonra* (nakon jela), *aldıktan sonra* (nakon što uzmeš), *içtikten sonra* (nakon pića). D → t iza bezvučnih suglasnika.
> Yemek yedikten sonra dişlerini fırçala.

### Bonus: samo -mAdAn = bez da
*Kahvaltı yapmadan çıktım.* – Izašao sam bez doručka.`,
  },
  rules: [
    ['Before: -mAdAn önce // Bevor: -mAdAn önce // Prije: -mAdAn önce', 'Two-way harmony: -madan / -meden. // Zweifache Harmonie. // Dvostruka harmonija.', [
      ['Çıkmadan önce ışıkları kapat.', 'Turn off the lights before you leave. // Mach das Licht aus, bevor du gehst. // Ugasi svjetla prije nego što izađeš.'],
      ['Eczaneye gitmeden önce reçeteni al.', 'Take your prescription before going to the pharmacy. // Nimm dein Rezept mit, bevor du zur Apotheke gehst. // Uzmi recept prije nego što odeš u apoteku.'],
    ]],
    ['After: -DIktAn sonra // Nachdem: -DIktAn sonra // Nakon: -DIktAn sonra', 'Four-way harmony; D/t. // Vierfache Harmonie; D/t. // Četverostruka harmonija; D/t.', [
      ['İlacı içtikten sonra biraz uyudum.', 'After taking the medicine I slept a bit. // Nachdem ich das Medikament genommen hatte, habe ich etwas geschlafen. // Nakon što sam popio lijek, malo sam spavao.'],
      ['Okul bittikten sonra Türkiye\'ye taşındık.', 'After school finished we moved to Türkiye. // Nach der Schule sind wir in die Türkei gezogen. // Nakon što je škola završila, preselili smo se u Tursku.'],
    ]],
  ],
  mist: [
    ['yedikten önce', 'yemeden önce', 'Before + verb = -mAdAn önce. // Vor + Verb = -mAdAn önce. // Prije + glagol = -mAdAn önce.'],
    ['içdikten sonra', 'içtikten sonra', 'ç is voiceless → t. // ç ist stimmlos → t. // ç je bezvučan → t.'],
    ['yemeden sonra', 'yedikten sonra', 'After = -DIktAn sonra. // Nach = -DIktAn sonra. // Poslije = -DIktAn sonra.'],
  ],
  x: [
    Z('affix_exercise', 'Yat___ önce dişlerini fırçala. · Yemek ye___ sonra yürüyüş yapalım. · İlacı iç___ sonra su iç.', ['madan :: madan,dıktan,meden', 'dikten :: dikten,meden,tikten', 'tikten :: tikten,dikten,meden']),
    C('correct_sentence_selection', 'Take the tablet after eating. // Nimm die Tablette nach dem Essen. // Popij tabletu nakon jela.', ['Yemek yedikten sonra hapı iç.', 'Yemek yemeden sonra hapı iç.', 'Yemek yediden sonra hapı iç.'], 0),
    I('translate_sentence', 'Translate: I drink a glass of water before sleeping. // Übersetze: Vor dem Schlafen trinke ich ein Glas Wasser. // Prevedi: Prije spavanja popijem čašu vode.', 'Uyumadan önce bir bardak su içiyorum.|Uyumadan önce bir bardak su içerim.|Yatmadan önce bir bardak su içiyorum.|Yatmadan önce bir bardak su içerim.'),
  ],
  rel: 'ablative-case past-tense-di postpositions-basic time-expressions',
};
