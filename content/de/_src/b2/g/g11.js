const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-zwar-aber', cat: 'connectors',
  title: 'Concession and contrast: zwar … aber, allerdings, jedoch, dennoch // Kabul ve karşıtlık: zwar … aber, allerdings, jedoch, dennoch // Dopuštanje i suprotnost: zwar … aber, allerdings, jedoch, dennoch',
  exp: {
    en: `To give a nuanced view you often **admit one point** and then **add a contrasting one**. German has a two-part pattern for this:

***zwar … aber / doch / jedoch*** — "admittedly … but", "it's true that … but"
*Die Integration ist **zwar** schwierig, **aber** sie gelingt oft.*
*Ich spreche **zwar** gut Deutsch, **doch** am Telefon bin ich unsicher.*

- *zwar* stands in the **middle field** (usually after the verb) or in position 1: ***Zwar** ist das Gesetz neu, aber …*
- *aber* links two main clauses (position 0); it can also stand in the middle field: *…, sie gelingt **aber** oft.*

**Similar pattern:** *wohl … aber* (more formal): *Es gibt **wohl** Fortschritte, **aber** keine Lösung.*

**Adverbial connectors of contrast** – they take **position 1** (verb follows) or stand in the middle field:
| connector | meaning | example |
|---|---|---|
| **allerdings** | however (restriction) | *Das Gesetz ist neu, **allerdings** fehlt die Umsetzung.* |
| **jedoch** | however (formal) | *Viele wollen bleiben, **jedoch** ist die Anerkennung schwer.* |
| **dennoch / trotzdem** | nevertheless | *Es war schwierig. **Trotzdem** hat sie es geschafft.* |
| **dagegen / hingegen** | on the other hand | *In der Stadt gibt es viele Kurse, auf dem Land **dagegen** kaum.* |

*jedoch* can also link like *aber* (position 0): *…, jedoch die Anerkennung ist schwer* – this is less common; *jedoch* + verb is the safer choice.

Compare **obwohl** (subordinate clause, verb at the end): *Obwohl die Integration schwierig ist, gelingt sie oft.*`,
    tr: `İncelikli bir görüş için çoğu zaman **bir noktayı kabul edip** ardından **karşıt bir nokta** eklersiniz. Almancada bunun için iki parçalı bir kalıp vardır:

***zwar … aber / doch / jedoch*** — "gerçi … ama", "doğru, … fakat"
*Die Integration ist **zwar** schwierig, **aber** sie gelingt oft.* — Uyum gerçi zor, ama çoğu zaman başarılı oluyor.

- *zwar* **orta alanda** (genellikle fiilden sonra) ya da 1. konumda durur: ***Zwar** ist das Gesetz neu, aber …*
- *aber* iki ana cümleyi bağlar (0. konum); orta alanda da durabilir.

**Benzer kalıp:** *wohl … aber* (daha resmî): *Es gibt **wohl** Fortschritte, **aber** keine Lösung.*

**Karşıtlık bildiren zarf bağlaçları** – **1. konumu** alırlar (ardından fiil gelir) ya da orta alanda dururlar:
| bağlaç | anlam | örnek |
|---|---|---|
| **allerdings** | ancak (sınırlama) | *Das Gesetz ist neu, **allerdings** fehlt die Umsetzung.* — Yasa yeni, ancak uygulama eksik. |
| **jedoch** | ne var ki (resmî) | *…, **jedoch** ist die Anerkennung schwer.* |
| **dennoch / trotzdem** | yine de | *Es war schwierig. **Trotzdem** hat sie es geschafft.* — Zordu. Yine de başardı. |
| **dagegen / hingegen** | buna karşılık | *In der Stadt gibt es viele Kurse, auf dem Land **dagegen** kaum.* |

Türkçede *gerçi … ama* yapısı çok benzerdir. **obwohl** ile karşılaştırın (yan cümle, fiil sonda): *Obwohl die Integration schwierig ist, gelingt sie oft.* — Uyum zor olsa da çoğu zaman başarılı oluyor.`,
    bs: `Za nijansirano mišljenje često **priznate jednu tačku**, a zatim **dodate suprotnu**. Njemački za to ima dvodijelni obrazac:

***zwar … aber / doch / jedoch*** — "doduše … ali", "istina … ali"
*Die Integration ist **zwar** schwierig, **aber** sie gelingt oft.* — Integracija je doduše teška, ali često uspije.

- *zwar* stoji u **srednjem polju** (obično iza glagola) ili na prvom mjestu: ***Zwar** ist das Gesetz neu, aber …*
- *aber* povezuje dvije glavne rečenice (pozicija 0); može stajati i u srednjem polju.

**Sličan obrazac:** *wohl … aber* (formalnije): *Es gibt **wohl** Fortschritte, **aber** keine Lösung.*

**Priloški veznici suprotnosti** – zauzimaju **prvo mjesto** (slijedi glagol) ili stoje u srednjem polju:
| veznik | značenje | primjer |
|---|---|---|
| **allerdings** | međutim (ograničenje) | *Das Gesetz ist neu, **allerdings** fehlt die Umsetzung.* — Zakon je nov, međutim nedostaje provedba. |
| **jedoch** | ipak, međutim (formalno) | *…, **jedoch** ist die Anerkennung schwer.* |
| **dennoch / trotzdem** | ipak, uprkos tome | *Es war schwierig. **Trotzdem** hat sie es geschafft.* — Bilo je teško. Ipak je uspjela. |
| **dagegen / hingegen** | nasuprot tome | *In der Stadt gibt es viele Kurse, auf dem Land **dagegen** kaum.* |

Bosanski ima sličan obrazac *doduše … ali*. Uporedite s **obwohl** (zavisna rečenica, glagol na kraju): *Obwohl die Integration schwierig ist, gelingt sie oft.* — Iako je integracija teška, često uspije.`,
  },
  rules: [
    ['zwar (middle field) … aber (position 0) // zwar (orta alan) … aber (0. konum) // zwar (srednje polje) … aber (pozicija 0)',
     'First concede, then contrast. // Önce kabul, sonra karşıtlık. // Prvo priznanje, pa suprotnost.',
     [['Das Leben in Deutschland ist zwar teuer, aber die Löhne sind auch höher.', "Life in Germany is admittedly expensive, but wages are also higher. // Almanya'da hayat gerçi pahalı ama maaşlar da daha yüksek. // Život u Njemačkoj je doduše skup, ali i plate su veće."]]],
    ['allerdings, jedoch, dennoch, trotzdem + verb // allerdings, jedoch, dennoch, trotzdem + fiil // allerdings, jedoch, dennoch, trotzdem + glagol',
     'Adverbs in position 1 → inversion. // 1. konumda zarf → devrik yapı. // Prilog na prvom mjestu → inverzija.',
     [['Der Kurs war teuer. Dennoch hat er sich gelohnt.', "The course was expensive. Nevertheless it was worth it. // Kurs pahalıydı. Yine de buna değdi. // Kurs je bio skup. Ipak se isplatio."]]],
  ],
  mist: [
    ['Zwar ist es schwierig, aber ist es möglich.', 'Zwar ist es schwierig, aber es ist möglich.', 'aber does not cause inversion. // aber devrik yapı gerektirmez. // aber ne izaziva inverziju.'],
    ['Es ist teuer, trotzdem ich kaufe es.', 'Es ist teuer, trotzdem kaufe ich es.', 'trotzdem/dennoch/allerdings in position 1 → verb next. // 1. konumda → hemen fiil. // Na prvom mjestu → odmah glagol.'],
  ],
  x: [
    I('sentence_transformation', 'Verbinden Sie mit „zwar … aber“: Die Sprache ist schwer. Sie macht mir Spaß.', ['Die Sprache ist zwar schwer, aber sie macht mir Spaß.', 'Zwar ist die Sprache schwer, aber sie macht mir Spaß.']),
    Z('fill_blank', 'Die Wohnung ist klein, ___ ist sie sehr zentral.', [['allerdings', ['allerdings', 'obwohl', 'aber']]]),
    O('word_ordering', 'Bilden Sie den Satz.', 'Die Anerkennung || hat || lange || gedauert. || Trotzdem || hat || sie || nicht || aufgegeben.'),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Er wohnt zwar schon lange hier, aber er fühlt sich noch fremd.', 'Er wohnt zwar schon lange hier, aber fühlt er sich noch fremd.', 'Zwar er wohnt schon lange hier, aber er fühlt sich noch fremd.'], 0),
  ],
  rel: ['de-g-two-part-conjunctions', 'de-g-concessive-obwohl', 'de-g-connecting-adverbs', 'de-g-adversative-connectors'],
},
];
