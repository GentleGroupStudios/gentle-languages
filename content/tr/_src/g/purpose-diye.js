const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-purpose-diye', level: 'B1', cat: 'subordination',
  t: 'Purpose with diye: üşümesin diye, unutmayayım diye // Zweck mit diye: damit … // Namjera s diye: da (ne) …', tr: 'amaç bildiren diye',
  e: {
    en: `## diye = "so that" (purpose with a different subject or a wish)

You know **-mAk için** (*in order to*) for purpose when the subject is the same: *Para biriktirmek için çalışıyorum.*
**diye** after an **optative/imperative form** expresses purpose, especially when:
- the subject of the purpose is **different**: *Çocuk üşü**mesin diye** pencereyi kapattım.* – I closed the window so that the child wouldn't get cold.
- the purpose is a **wish or worry** in the speaker's head: *Unut**mayayım diye** not aldım.* – I made a note so that I wouldn't forget.

### Forms before diye
| person | form | example |
|---|---|---|
| ben | -(y)AyIm | geç kalma**yayım diye** – so that I won't be late |
| sen / o | -sIn (3rd person imperative) | ışık gir**sin diye** – so that light gets in |
| biz | -(y)AlIm | yer bul**alım diye** – so that we find a seat |
| siz / onlar | -sInlAr / -sIn | çocuklar oyna**sınlar diye** – so that the children can play |

The main verb is often in the past: the purpose was "thought" at that time.

### Also: diye = "thinking that, in case"
*Yağmur yağar **diye** şemsiye aldım.* – I took an umbrella in case it rains (thinking it might rain).
*Sen aç**sındır diye** yemek hazırladım.* – I made food thinking you'd be hungry.

### -mAk için vs. diye
- *Tasarruf etmek için ışıkları kapatıyorum.* – I switch off the lights to save energy. (same subject, neutral)
- *Fatura yüksek gelmesin diye ışıkları kapatıyorum.* – I switch off the lights so that the bill won't be high.
- -mAsI için is also possible for a different subject: *Çocukların oynaması için park yapıldı.*`,
    de: `## diye = „damit“ (Zweck mit anderem Subjekt oder Wunsch)

Für gleiches Subjekt kennst du **-mAk için**. **diye** nach einer Optativ-/Imperativform drückt Zweck aus, besonders bei **anderem Subjekt** oder einem **Wunsch/einer Sorge**:
*Çocuk üşümesin diye pencereyi kapattım.* – Ich schloss das Fenster, damit das Kind nicht friert.
*Unutmayayım diye not aldım.* – Ich habe mir eine Notiz gemacht, damit ich es nicht vergesse.

Formen: ben -(y)AyIm, o -sIn, biz -(y)AlIm, onlar -sInlAr + diye.

**Auch: „für den Fall, dass / im Gedanken, dass“:** *Yağmur yağar diye şemsiye aldım.* – Ich nahm einen Schirm mit, falls es regnet.

**-mAk için vs. diye:** *Tasarruf etmek için …* (gleiches Subjekt) – *Fatura yüksek gelmesin diye …* (damit die Rechnung nicht hoch wird). Auch möglich: *-mAsI için*.`,
    bs: `## diye = „da bi“ (namjera s drugim subjektom ili željom)

Za isti subjekat znaš **-mAk için**. **diye** iza optativa/imperativa izražava namjeru, naročito kad je **subjekat drugačiji** ili je riječ o **želji/brizi**:
*Çocuk üşümesin diye pencereyi kapattım.* – Zatvorio sam prozor da dijete ne ozebe.
*Unutmayayım diye not aldım.* – Zapisao sam da ne zaboravim.

Oblici: ben -(y)AyIm, o -sIn, biz -(y)AlIm, onlar -sInlAr + diye.

**Također: „za slučaj da / misleći da“:** *Yağmur yağar diye şemsiye aldım.* – Uzeo sam kišobran za slučaj da pada kiša.

**-mAk için ili diye:** *Tasarruf etmek için …* (isti subjekat) – *Fatura yüksek gelmesin diye …* (da račun ne bude visok). Moguće i: *-mAsI için*.`,
  },
  rules: [
    ['Optative/imperative + diye // Optativ/Imperativ + diye // Optativ/imperativ + diye', 'unutmayayım diye, üşümesin diye, kaçırmayalım diye', [
      ['Bebek uyanmasın diye müziği kapattım.', 'I switched off the music so that the baby wouldn\'t wake up. // Ich machte die Musik aus, damit das Baby nicht aufwacht. // Ugasio sam muziku da se beba ne probudi.'],
      ['Treni kaçırmayalım diye erken çıktık.', 'We left early so that we wouldn\'t miss the train. // Wir gingen früh los, damit wir den Zug nicht verpassen. // Rano smo krenuli da ne propustimo voz.'],
    ]],
    ['Aorist + diye: in case // für den Fall // za slučaj da', 'yağar diye, acıkırsın diye', [
      ['Acıkırsın diye çantana sandviç koydum.', 'I put a sandwich in your bag in case you get hungry. // Ich habe dir ein Sandwich eingepackt, falls du Hunger bekommst. // Stavio sam ti sendvič u torbu za slučaj da ogladniš.'],
    ]],
  ],
  mist: [
    ['Çocuk üşümek için pencereyi kapattım.', 'Çocuk üşümesin diye pencereyi kapattım.', 'Different subject + negative purpose → -mAsIn diye. // Anderes Subjekt → -mAsIn diye. // Drugi subjekat → -mAsIn diye.'],
    ['Unutmayacağım diye not aldım.', 'Unutmayayım diye not aldım.', 'Purpose uses the optative, not the future. // Zweck: Optativ, nicht Futur. // Namjera: optativ, ne futur.'],
  ],
  x: [
    Z('affix_exercise', 'Kedi kaç___ diye kapıyı kapattım. · Unut___ diye telefonuma yazdım (ben).', ['masın :: masın,mak için,acak', 'mayayım :: mayayım,mayacağım,madan']),
    I('sentence_transformation', 'Use diye: Çiçekler kurumasın. Onları suladım. → … // Mit diye. // S diye.', 'Çiçekler kurumasın diye onları suladım.|Çiçekler kurumasın diye suladım.'),
    C('correct_sentence_selection', 'I took a jacket in case it gets cold. // Ich nahm eine Jacke mit, falls es kalt wird. // Uzeo sam jaknu za slučaj da zahladi.', ['Hava soğur diye ceket aldım.', 'Hava soğumak için ceket aldım.', 'Hava soğusun diye ceket aldım.'], 0),
    M('word_matching', [['geç kalmayayım diye', 'so that I won\'t be late // damit ich nicht zu spät komme // da ne zakasnim'], ['herkes duysun diye', 'so that everyone hears // damit alle es hören // da svi čuju'], ['yağmur yağar diye', 'in case it rains // falls es regnet // za slučaj da pada kiša']]),
  ],
  rel: 'purpose-mek-icin optative third-person-imperative-sin',
};
