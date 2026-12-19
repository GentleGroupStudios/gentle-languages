const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-proverbs-atasozleri', level: 'B2', cat: 'lexis',
  t: 'The grammar of proverbs (atasözleri): aorist, -An subjects, generic imperative, conditionals // Grammatik der Sprichwörter // Gramatika poslovica', tr: 'atasözlerinin dili',
  e: {
    en: `## Proverbs vs idioms
- **Atasözü** (proverb): a complete sentence with a timeless lesson – *Damlaya damlaya göl olur.* You quote it, you don't conjugate it.
- **Deyim** (idiom): a phrase you conjugate – *göz atmak → göz attım.*

## Typical grammar of proverbs
| pattern | example | meaning |
|---|---|---|
| **aorist** (general truth) | İşleyen demir ışıldar. | practice keeps you sharp |
| **negative aorist -mAz** | Ağlamayan çocuğa meme vermezler. | if you don't ask, you don't get |
| **-An** = "whoever" | Çok bilen çok yanılır. | he who knows much errs much |
| **-An … -Ir** | Sütten ağzı yanan yoğurdu üfleyerek yer. | once bitten, twice shy |
| **ne/kim + -sA … -Ir** | Ne ekersen onu biçersin. | you reap what you sow |
| **2sg imperative** (generic you) | Ayağını yorganına göre uzat. | live within your means |
| **-DIr / zero copula** | Sabrın sonu selamettir. · Ak akçe kara gün içindir. | patience pays off |
| **parallel halves** | Söz gümüşse sükût altındır. | speech is silver… |

## Fixed form
Proverbs keep **old words** (*selamet, akçe, sükût, hisse*), **rhythm** and often **rhyme** (*Sakla samanı, gelir zamanı*). Don't modernise the tense: not *Damlaya damlaya göl oluyor*.

## Using proverbs in speech
*… derler. · Ne demişler: … · Atalarımız boşuna dememiş: … · Hani bir atasözü var ya: …*
You may quote only the first half if everyone knows it: *Sütten ağzı yanan…*`,
    de: `## Sprichwort vs. Redewendung
**Atasözü** = ganzer Satz mit zeitloser Lehre (wird zitiert); **deyim** = Phrase, die konjugiert wird.

## Typische Grammatik
- **Aorist**: *İşleyen demir ışıldar.* Verneint **-mAz**: *Ağlamayan çocuğa meme vermezler.*
- **-An** = „wer“: *Çok bilen çok yanılır.* **-An … -Ir**: *Sütten ağzı yanan yoğurdu üfleyerek yer.*
- **ne/kim + -sA … -Ir**: *Ne ekersen onu biçersin.*
- **Imperativ 2. Sg.** als allgemeines „du“: *Ayağını yorganına göre uzat.*
- **-DIr / keine Kopula**: *Sabrın sonu selamettir.*
- **parallele Hälften**: *Söz gümüşse sükût altındır.*
Feste Form: alte Wörter, Rhythmus, Reim (*Sakla samanı, gelir zamanı*). Einleitungen: *… derler; Ne demişler: …; Atalarımız boşuna dememiş: …*`,
    bs: `## Poslovica vs. idiom
**Atasözü** = cijela rečenica s vječnom poukom (citira se); **deyim** = fraza koja se mijenja.

## Tipična gramatika
- **Aorist**: *İşleyen demir ışıldar.* Negacija **-mAz**: *Ağlamayan çocuğa meme vermezler.*
- **-An** = „ko“: *Çok bilen çok yanılır.* **-An … -Ir**: *Sütten ağzı yanan yoğurdu üfleyerek yer.*
- **ne/kim + -sA … -Ir**: *Ne ekersen onu biçersin.*
- **Imperativ 2. l. jd.** kao opće „ti“: *Ayağını yorganına göre uzat.*
- **-DIr / bez kopule**: *Sabrın sonu selamettir.*
- **paralelne polovine**: *Söz gümüşse sükût altındır.*
Ustaljen oblik: stare riječi, ritam, rima (*Sakla samanı, gelir zamanı*). Uvodi: *… derler; Ne demişler: …; Atalarımız boşuna dememiş: …*`,
  },
  rules: [
    ['Aorist for timeless truths // Aorist für zeitlose Wahrheiten // Aorist za vječne istine', 'ışıldar · olur · -mAz', [
      ['Gülü seven dikenine katlanır.', 'Whoever loves the rose puts up with its thorns. // Wer die Rose liebt, erträgt ihre Dornen. // Ko voli ružu, trpi i trnje.'],
    ]],
    ['Conditional proverbs // Bedingungs-Sprichwörter // Kondicionalne poslovice', 'ne … -sA … -Ir · -An … -Ir', [
      ['Kim ne ekerse onu biçer.', 'Everyone reaps what they sow. // Jeder erntet, was er sät. // Svako žanje ono što posije.'],
    ]],
    ['Quoting in conversation // Zitieren im Gespräch // Citiranje u razgovoru', 'Ne demişler: … · … derler', [
      ['Hani derler ya, bin bilsen de bir bilene danış.', 'As they say, even if you know a lot, ask someone who knows. // Wie man sagt: Frag lieber einen, der es weiß. // Kako kažu, i ako mnogo znaš, pitaj onoga ko zna.'],
    ]],
  ],
  mist: [
    ['Damlaya damlaya göl oluyor.', 'Damlaya damlaya göl olur.', 'Proverbs keep the aorist. // Aorist bleibt. // Aorist ostaje.'],
    ['Ayağınızı yorganınıza göre uzatın. (as a proverb)', 'Ayağını yorganına göre uzat.', 'The fixed form uses generic "sen". // Feste Form mit „sen“. // Ustaljeni oblik sa „sen“.'],
    ['Gözüm attım. (treating an idiom like a proverb)', 'Göz attım.', 'Idioms are conjugated; proverbs are quoted. // Idiome konjugieren, Sprichwörter zitieren. // Idiomi se mijenjaju, poslovice citiraju.'],
  ],
  x: [
    Z('verb_conjugation', 'Gülü seven dikenine (katlanmak) ___. · Ne ekersen onu (biçmek) ___.', ['katlanır :: katlanır,katlanıyor,katlandı', 'biçersin :: biçersin,biçiyorsun,biçtin']),
    C('correct_sentence_selection', 'Which is a proverb (atasözü), not an idiom? // Welches ist ein Sprichwort? // Koja je poslovica?', ['Acele işe şeytan karışır.', 'göz atmak', 'kulak asmamak'], 0),
    M('word_matching', [['Çok bilen…', '…çok yanılır.'], ['Gülü seven…', '…dikenine katlanır.'], ['Ak akçe…', '…kara gün içindir.'], ['Erken kalkan…', '…yol alır.']]),
    I('sentence_transformation', 'Introduce the proverb naturally: Sabrın sonu selamettir. → Ne demişler: … // Natürlich einleiten. // Prirodno uvesti.', 'Ne demişler: Sabrın sonu selamettir.'),
  ],
  rel: 'idioms-deyimler aorist participle-en conditional-se',
};
