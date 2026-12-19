const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-opinion-expressions', level: 'A2', cat: 'communication',
  t: 'Giving opinions, agreeing and disagreeing: bence, bana göre, sanırım, -DIğInI düşünüyorum, katılıyorum // Meinungen, Zustimmung, Widerspruch // Mišljenje, slaganje i neslaganje',
  tr: 'Görüş bildirme, katılma ve karşı çıkma',
  e: {
    en: `## In my opinion…

### Giving your opinion
| expression | example |
|---|---|
| **Bence** … – I think / in my opinion | **Bence** bu film çok güzel. |
| **Bana göre** … – according to me | **Bana göre** köyde yaşamak daha sağlıklı. |
| **Sanırım / Galiba** … – I suppose, probably | **Sanırım** yarın yağmur yağacak. |
| **Bana kalırsa** … – if you ask me | **Bana kalırsa** çok pahalı. |
| **Bence de** – I think so too | – Film harikaydı. – **Bence de!** |
| … **diye düşünüyorum** – I think that … | Bu iş zor **diye düşünüyorum**. |

**diye düşünüyorum** is easy: put a full sentence before it. (At B1 you will learn the more formal *-DIğInI düşünüyorum*: *zor olduğunu düşünüyorum*.)

The same works with other people: **sence?** (what do you think?), **size göre**, **ona göre**.
> **Sence** hangisi daha iyi? – Which one do you think is better?

### Agreeing
- **Katılıyorum.** / **Sana/Size katılıyorum.** – I agree (with you). (katılmak + dative!)
- **Haklısın / Haklısınız.** – You're right.
- **Kesinlikle!** – Absolutely!
- **Aynen öyle.** – Exactly.

### Disagreeing (politely)
- **Katılmıyorum.** – I don't agree.
- **Bence öyle değil.** – I don't think so.
- **Haklısın ama…** – You're right, but…
- **Bilmiyorum, emin değilim.** – I don't know, I'm not sure.
- **Bir yandan… diğer yandan…** – On the one hand… on the other hand…

⚠ Turks often soften disagreement: *Haklısın ama bence…* sounds friendlier than a direct *Hayır, yanlış!*`,
    de: `## Meiner Meinung nach …

**Bence** (ich finde), **Bana göre** (meiner Meinung nach), **Sanırım / Galiba** (ich glaube, wahrscheinlich), **Bana kalırsa** (wenn du mich fragst), **Bence de** (finde ich auch), **… diye düşünüyorum** (ich denke, dass …) – davor ein ganzer Satz: *Bu iş zor diye düşünüyorum.*

Andere fragen: **Sence?** (Was meinst du?), **Size göre?**

**Zustimmen:** *Katılıyorum / Sana katılıyorum* (katılmak + Dativ!), *Haklısın*, *Kesinlikle!*, *Aynen öyle.*
**Widersprechen:** *Katılmıyorum*, *Bence öyle değil*, *Haklısın ama…*, *Emin değilim*, *Bir yandan … diğer yandan …*

⚠ Widerspruch wird oft abgeschwächt: *Haklısın ama bence…*`,
    bs: `## Po mom mišljenju…

**Bence** (ja mislim), **Bana göre** (po meni), **Sanırım / Galiba** (pretpostavljam, vjerovatno), **Bana kalırsa** (ako mene pitaš), **Bence de** (i ja mislim), **… diye düşünüyorum** (mislim da…) – ispred cijela rečenica: *Bu iş zor diye düşünüyorum.*

Pitati druge: **Sence?** (Šta ti misliš?), **Size göre?**

**Slaganje:** *Katılıyorum / Sana katılıyorum* (katılmak + dativ!), *Haklısın*, *Kesinlikle!*, *Aynen öyle.*
**Neslaganje:** *Katılmıyorum*, *Bence öyle değil*, *Haklısın ama…*, *Emin değilim*, *Bir yandan … diğer yandan …*

⚠ Neslaganje se često ublažava: *Haklısın ama bence…*`,
  },
  rules: [
    ['Opinion // Meinung // Mišljenje', 'bence / bana göre / sanırım + sentence; sentence + diye düşünüyorum. // + Satz. // + rečenica.', [
      ['Bence İstanbul çok kalabalık.', 'I think Istanbul is very crowded. // Ich finde Istanbul sehr voll. // Mislim da je Istanbul prenapučen.'],
      ['Bu kitap çocuklar için zor diye düşünüyorum.', 'I think this book is difficult for children. // Ich denke, das Buch ist schwer für Kinder. // Mislim da je ova knjiga teška za djecu.'],
    ]],
    ['Agree / disagree // Zustimmen / widersprechen // Slagati se / ne slagati se', 'katılmak + dative: sana katılıyorum. // katılmak + Dativ. // katılmak + dativ.', [
      ['Size tamamen katılıyorum.', 'I completely agree with you. // Ich stimme Ihnen völlig zu. // Potpuno se slažem s vama.'],
      ['Haklısın ama bence fiyatı çok yüksek.', 'You\'re right, but I think the price is too high. // Du hast recht, aber der Preis ist zu hoch. // U pravu si, ali mislim da je cijena previsoka.'],
    ]],
  ],
  mist: [
    ['Seni katılıyorum.', 'Sana katılıyorum.', 'katılmak takes the dative. // Dativ. // Dativ.'],
    ['Ben bence…', 'Bence…', 'bence already means "in my opinion". // bence enthält schon „ich“. // bence već znači „po meni“.'],
    ['Bence de değil.', 'Bence de öyle değil. / Ben de öyle düşünmüyorum.', 'Add öyle. // öyle ergänzen. // Dodaj öyle.'],
  ],
  x: [
    C('appropriate_response', '– Bu restoran çok pahalı. (You agree.) // (Du stimmst zu.) // (Slažeš se.)', ['Bence de! Haklısın.', 'Katılmıyorum.', 'Afiyet olsun.'], 0),
    Z('fill_blank', 'Sana tamamen ___. Bu fikir harika!', ['katılıyorum :: katılıyorum,katılmıyorum,katılıyorsun'], 'I completely agree with you. This idea is great! // Ich stimme dir völlig zu. Die Idee ist toll! // Potpuno se slažem s tobom. Ideja je sjajna!'),
    I('translate_sentence', 'Translate: In my opinion this film is boring. // Übersetze. // Prevedi.', 'Bence bu film sıkıcı.|Bana göre bu film sıkıcı.|Bence bu film çok sıkıcı.'),
  ],
  rel: 'comparative-superlative conjunctions-basic',
};
