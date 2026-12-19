const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-wish-keske', level: 'B1', cat: 'conditionals',
  t: 'Wishes and regrets: keşke + -sA / -sAydI, -mAlIydI // Wünsche und Bedauern: keşke + -sA / -sAydI, -mAlIydI // Želje i žaljenja: keşke + -sA / -sAydI, -mAlIydI', tr: 'Dilek-şart: keşke',
  e: {
    en: `## keşke = "if only / I wish"

**keşke** starts the sentence; the verb takes the same forms as in hypothetical conditions.

| meaning | form | example |
|---|---|---|
| wish about now / the future | keşke + stem + **-sA** + person | Keşke daha çok boş vaktim **olsa**. – I wish I had more free time. |
| negative wish | keşke + **-mAsA** | Keşke yarın sınav **olmasa**. – I wish there were no exam tomorrow. |
| regret about the past | keşke + **-sAydI** + person | Keşke o işi kabul **etseydim**. – I wish I had accepted that job. |
| negative regret | keşke + **-mAsAydI** | Keşke ona öyle **demeseydim**. – I wish I hadn't said that to him. |

Persons: *gelsem / gelsen / gelse / gelsek / gelseniz / gelseler* – *gelseydim / gelseydin / gelseydi / gelseydik / gelseydiniz / gelselerdi*.
With nouns and adjectives: *keşke zengin **olsam**, keşke burada **olsaydın*** (I wish you had been here / were here).

### "should have": -mAlIydI
The necessitative **-mAlI** + past **-ydI** expresses what someone *should have done* (but didn't):
- *Daha erken **yatmalıydım**.* – I should have gone to bed earlier.
- *O fırsatı **kaçırmamalıydın**.* – You shouldn't have missed that chance.
- *Bana haber **vermeliydiniz**.* – You should have told me.

**keşke … -sAydI** is more emotional ("if only"); **-mAlIydI** is more like a judgement ("it would have been right to …"). Both are often used together:
*Keşke daha çok çalışsaydım. Sınavı ciddiye almalıydım.*

### Typical phrases
- *Ah, keşke!* – If only!
- *Keşke sen de gelsen.* – I wish you'd come too (= a warm invitation).
- *Son pişmanlık fayda etmez.* – Regret at the end is no use (proverb).`,
    de: `## keşke = „wenn doch nur / ich wünschte“

| Bedeutung | Form | Beispiel |
|---|---|---|
| Wunsch (jetzt/Zukunft) | keşke + Stamm + **-sA** | Keşke daha çok boş vaktim **olsa**. – Hätte ich doch mehr Freizeit. |
| verneint | keşke + **-mAsA** | Keşke yarın sınav **olmasa**. |
| Bedauern (Vergangenheit) | keşke + **-sAydI** | Keşke o işi kabul **etseydim**. – Hätte ich die Stelle doch angenommen. |
| verneint | keşke + **-mAsAydI** | Keşke ona öyle **demeseydim**. |

**-mAlIydI** = „hätte … sollen“: *Daha erken yatmalıydım.* – Ich hätte früher schlafen gehen sollen. *Kaçırmamalıydın.* – Das hättest du nicht verpassen sollen.
*keşke … -sAydI* ist emotionaler, *-mAlIydI* eher ein Urteil. Sprichwort: *Son pişmanlık fayda etmez.* – Reue hinterher nützt nichts.`,
    bs: `## keşke = „kad bi bar / da sam bar“

| značenje | oblik | primjer |
|---|---|---|
| želja (sada/budućnost) | keşke + osnova + **-sA** | Keşke daha çok boş vaktim **olsa**. – Kad bih bar imao više slobodnog vremena. |
| odrično | keşke + **-mAsA** | Keşke yarın sınav **olmasa**. |
| žaljenje (prošlost) | keşke + **-sAydI** | Keşke o işi kabul **etseydim**. – Da sam bar prihvatio taj posao. |
| odrično | keşke + **-mAsAydI** | Keşke ona öyle **demeseydim**. |

**-mAlIydI** = „trebao sam / trebalo je“: *Daha erken yatmalıydım.* – Trebao sam ranije leći. *Kaçırmamalıydın.* – Nisi to trebao propustiti.
*keşke … -sAydI* je emotivnije, *-mAlIydI* više ocjena. Poslovica: *Son pişmanlık fayda etmez.* – Kasno je kajanje.`,
  },
  rules: [
    ['keşke + -sA: wishes // Wünsche // želje', 'Keşke … olsa / gelsem / bilsem', [
      ['Keşke Türkçeyi daha iyi konuşabilsem.', 'I wish I could speak Turkish better. // Könnte ich doch besser Türkisch. // Kad bih bar bolje govorio turski.'],
      ['Keşke bu yaz tatile gidebilsek.', 'If only we could go on holiday this summer. // Könnten wir doch diesen Sommer Urlaub machen. // Kad bismo bar ovog ljeta mogli na odmor.'],
    ]],
    ['keşke + -sAydI: regrets // Bedauern // žaljenja', 'Keşke … olsaydı / gitseydim / demeseydim', [
      ['Keşke o konsere gitseydik.', 'I wish we had gone to that concert. // Wären wir doch zu dem Konzert gegangen. // Da smo bar otišli na taj koncert.'],
      ['Keşke ona yalan söylemeseydim.', 'I wish I hadn\'t lied to her. // Hätte ich sie doch nicht angelogen. // Da joj bar nisam slagao.'],
    ]],
    ['-mAlIydI: should have // hätte … sollen // trebao je', 'yapmalıydım, gitmemeliydin', [
      ['Bileti önceden almalıydık.', 'We should have bought the ticket in advance. // Wir hätten das Ticket vorher kaufen sollen. // Trebali smo kupiti kartu unaprijed.'],
    ]],
  ],
  mist: [
    ['Keşke daha çok param olur.', 'Keşke daha çok param olsa.', 'keşke needs -sA, not the aorist. // keşke verlangt -sA. // keşke traži -sA.'],
    ['Keşke dün gelsem.', 'Keşke dün gelseydim.', 'For the past use -sAydI. // Für die Vergangenheit -sAydI. // Za prošlost -sAydI.'],
    ['Daha çok çalışmalıydım ki.', 'Daha çok çalışmalıydım.', '-mAlIydI needs nothing after it. // Kein Zusatz nötig. // Ništa ne treba dodati.'],
  ],
  x: [
    C('tense_selection', 'Keşke dün akşam sen de ___ .', ['gelseydin', 'gelsen', 'gelirsen'], 0),
    Z('verb_conjugation', 'Keşke şimdi deniz kenarında (olmak, biz) ___ . · Keşke o işi (reddetmemek, ben) ___ .', ['olsak :: olsak,olsaydık,oluruz', 'reddetmeseydim :: reddetmeseydim,reddetmesem,reddetmedim']),
    I('sentence_transformation', 'Turn into "should have": Erken çıkmadım. → // Mach „hätte … sollen“ daraus. // Pretvori u „trebao sam“.', 'Erken çıkmalıydım.'),
    M('word_matching', [['Keşke vaktim olsa.', 'I wish I had time. // Hätte ich doch Zeit. // Kad bih bar imao vremena.'], ['Keşke vaktim olsaydı.', 'I wish I had had time. // Hätte ich doch Zeit gehabt. // Da sam bar imao vremena.'], ['Daha çok zaman ayırmalıydım.', 'I should have made more time. // Ich hätte mir mehr Zeit nehmen sollen. // Trebao sam odvojiti više vremena.']]),
  ],
  rel: 'hypothetical-conditional conditional-se necessitative-meli optative',
};
