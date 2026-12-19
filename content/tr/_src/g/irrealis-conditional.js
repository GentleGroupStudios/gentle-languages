const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-irrealis-conditional', level: 'B2', cat: 'conditionals',
  t: 'Unreal and mixed conditionals: -sA … -(I)rdI, -sAydI … -(I)rdI / -AcAktI, -mIş olsaydı // Irreale und gemischte Konditionalsätze // Nestvarni i miješani kondicionali', tr: 'gerçek dışı şart',
  e: {
    en: `## Talking about what is not (or was not) real

| type | if-clause | main clause | example |
|---|---|---|---|
| present unreal | **-sA** | **-(I)rdI** | Zengin **olsam** dünyayı **gezerdim**. (If I were rich, I'd travel.) |
| past unreal | **-sAydI** / **-mIş olsaydı** | **-(I)rdI** / **-mIş olurdu** | Erken **çıksaydık** treni **kaçırmazdık**. |
| past unreal, planned result | -sAydI | **-AcAktI** | Haber **verseydin** seni **alacaktım**. |
| past → present (mixed) | -sAydI | -(I)rdI + now | Dün **uyusaydın** şimdi yorgun **olmazdın**. |

### Other main-clause modals
- **-AbilirdI** (could have): *Dikkat etseydin kazayı önleyebilirdin.*
- **-mAlIydI** (should have) often stands alone: *Daha önce önlem alınmalıydı.*

### -sA vs -sAydI
B1 *Zengin olsam…* is already hypothetical in the present. **-sAydI** clearly places the condition in the past (or makes it more distant/unreal). In everyday speech -sA and -sAydI are sometimes interchangeable for present wishes (*Vaktim olsaydı gelirdim* = I'd come if I had time).

### -mIş olsaydı
Stresses that an action **had been completed**: *Raporu okumuş olsaydım bu hatayı yapmazdım.* Common in formal texts and in passive: *Baraj zamanında yapılmış olsaydı…*

### keşke (wish-keske, B1)
*Keşke daha önce başlasaydık.* – I wish we had started earlier. Combine with the conditional for regret + consequence: *Keşke dinleseydim; dinleseydim şimdi bu durumda olmazdım.*`,
    de: `## Irreales ausdrücken

- **Gegenwart irreal**: -sA + -(I)rdI: *Zengin olsam dünyayı gezerdim.*
- **Vergangenheit irreal**: -sAydI / -mIş olsaydı + -(I)rdI: *Erken çıksaydık treni kaçırmazdık.*
- **geplante Folge**: -AcAktI: *Haber verseydin seni alacaktım.*
- **gemischt** (vergangen → jetzt): *Dün uyusaydın şimdi yorgun olmazdın.*
- Weitere Hauptsätze: -AbilirdI (hätte können), -mAlIydI (hätte sollen).
- **-mIş olsaydı** betont die Vollendung: *Raporu okumuş olsaydım …*
- Mit *keşke*: *Keşke daha önce başlasaydık.*`,
    bs: `## Izražavanje nestvarnog

- **Nestvarna sadašnjost**: -sA + -(I)rdI: *Zengin olsam dünyayı gezerdim.*
- **Nestvarna prošlost**: -sAydI / -mIş olsaydı + -(I)rdI: *Erken çıksaydık treni kaçırmazdık.*
- **planirana posljedica**: -AcAktI: *Haber verseydin seni alacaktım.*
- **miješano** (prošlost → sada): *Dün uyusaydın şimdi yorgun olmazdın.*
- Druge glavne rečenice: -AbilirdI (mogao je), -mAlIydI (trebalo je).
- **-mIş olsaydı** naglašava završenost: *Raporu okumuş olsaydım …*
- S *keşke*: *Keşke daha önce başlasaydık.*`,
  },
  rules: [
    ['Present unreal: -sA … -(I)rdI // Irreal Gegenwart // Nestvarna sadašnjost', 'olsam … gezerdim', [
      ['Vaktim olsa her gün yüzerdim.', 'If I had time I would swim every day. // Hätte ich Zeit, würde ich täglich schwimmen. // Da imam vremena, plivao bih svaki dan.'],
    ]],
    ['Past unreal: -sAydI … -(I)rdI / -AcAktI // Irreal Vergangenheit // Nestvarna prošlost', 'bilseydim … gelirdim / gelecektim', [
      ['Toplantıdan haberim olsaydı ben de gelecektim.', 'If I had known about the meeting I would have come too. // Hätte ich vom Treffen gewusst, wäre ich gekommen. // Da sam znao za sastanak, i ja bih došao.'],
    ]],
    ['Mixed and modal: -sAydI … şimdi -(I)rdI / -AbilirdI // Gemischt // Miješano', 'dinleseydin şimdi …', [
      ['Kitabı okusaydın şimdi bu soruyu cevaplayabilirdin.', 'If you had read the book you could answer this question now. // Hättest du das Buch gelesen, könntest du jetzt antworten. // Da si pročitao knjigu, sada bi mogao odgovoriti na ovo pitanje.'],
    ]],
  ],
  mist: [
    ['Bilseydim, gelirim.', 'Bilseydim gelirdim.', 'Unreal conditions need -(I)rdI (or -AcAktI) in the main clause. // Hauptsatz mit -(I)rdI. // Glavna rečenica s -(I)rdI.'],
    ['Eğer zengin olursam dünyayı gezerdim.', 'Zengin olsam dünyayı gezerdim.', '-(I)rsA is a real condition; for unreal use -sA. // -(I)rsA = real. // -(I)rsA = stvarno.'],
    ['Geç kalmasaydım otobüsü kaçırmayacaktım. (as a general result)', 'Geç kalmasaydım otobüsü kaçırmazdım.', '-AcAktI suggests a plan; for a simple result -(I)rdI is more natural. // -AcAktI = Plan. // -AcAktI = plan.'],
  ],
  x: [
    Z('affix_exercise', 'Erken kalk___ kahvaltı yapardım. · Bana sor___ sana yardım ederdim.', ['saydım :: saydım,arsam,tım', 'saydın :: saydın,arsan,dun']),
    C('correct_sentence_selection', 'Which is a past unreal conditional? // Welcher Satz ist irreal in der Vergangenheit? // Koja je nestvarna prošlost?', ['Otobüsü kaçırmasaydık zamanında varırdık.', 'Otobüsü kaçırırsak geç kalırız.', 'Otobüsü kaçırdık, geç kaldık.'], 0),
    I('sentence_transformation', 'Unreal past: Şemsiye almadım; ıslandım. → // Irreal. // Nestvarno.', 'Şemsiye alsaydım ıslanmazdım.|Şemsiye almış olsaydım ıslanmazdım.'),
    M('word_matching', [['gelirdim', 'I would come // ich würde kommen // došao bih'], ['gelecektim', 'I was going to come // ich wäre gekommen (geplant) // trebao sam doći'], ['gelebilirdim', 'I could have come // ich hätte kommen können // mogao sam doći'], ['gelmeliydim', 'I should have come // ich hätte kommen sollen // trebao sam doći']]),
  ],
  rel: 'hypothetical-conditional conditional-se wish-keske necessity-past',
};
