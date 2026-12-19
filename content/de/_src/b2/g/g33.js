const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-vorfeld-emphasis', cat: 'word-order',
  title: 'Emphasis through the Vorfeld (position 1) // Ön alan (1. konum) ile vurgu // Naglašavanje preko predpolja (prvo mjesto)',
  exp: {
    en: `In a German main clause the conjugated verb is in position 2. Position 1 – the **Vorfeld** – can be filled by almost any element. What you put there is a **choice of emphasis and text flow**.

**Neutral**: subject or a time/place adverb in the Vorfeld.
*Ich habe diesen Film nie verstanden.*

**Emphasis / contrast**: put another element first.
- object: ***Diesen Film** habe ich nie verstanden.* (this film – unlike others)
- adverb: ***Nie** habe ich so gelacht.*
- adjective/predicate: ***Schwierig** ist das nicht.*
- participle or infinitive: ***Gelesen** habe ich das Buch, aber nicht verstanden.* / ***Verstehen** kann ich Bairisch, aber sprechen nicht.*
- subordinate clause: ***Dass sie drei Sprachen spricht**, wusste ich nicht.*

**Contrast pairs** often have two focus elements:
*Das Buch hat er gelesen, den Film nicht.* – *Schwäbisch verstehe ich gut, Schweizerdeutsch kaum.*

**Text connection (Thema-Rhema)**: known information tends to go first, new information later. The Vorfeld often links to the previous sentence:
*Ich habe einen Dialektkurs gemacht. **Dieser Kurs** hat mir sehr geholfen.* / *… **Dabei** habe ich gemerkt, …*

**Remember**
- Only **one** element (one constituent) in the Vorfeld – but it can be long: *Den neuen Roman meiner Lieblingsautorin aus Graz habe ich gestern gekauft.*
- When the subject is not in position 1, it comes right after the verb: *Gestern **habe ich** …*`,
    tr: `Almanca ana cümlede çekimli fiil 2. konumdadır. 1. konum – **Vorfeld (ön alan)** – neredeyse her öğeyle doldurulabilir. Oraya ne koyduğunuz bir **vurgu ve metin akışı tercihidir**.

**Nötr**: ön alanda özne veya zaman/yer zarfı.
*Ich habe diesen Film nie verstanden.*

**Vurgu / karşıtlık**: başka bir öğeyi başa alın.
- nesne: ***Diesen Film** habe ich nie verstanden.* (özellikle bu filmi)
- zarf: ***Nie** habe ich so gelacht.* (Hiç bu kadar gülmemiştim.)
- sıfat: ***Schwierig** ist das nicht.*
- ortaç veya mastar: ***Verstehen** kann ich Bairisch, aber sprechen nicht.* (Bavyeracayı anlayabiliyorum ama konuşamıyorum.)
- yan cümle: ***Dass sie drei Sprachen spricht**, wusste ich nicht.*

**Karşıtlık çiftleri**: *Das Buch hat er gelesen, den Film nicht.*

**Metin bağlantısı**: bilinen bilgi başa, yeni bilgi sona eğilimlidir: *Ich habe einen Dialektkurs gemacht. **Dieser Kurs** hat mir sehr geholfen.*

**Unutmayın**
- Ön alanda yalnızca **bir** öğe olur – ama uzun olabilir.
- Özne 1. konumda değilse fiilden hemen sonra gelir: *Gestern **habe ich** …*`,
    bs: `U njemačkoj glavnoj rečenici konjugovani glagol je na drugom mjestu. Prvo mjesto – **Vorfeld (predpolje)** – može popuniti skoro svaki element. Šta tu stavite je **izbor naglaska i toka teksta** – slično kao u bosanskom, gdje je red riječi slobodan, ali ovdje glagol mora ostati drugi.

**Neutralno**: subjekat ili priloška oznaka vremena/mjesta u predpolju.
*Ich habe diesen Film nie verstanden.*

**Naglasak / kontrast**: stavite drugi element na početak.
- objekat: ***Diesen Film** habe ich nie verstanden.* (baš ovaj film)
- prilog: ***Nie** habe ich so gelacht.* (Nikad se nisam tako smijao.)
- pridjev: ***Schwierig** ist das nicht.*
- particip ili infinitiv: ***Verstehen** kann ich Bairisch, aber sprechen nicht.* (Razumjeti razumijem bavarski, ali ne govorim ga.)
- zavisna rečenica: ***Dass sie drei Sprachen spricht**, wusste ich nicht.*

**Kontrastni parovi**: *Das Buch hat er gelesen, den Film nicht.*

**Povezivanje teksta**: poznata informacija ide naprijed, nova kasnije: *Ich habe einen Dialektkurs gemacht. **Dieser Kurs** hat mir sehr geholfen.*

**Zapamtite**
- U predpolju je samo **jedan** element – ali može biti dug.
- Ako subjekat nije na prvom mjestu, dolazi odmah iza glagola: *Gestern **habe ich** …*`,
  },
  rules: [
    [t3('Objekt im Vorfeld'), 'emphasis or contrast on the object // nesneye vurgu veya karşıtlık // naglasak ili kontrast na objektu',
     [['Diesen Dialekt verstehe ich überhaupt nicht.', "This dialect I don't understand at all. // Bu lehçeyi hiç anlamıyorum. // Ovaj dijalekt uopšte ne razumijem."]]],
    [t3('Infinitiv / Partizip im Vorfeld'), 'contrast between two actions // iki eylem arasında karşıtlık // kontrast između dvije radnje',
     [['Verstehen kann ich Schweizerdeutsch, sprechen leider nicht.', "Understand Swiss German I can – speak it, unfortunately not. // İsviçre Almancasını anlayabiliyorum, ama maalesef konuşamıyorum. // Razumjeti razumijem švicarski njemački, ali ga nažalost ne govorim."]]],
    [t3('Rückbezug im Vorfeld'), 'linking to the previous sentence // önceki cümleye bağlanma // povezivanje s prethodnom rečenicom',
     [['Meine Oma sprach nur Plattdeutsch. Von ihr habe ich meine ersten Wörter gelernt.', "My grandma only spoke Low German. From her I learned my first words. // Büyükannem sadece Aşağı Almanca konuşurdu. İlk sözcüklerimi ondan öğrendim. // Moja baka je govorila samo donjonjemački. Od nje sam naučio prve riječi."]]],
  ],
  mist: [
    ['Diesen Film ich habe nie verstanden.', 'Diesen Film habe ich nie verstanden.', 'Verb in position 2. // Fiil 2. konumda. // Glagol na drugom mjestu.'],
    ['Gestern ich habe Dialekt gehört.', 'Gestern habe ich Dialekt gehört.', 'Subject after the verb when something else is first. // Başka bir öğe öndeyse özne fiilden sonra. // Subjekat poslije glagola kad je nešto drugo prvo.'],
  ],
  x: [
    I('sentence_transformation', 'Betonen Sie das Objekt: Ich habe diesen Film nie verstanden.', ['Diesen Film habe ich nie verstanden.']),
    O('word_ordering', 'Bilden Sie einen Satz mit Kontrast (Infinitiv zuerst).', 'Verstehen || kann || ich || Bairisch || , || sprechen || nicht'),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Nie habe ich so viele Dialekte gehört.', 'Nie ich habe so viele Dialekte gehört.', 'Nie habe so viele Dialekte ich gehört.'], 0),
    C('mc_comprehension', 'Welcher Satz betont einen Kontrast?', ['Das Buch hat er gelesen, den Film nicht.', 'Er hat das Buch gelesen.', 'Er hat gestern ein Buch gelesen.'], 0),
  ],
  rel: ['de-g-word-order-midfield', 'de-g-es-functions', 'de-g-word-order-v2'],
},
];
