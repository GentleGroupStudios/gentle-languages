const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-necessitative-meli', level: 'A2', cat: 'verbs',
  t: 'Must / should: -mAlI (gitmeliyim) // Müssen / sollen: -mAlI (gitmeliyim) // Morati / trebati: -mAlI (gitmeliyim)', tr: 'Gereklilik kipi: -mAlI',
  e: {
    en: `## "You should rest": -mAlI

The suffix **-mAlI** (-malı / -meli) expresses **necessity, duty or strong advice**: *must, have to, should, ought to*. It is the classic form for a doctor's advice.

### Forms (two-way harmony: a/e, then ı/i)
| | gitmek | yatmak |
|---|---|---|
| ben | git**meliyim** | yat**malıyım** |
| sen | git**melisin** | yat**malısın** |
| o | git**meli** | yat**malı** |
| biz | git**meliyiz** | yat**malıyız** |
| siz | git**melisiniz** | yat**malısınız** |
| onlar | git**meliler** | yat**malılar** |

The endings are the same as with nouns (*öğrenciyim, öğrencisin …*): **-mAlI + y + Im**.

### Negative: -mA + mAlI
*Sigara içme**meli**sin.* – You shouldn't smoke.
*Geç kal**mamalı**yız.* – We mustn't be late.

### Question: -mAlI + mI + person (separate)
*Ne yap**malıyım**?* – What should I do?
*İlacı aç karnına iç**meli** **miyim**?* – Should I take the medicine on an empty stomach?

### -mAlI, lazım/gerek or zorunda?
- **-mAlI**: advice or inner duty – *Daha çok uyumalısın.*
- **-mAsI lazım / gerek**: a practical need – *Eczaneye gitmem lazım.*
- **zorunda** (later): an obligation from outside – *Rapor almak zorundayım.*

In everyday speech they often overlap.`,
    de: `## „Du solltest dich ausruhen“: -mAlI

**-mAlI** (-malı / -meli) drückt **Notwendigkeit, Pflicht oder dringenden Rat** aus: *müssen, sollen, sollte*. Die typische Form für ärztliche Ratschläge.

### Formen
| | gitmek | yatmak |
|---|---|---|
| ben | gitmeliyim | yatmalıyım |
| sen | gitmelisin | yatmalısın |
| o | gitmeli | yatmalı |
| biz | gitmeliyiz | yatmalıyız |
| siz | gitmelisiniz | yatmalısınız |
| onlar | gitmeliler | yatmalılar |

### Verneinung: -mA + mAlI
*Sigara içmemelisin.* – Du solltest nicht rauchen.

### Frage: -mAlI + mI + Person (getrennt)
*Ne yapmalıyım?* – Was soll ich tun? *İlacı aç karnına içmeli miyim?* – Soll ich das Medikament auf nüchternen Magen nehmen?

### -mAlI, lazım/gerek oder zorunda?
**-mAlI** = Rat/innere Pflicht; **-mAsI lazım** = praktischer Bedarf; **zorunda** = Zwang von außen (später). Im Alltag überschneiden sie sich oft.`,
    bs: `## „Trebaš se odmoriti“: -mAlI

Nastavak **-mAlI** (-malı / -meli) izražava **nužnost, dužnost ili jak savjet**: *morati, trebati*. To je tipičan oblik za savjet ljekara.

### Oblici
| | gitmek | yatmak |
|---|---|---|
| ben | gitmeliyim | yatmalıyım |
| sen | gitmelisin | yatmalısın |
| o | gitmeli | yatmalı |
| biz | gitmeliyiz | yatmalıyız |
| siz | gitmelisiniz | yatmalısınız |
| onlar | gitmeliler | yatmalılar |

### Odrično: -mA + mAlI
*Sigara içmemelisin.* – Ne bi trebao pušiti.

### Pitanje: -mAlI + mI + lice (odvojeno)
*Ne yapmalıyım?* – Šta trebam uraditi? *İlacı aç karnına içmeli miyim?* – Trebam li lijek piti na prazan stomak?

### -mAlI, lazım/gerek ili zorunda?
**-mAlI** = savjet/unutrašnja obaveza; **-mAsI lazım** = praktična potreba; **zorunda** = obaveza izvana (kasnije). U svakodnevnom govoru se često preklapaju.`,
  },
  rules: [
    ['Form // Bildung // Tvorba', 'stem + -mAlI + personal ending (-yIm, -sIn, –, -yIz, -sInIz, -lAr) // Stamm + -mAlI + Personalendung // osnova + -mAlI + lični nastavak', [
      ['Bol su içmelisiniz.', 'You should drink plenty of water. // Sie sollten viel Wasser trinken. // Trebate piti mnogo vode.'],
      ['Yarın erken kalkmalıyım.', 'I have to get up early tomorrow. // Ich muss morgen früh aufstehen. // Sutra moram rano ustati.'],
    ]],
    ['Negative and question // Verneinung und Frage // Odrično i pitanje', '-mAmAlI; -mAlI mIyIm? // -mAmAlI; -mAlI mIyIm? // -mAmAlI; -mAlI mIyIm?', [
      ['Bu ilaçla alkol içmemelisiniz.', 'You mustn\'t drink alcohol with this medicine. // Mit diesem Medikament dürfen Sie keinen Alkohol trinken. // Uz ovaj lijek ne smijete piti alkohol.'],
      ['Doktora gitmeli miyim?', 'Should I go to the doctor? // Sollte ich zum Arzt gehen? // Trebam li ići doktoru?'],
    ]],
  ],
  mist: [
    ['Gitmelıyım.', 'Gitmeliyim.', 'Harmony follows the stem: git → -meli-. // Harmonie nach dem Stamm. // Harmonija prema osnovi.'],
    ['Sigara içmalısın.', 'Sigara içmelisin.', 'iç has a front vowel → -meli. // Vorderer Vokal → -meli. // Prednji vokal → -meli.'],
    ['Ne yapmalıyım mı?', 'Ne yapmalıyım?', 'No mI with a question word. // Kein mI bei Fragewort. // Bez mI uz upitnu riječ.'],
  ],
  x: [
    Z('affix_exercise', 'Sen daha çok uyu___. · Biz sağlıklı ye___. · Siz sigara iç___.', ['malısın :: malısın,melisin,malıyım', 'meliyiz :: meliyiz,malıyız,meliler', 'memelisiniz :: memelisiniz,melisiniz,mamalısınız']),
    M('word_matching', [['Başım ağrıyor.', 'Biraz dinlenmelisin.'], ['Çok öksürüyorum.', 'Sigarayı bırakmalısın.'], ['Kilo aldım.', 'Daha çok yürümelisin.']], { i: 'Match the problem and the advice. // Ordne Problem und Rat zu. // Spoji problem i savjet.' }),
    I('translate_sentence', 'Translate: You shouldn\'t eat so much sugar. // Übersetze: Du solltest nicht so viel Zucker essen. // Prevedi: Ne bi trebao jesti toliko šećera.', 'Bu kadar çok şeker yememelisin.|Bu kadar şeker yememelisin.|Çok şeker yememelisin.'),
  ],
  rel: 'need-gerek-lazim zorunda-obligation imperative-polite present-continuous',
};
