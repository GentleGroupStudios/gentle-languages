const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-rhetorical-structures', cat: 'style',
  title: 'Rhetorical structures: tricolon, anaphora, parallelism, rhetorical question // Retorik yapılar: üçleme, anafora, koşutluk, retorik soru // Retorske strukture: trikolon, anafora, paralelizam, retoričko pitanje',
  exp: {
    en: `Speeches are written for the **ear**. Listeners cannot re-read, so speakers use structures that create rhythm, emphasis and memorability.

| Device | Example | Effect |
|---|---|---|
| **Tricolon** (*Dreierfigur*) | *Wir wollen nicht klagen, nicht zögern, nicht warten.* | completeness, rhythm |
| **Anaphora** (*Anapher*) – same opening | ***Wir brauchen** Mut. **Wir brauchen** Geduld. **Wir brauchen** einander.* | insistence |
| **Parallelism** – same structure | *Was gestern Vision war, ist heute Plan.* | clarity, balance |
| **Antithesis** – contrast | *Nicht der Lauteste hat recht, sondern der mit den besseren Argumenten.* | sharp contrast |
| **Climax** (*Klimax*) – rising | *Es geht um Arbeitsplätze, um Familien, um die Zukunft unserer Stadt.* | intensification |
| **Rhetorical question** | *Ist das gerecht? Ist das klug? Ist das notwendig?* | engages listeners; answer implied |
| **Chiasmus** – crossed order | *Wir leben nicht, um zu arbeiten – wir arbeiten, um zu leben.* | memorable point |

**Grammar tips**
- In a tricolon, keep the **same grammatical form** in all three parts (three infinitives, three noun phrases, three clauses), ideally with the longest part last.
- Anaphora often repeats a **subject + verb** or a preposition: *Für die Kinder, für die Alten, für alle.*
- *nicht …, sondern …* is the standard frame for antithesis.
- A rhetorical question is often marked by *etwa, denn, wirklich, nicht*: *Ist das **etwa** gerecht?* *Wer würde das **nicht** wollen?*

Use these devices sparingly: three or four per speech are effective; twenty sound manipulative.`,
    tr: `Konuşmalar **kulak** için yazılır. Dinleyici geri dönüp okuyamaz; bu nedenle konuşmacılar ritim, vurgu ve akılda kalıcılık yaratan yapılar kullanır.

| Araç | Örnek | Etki |
|---|---|---|
| **Üçleme** (*Dreierfigur*) | *Wir wollen nicht klagen, nicht zögern, nicht warten.* | bütünlük, ritim |
| **Anafora** – aynı başlangıç | ***Wir brauchen** Mut. **Wir brauchen** Geduld. **Wir brauchen** einander.* | ısrar |
| **Koşutluk** – aynı yapı | *Was gestern Vision war, ist heute Plan.* | açıklık, denge |
| **Karşıtlık** (*Antithese*) | *Nicht der Lauteste hat recht, sondern der mit den besseren Argumenten.* | keskin zıtlık |
| **Klimaks** – yükselen | *Es geht um Arbeitsplätze, um Familien, um die Zukunft unserer Stadt.* | yoğunlaşma |
| **Retorik soru** | *Ist das gerecht? Ist das klug? Ist das notwendig?* | dinleyiciyi katar |
| **Kiazmus** – çapraz sıra | *Wir leben nicht, um zu arbeiten – wir arbeiten, um zu leben.* | akılda kalıcı |

**Dilbilgisi ipuçları**
- Üçlemede üç parçada da **aynı dilbilgisel biçimi** koruyun; en uzun parça en sonda olsun.
- Anafora çoğunlukla **özne + fiil** ya da bir edatı tekrarlar: *Für die Kinder, für die Alten, für alle.*
- Karşıtlık için temel çerçeve *nicht …, sondern …*.
- Retorik soru sıklıkla *etwa, denn, wirklich, nicht* ile işaretlenir: *Ist das **etwa** gerecht?*

Bu araçları ölçülü kullanın: Bir konuşmada üç-dört tane etkilidir; yirmi tane manipülatif görünür.`,
    bs: `Govori se pišu za **uho**. Slušaoci ne mogu ponovo pročitati, zato govornici koriste strukture koje stvaraju ritam, naglasak i pamtljivost.

| Sredstvo | Primjer | Učinak |
|---|---|---|
| **Trikolon** (*Dreierfigur*) | *Wir wollen nicht klagen, nicht zögern, nicht warten.* | cjelovitost, ritam |
| **Anafora** – isti početak | ***Wir brauchen** Mut. **Wir brauchen** Geduld. **Wir brauchen** einander.* | insistiranje |
| **Paralelizam** – ista struktura | *Was gestern Vision war, ist heute Plan.* | jasnoća, ravnoteža |
| **Antiteza** – suprotnost | *Nicht der Lauteste hat recht, sondern der mit den besseren Argumenten.* | oštar kontrast |
| **Klimaks** – gradacija | *Es geht um Arbeitsplätze, um Familien, um die Zukunft unserer Stadt.* | pojačavanje |
| **Retoričko pitanje** | *Ist das gerecht? Ist das klug? Ist das notwendig?* | uključuje slušaoce |
| **Hijazam** – ukršten red | *Wir leben nicht, um zu arbeiten – wir arbeiten, um zu leben.* | pamtljiva poenta |

**Gramatički savjeti**
- U trikolonu zadržite **isti gramatički oblik** u sva tri dijela; najduži dio neka bude posljednji.
- Anafora često ponavlja **subjekat + glagol** ili prijedlog: *Für die Kinder, für die Alten, für alle.*
- Osnovni okvir antiteze je *nicht …, sondern …*.
- Retoričko pitanje često označavaju *etwa, denn, wirklich, nicht*: *Ist das **etwa** gerecht?*

Koristite ova sredstva umjereno: tri-četiri u govoru djeluju snažno; dvadeset zvuči manipulativno.`,
  },
  rules: [
    ['Tricolon: same form three times // Üçleme: üç kez aynı biçim // Trikolon: tri puta isti oblik',
     'Three parallel elements, ideally growing in length. // Üç koşut öğe, tercihen uzunluğu artarak. // Tri paralelna elementa, po mogućnosti rastuće dužine.',
     [['Wir haben zugehört, wir haben nachgedacht, und wir haben uns gemeinsam entschieden.', 'We listened, we reflected, and together we made a decision. // Dinledik, düşündük ve birlikte karar verdik. // Slušali smo, razmislili smo i zajedno smo odlučili.']]],
    ['Antithesis with nicht … sondern // nicht … sondern ile karşıtlık // Antiteza s nicht … sondern',
     'Reject one idea and replace it with another. // Bir fikri reddedip yerine başkasını koyun. // Odbacite jednu ideju i zamijenite je drugom.',
     [['Nicht die Technik entscheidet über unsere Zukunft, sondern wie wir sie nutzen.', 'It is not technology that decides our future, but how we use it. // Geleceğimizi teknoloji değil, onu nasıl kullandığımız belirler. // Ne odlučuje tehnologija o našoj budućnosti, nego kako je koristimo.']]],
    ['Rhetorical question // Retorik soru // Retoričko pitanje',
     'A question whose answer is obvious; particles like etwa or denn signal it. // Yanıtı belli olan soru; etwa ya da denn gibi edatlar bunu gösterir. // Pitanje čiji je odgovor očigledan; čestice etwa ili denn to signaliziraju.',
     [['Wollen wir etwa zusehen, wie unser Viertel verfällt?', 'Do we really want to watch our neighbourhood fall into decay? // Mahallemizin çürümesini seyredecek miyiz yani? // Zar želimo gledati kako naš kvart propada?']]],
  ],
  mist: [
    ['Wir wollen Mut, geduldig sein und einander helfen.', 'Wir brauchen Mut, Geduld und Zusammenhalt.', 'Tricolon: keep the same grammatical form. // Üçleme: aynı biçim. // Trikolon: isti oblik.'],
    ['Nicht der Lauteste hat recht, aber der Klügste.', 'Nicht der Lauteste hat recht, sondern der Klügste.', 'After nicht use sondern for correction. // nicht\'ten sonra düzeltme için sondern. // Nakon nicht za ispravku sondern.'],
  ],
  x: [
    K('word_categorization', [['Trikolon', ['Wir wollen nicht klagen, nicht zögern, nicht warten.']], ['Antithese', ['Nicht Angst, sondern Zuversicht soll uns leiten.']], ['rhetorische Frage', ['Wer von uns hätte das gedacht?']], ['Chiasmus', ['Wir leben nicht, um zu arbeiten – wir arbeiten, um zu leben.']]]),
    I('complete_sentence', 'Ergänzen Sie zu einem Trikolon: Diese Stadt braucht neue Ideen, neue Wege und …', ['neuen Mut.', 'neue Menschen, die sie umsetzen.', 'neues Vertrauen.', 'neue Hoffnung.']),
    C('correct_sentence_selection', 'Welche Antithese ist grammatisch korrekt?', ['Nicht wer viel redet, überzeugt, sondern wer gut zuhört.', 'Nicht wer viel redet, überzeugt, aber wer gut zuhört.', 'Nicht wer viel redet, überzeugt, sondern wer zuhört gut.'], 0),
    M('word_matching', [['Anapher', 'gleicher Satzanfang'], ['Klimax', 'Steigerung'], ['Parallelismus', 'gleicher Satzbau'], ['rhetorische Frage', 'Antwort ist klar']]),
  ],
  rel: ['de-g-stylistic-registers', 'de-g-argumentation-advanced', 'de-g-vorfeld-emphasis'],
},
];
