const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-emphatic-reduplication', level: 'B2', cat: 'word-formation',
  t: 'Reduplication (ikilemeler): masmavi, yavaş yavaş, şırıl şırıl, eş dost, kitap mitap // Verdopplung // Reduplikacija', tr: 'ikilemeler',
  e: {
    en: `## Five kinds of reduplication

### 1. Intensifying prefix (adjectives)
First syllable (up to the first vowel) + **m / p / r / s** + the word:
| base | intensified | | base | intensified |
|---|---|---|---|---|
| mavi | **mas**mavi | | beyaz | **bem**beyaz |
| kara | **kap**kara | | yeşil | **yem**yeşil |
| temiz | **ter**temiz | | sarı | **sap**sarı |
| uzun | **up**uzun | | kırmızı | **kıp**kırmızı |
| dolu | **dop**dolu | | yeni | **yep**yeni |
The consonant is not predictable – learn each form. Some longer forms: *sapasağlam, darmadağın, çırılçıplak*.

### 2. Repeated word
- manner: *yavaş yavaş, güzel güzel, ağır ağır, derin derin*
- distribution / one by one: *ev ev, köy köy, birer birer, ikişer ikişer*
- emphasis on plurality: *kitap kitap* (books and books), *bol bol*

### 3. Onomatopoeia
*şırıl şırıl* (water), *mışıl mışıl* (sleep), *pırıl pırıl* (shine), *harıl harıl* (work hard), *gürül gürül* (roar).

### 4. Fixed word pairs
- synonyms or related: *eş dost, konu komşu, yorgun argın, ufak tefek, apar topar*
- opposites: *er geç, az çok, aşağı yukarı, iyi kötü*
- with a nonsense echo: *ıvır zıvır, eğri büğrü, abur cubur*

### 5. m-reduplication (colloquial)
*kitap mitap, çay may, ödev mödev* = "X and stuff". Words with m- take *falan / filan*.

### Converb pairs
*koşa koşa, güle güle, bile bile* (knowingly), *düşe kalka* (with great difficulty).`,
    de: `## Fünf Arten der Verdopplung

1. **Verstärkungspräfix**: *masmavi, kapkara, tertemiz, upuzun, dopdolu, bembeyaz, yemyeşil, sapsarı, kıpkırmızı, yepyeni* – auswendig lernen.
2. **Wortwiederholung**: Art und Weise (*yavaş yavaş, güzel güzel*), Verteilung (*ev ev, birer birer*), Menge (*bol bol*).
3. **Lautmalerei**: *şırıl şırıl, mışıl mışıl, pırıl pırıl, harıl harıl*.
4. **Feste Paare**: *eş dost, konu komşu, yorgun argın; er geç, az çok, aşağı yukarı; ıvır zıvır, abur cubur*.
5. **m-Verdopplung** (ugs.): *kitap mitap, çay may*; m-Wörter → *falan*.
Konverb-Paare: *koşa koşa, güle güle, bile bile, düşe kalka*.`,
    bs: `## Pet vrsta reduplikacije

1. **Prefiks za pojačanje**: *masmavi, kapkara, tertemiz, upuzun, dopdolu, bembeyaz, yemyeşil, sapsarı, kıpkırmızı, yepyeni* – treba naučiti.
2. **Ponavljanje riječi**: način (*yavaş yavaş, güzel güzel*), raspodjela (*ev ev, birer birer*), količina (*bol bol*).
3. **Onomatopeja**: *şırıl şırıl, mışıl mışıl, pırıl pırıl, harıl harıl*.
4. **Ustaljeni parovi**: *eş dost, konu komşu, yorgun argın; er geç, az çok, aşağı yukarı; ıvır zıvır, abur cubur*.
5. **m-reduplikacija** (kolokvijalno): *kitap mitap, çay may*; riječi na m- → *falan*.
Parovi glagolskih priloga: *koşa koşa, güle güle, bile bile, düşe kalka*.`,
  },
  rules: [
    ['Intensifying prefix // Verstärkungspräfix // Prefiks za pojačanje', 'masmavi · kapkara · tertemiz', [
      ['Çamaşırlar bembeyaz oldu.', 'The laundry came out snow-white. // Die Wäsche wurde blütenweiß. // Veš je postao bijel kao snijeg.'],
    ]],
    ['Repetition, sound words, pairs // Wiederholung, Lautmalerei, Paare // Ponavljanje, onomatopeja, parovi', 'yavaş yavaş · mışıl mışıl · eş dost', [
      ['Bayramda eş dost hep birlikte yemek yedik.', 'At the holiday we ate together with friends and family. // Am Feiertag aßen wir mit Freunden und Verwandten. // Za bajram smo jeli zajedno s rodbinom i prijateljima.'],
    ]],
    ['m-reduplication (colloquial) // m-Verdopplung // m-reduplikacija', 'kitap mitap · müzik falan', [
      ['Spor mor yapmıyor, sonra yoruluyorum diyor.', 'He doesn\'t do sport or anything, and then says he gets tired. // Er macht keinen Sport oder so und sagt dann, er sei müde. // Ne bavi se sportom ni ničim, pa onda kaže da se umara.'],
    ]],
  ],
  mist: [
    ['mavmavi', 'masmavi', 'The linking consonant must be learned. // Der Konsonant ist fest. // Suglasnik se uči.'],
    ['müzik müzik (meant: music and stuff)', 'müzik falan', 'm-words don\'t take m-reduplication. // m-Wörter → falan. // Riječi na m- → falan.'],
    ['Raporda kitap mitap listesi var.', 'Raporda kitap ve benzeri materyallerin listesi var.', 'm-reduplication is too informal for writing. // Zu umgangssprachlich. // Previše kolokvijalno.'],
  ],
  x: [
    M('word_matching', [['kara', 'kapkara'], ['temiz', 'tertemiz'], ['yeni', 'yepyeni'], ['kırmızı', 'kıpkırmızı']]),
    Z('fill_blank', 'Bebek mışıl ___ uyuyor. · Er ___ öğrenecekler. · Çay ___ içelim mi?', ['mışıl :: mışıl,şırıl,pırıl', 'geç :: geç,erken,az', 'may :: may,çay,bay']),
    C('correct_sentence_selection', 'Which is the correct intensified form of "sarı"? // Richtige Form von „sarı“? // Tačan oblik od „sarı“?', ['sapsarı', 'sassarı', 'samsarı'], 0),
    I('translate_sentence', 'Translate: The room was spotless. // Übersetze. // Prevedi.', 'Oda tertemizdi.|Oda tertemiz idi.'),
  ],
  rel: 'adjectives colloquial-forms word-formation',
};
