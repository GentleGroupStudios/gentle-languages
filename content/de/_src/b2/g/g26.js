const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-konjunktiv-ii-hedging', cat: 'verbs',
  title: 'Konjunktiv II for hedging and diplomatic statements // Yumuşatma ve diplomatik ifadeler için Konjunktiv II // Konjunktiv II za ublažavanje i diplomatske izjave',
  exp: {
    en: `At B2 you use Konjunktiv II not only for wishes and unreal conditions, but to **soften opinions, criticism and suggestions**. The statement sounds more tentative, polite and open to discussion.

**Typical hedging formulas**
| direct | hedged (Konjunktiv II) |
|---|---|
| Das ist falsch. | *Ich **würde** eher **sagen**, dass das nicht ganz stimmt.* |
| Wir müssen das ändern. | *Es **wäre** zu überlegen, ob wir das ändern.* |
| Das ist eine schlechte Idee. | *Ich **hätte** da gewisse Bedenken.* |
| Sie irren sich. | *Man **könnte** auch meinen, dass …* |
| Machen Sie es anders. | *Wäre es nicht sinnvoller, …?* / *Sie **könnten** vielleicht …* |

**Building blocks**
- **würde + infinitive** with verbs of saying/thinking: *Ich würde sagen / meinen / vorschlagen …*
- **wäre / hätte / könnte / sollte / dürfte**: *Es wäre denkbar, dass … – Das dürfte schwierig werden.*
- **Partial agreement**: *Da würde ich Ihnen teilweise zustimmen, allerdings …*
- Combine with softeners: *eher, vielleicht, gewissermaßen, tendenziell, im Grunde.*

**Careful**: Too many hedges sound insecure. In German workplaces, clear but polite statements are often valued – one hedge per sentence is usually enough.`,
    tr: `B2'de Konjunktiv II'yi yalnızca dilek ve gerçek dışı koşullar için değil, **görüşleri, eleştirileri ve önerileri yumuşatmak** için de kullanırsınız. İfade daha temkinli, kibar ve tartışmaya açık olur.

**Tipik yumuşatma kalıpları**
- *Das ist falsch.* → *Ich **würde** eher **sagen**, dass das nicht ganz stimmt.* (Daha çok şunu söylerdim: tam doğru değil.)
- *Wir müssen das ändern.* → *Es **wäre** zu überlegen, ob wir das ändern.* (Değiştirip değiştirmemeyi düşünmek gerekir.)
- *Das ist eine schlechte Idee.* → *Ich **hätte** da gewisse Bedenken.* (Bazı çekincelerim olurdu.)
- *Sie irren sich.* → *Man **könnte** auch meinen, dass …* (Şöyle de düşünülebilir …)

**Yapı taşları**
- söyleme/düşünme fiilleriyle **würde + mastar**: *Ich würde sagen / vorschlagen …*
- **wäre / hätte / könnte / sollte / dürfte**: *Es wäre denkbar, dass … – Das dürfte schwierig werden.*
- **Kısmi onay**: *Da würde ich Ihnen teilweise zustimmen, allerdings …*
- yumuşatıcılarla birleştirin: *eher, vielleicht, gewissermaßen, tendenziell.*

**Dikkat:** Çok fazla yumuşatma güvensiz gösterir. Cümle başına bir yumuşatma genellikle yeter.`,
    bs: `Na B2 nivou Konjunktiv II ne koristite samo za želje i nestvarne uslove, nego i da **ublažite mišljenja, kritiku i prijedloge**. Izjava zvuči opreznije, ljubaznije i otvorenije za diskusiju – slično kao bosanski kondicional (*rekao bih, bilo bi dobro*).

**Tipične formule ublažavanja**
- *Das ist falsch.* → *Ich **würde** eher **sagen**, dass das nicht ganz stimmt.* (Prije bih rekao da to nije sasvim tačno.)
- *Wir müssen das ändern.* → *Es **wäre** zu überlegen, ob wir das ändern.* (Trebalo bi razmisliti da li to promijeniti.)
- *Das ist eine schlechte Idee.* → *Ich **hätte** da gewisse Bedenken.* (Imao bih tu određene rezerve.)
- *Sie irren sich.* → *Man **könnte** auch meinen, dass …* (Moglo bi se i misliti da …)

**Gradivni elementi**
- **würde + infinitiv** uz glagole govorenja/mišljenja: *Ich würde sagen / vorschlagen …*
- **wäre / hätte / könnte / sollte / dürfte**: *Es wäre denkbar, dass … – Das dürfte schwierig werden.*
- **Djelimično slaganje**: *Da würde ich Ihnen teilweise zustimmen, allerdings …*
- kombinujte s ublaživačima: *eher, vielleicht, gewissermaßen, tendenziell.*

**Pažnja:** Previše ublažavanja zvuči nesigurno. Jedno ublažavanje po rečenici obično je dovoljno.`,
  },
  rules: [
    [t3('Ich würde sagen / vorschlagen …'), 'würde + verb of saying softens an opinion // söyleme fiiliyle würde görüşü yumuşatır // würde + glagol govorenja ublažava mišljenje',
     [['Ich würde eher sagen, dass das Problem bei der Planung liegt.', "I'd rather say that the problem lies in the planning. // Daha çok sorunun planlamada olduğunu söylerdim. // Prije bih rekao da je problem u planiranju."]]],
    [t3('Es wäre zu überlegen, ob … / Es wäre denkbar, dass …'), 'impersonal suggestions and possibilities // kişisiz öneriler ve olasılıklar // bezlični prijedlozi i mogućnosti',
     [['Es wäre zu überlegen, ob wir das Projekt verschieben.', "It might be worth considering whether we postpone the project. // Projeyi ertelemeyi düşünmek gerekebilir. // Trebalo bi razmisliti da li da odgodimo projekat."]]],
    [t3('Da würde ich Ihnen teilweise zustimmen, allerdings …'), 'partial agreement before a counterargument // karşı argümandan önce kısmi onay // djelimično slaganje prije protuargumenta',
     [['Da würde ich Ihnen teilweise zustimmen, allerdings sehe ich die Kosten kritischer.', "I'd partly agree with you there, but I see the costs more critically. // Size kısmen katılırdım, ancak maliyetlere daha eleştirel bakıyorum. // Tu bih se djelimično složio s Vama, ali troškove vidim kritičnije."]]],
  ],
  mist: [
    ['Ich würde sagen, dass das ist falsch.', 'Ich würde sagen, dass das falsch ist.', 'After dass the verb goes to the end. // dass sonrası fiil sona gider. // Poslije dass glagol ide na kraj.'],
    ['Es würde zu überlegen sein, ob …', 'Es wäre zu überlegen, ob …', 'With sein/haben use wäre/hätte, not würde. // sein/haben ile wäre/hätte kullanın. // Sa sein/haben koristite wäre/hätte.'],
  ],
  x: [
    M('word_matching', [['Das ist falsch.', 'Ich würde sagen, das stimmt nicht ganz.'], ['Das ist eine schlechte Idee.', 'Ich hätte da gewisse Bedenken.'], ['Machen Sie es anders.', 'Wäre es nicht sinnvoller, es anders zu machen?'], ['Das wird schwierig.', 'Das dürfte schwierig werden.']]),
    C('correct_sentence_selection', 'Welcher Satz ist am diplomatischsten?', ['Es wäre zu überlegen, ob wir den Termin verschieben.', 'Wir verschieben den Termin.', 'Der Termin ist Unsinn.'], 0),
    Z('fill_blank', 'Ich ___ da gewisse Bedenken.', [['hätte', ['hätte', 'würde', 'wäre']]]),
    I('sentence_transformation', 'Formulieren Sie diplomatischer mit „Ich würde sagen, …“: Das ist zu teuer.', ['Ich würde sagen, dass das zu teuer ist.', 'Ich würde sagen, das ist zu teuer.', 'Ich würde sagen, dass das etwas zu teuer ist.']),
  ],
  rel: ['de-g-konjunktiv-ii-present', 'de-g-konjunktiv-ii-polite', 'de-g-modal-particles'],
},
];
