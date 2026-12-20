const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-correlates-advanced', cat: 'connectors',
  title: 'Advanced correlates: es, dessen, dahingehend, insofern … als // İleri düzey bağlantı öğeleri // Napredni korelati',
  exp: {
    en: `A **correlate** (*Korrelat*) is a word in the main clause that points forward (or back) to a subordinate clause or infinitive clause. At C1 you need the formal ones and must know when *es* is obligatory.

**1. es as correlate**
- **Obligatory** with many verbs when the clause follows: *Ich halte **es** für richtig, dass …*; *Es fällt mir schwer, …*; *Er hat **es** abgelehnt, zu …*
- **Disappears** when the clause comes first: *Dass das Urteil gerecht ist, halte ich für richtig.* (no *es*!)
- **Optional** with some verbs: *Ich bedauere (es), dass …*
- *es* is **not** used with verbs like *glauben, sagen, meinen*: *Ich glaube, dass …*

**2. Prepositional correlates (da(r)- + preposition)**
*Es kommt **darauf** an, ob …*; *Sie besteht **darauf**, dass …*; *Das liegt **daran**, dass …* (see B2 *darauf, dass*).

**3. Formal correlates in argumentation**
- ***insofern … als*** (in so far as, inasmuch as): *Das Urteil ist **insofern** bemerkenswert, **als** es erstmals …*
- ***insoweit … als*** – very similar, slightly more legal.
- ***dahingehend, dass*** (to the effect that): *Das Gericht entschied **dahingehend**, dass …*; *Die Regel wurde **dahingehend** geändert, dass …*
- ***dessen*** in fixed phrases: *Er war sich **dessen** bewusst, dass …*; *ungeachtet **dessen**, dass …*; *anstatt dessen*.
- ***derart / dermaßen …, dass*** (to such an extent that): *Die Kosten stiegen **derart**, **dass** …*
- ***in der Weise, dass / dergestalt, dass*** (very formal, legal).

**4. Why correlates?** They announce what comes and allow the main clause to name the relation precisely: *Es ist **dem** Umstand geschuldet, dass …* (It is due to the fact that …).`,
    tr: `**Bağlantı öğesi** (*Korrelat*), ana cümlede yan cümleye ya da mastar cümlesine işaret eden sözcüktür.

**1. Bağlantı öğesi olarak es**
- Yan cümle arkadaysa birçok fiilde **zorunlu**: *Ich halte es für richtig, dass …*; *Es fällt mir schwer, …*
- Yan cümle öne gelirse **düşer**: *Dass das Urteil gerecht ist, halte ich für richtig.*
- Bazı fiillerde **isteğe bağlı**: *Ich bedauere (es), dass …*
- *glauben, sagen, meinen* ile kullanılmaz.

**2. Edatlı bağlantı öğeleri**: *Es kommt darauf an, ob …*; *Das liegt daran, dass …*

**3. Tartışmada resmî bağlantı öğeleri**
- *insofern … als* (… bakımından, … olduğu ölçüde): *Das Urteil ist insofern bemerkenswert, als es erstmals …* – Karar, ilk kez … olması bakımından dikkat çekicidir.
- *dahingehend, dass* (… yönünde): *Das Gericht entschied dahingehend, dass …* – Mahkeme … yönünde karar verdi.
- *dessen*: *Er war sich dessen bewusst, dass …*; *ungeachtet dessen, dass …*
- *derart …, dass* (o derece … ki).

**4. Neden?** Gelecek olanı duyurur ve ilişkiyi açıkça adlandırır: *Es ist dem Umstand geschuldet, dass …*`,
    bs: `**Korelat** je riječ u glavnoj rečenici koja upućuje na zavisnu ili infinitivnu rečenicu.

**1. es kao korelat**
- **Obavezan** kod mnogih glagola kad rečenica slijedi: *Ich halte es für richtig, dass …*; *Es fällt mir schwer, …*
- **Nestaje** kad zavisna rečenica dođe prva: *Dass das Urteil gerecht ist, halte ich für richtig.*
- **Fakultativan** kod nekih glagola: *Ich bedauere (es), dass …*
- Ne koristi se s *glauben, sagen, meinen*.

**2. Prijedložni korelati**: *Es kommt darauf an, ob …*; *Das liegt daran, dass …*

**3. Formalni korelati u argumentaciji**
- *insofern … als* (utoliko … što): *Das Urteil ist insofern bemerkenswert, als es erstmals …* – Presuda je utoliko značajna što prvi put …
- *dahingehend, dass* (u tom smislu da): *Das Gericht entschied dahingehend, dass …* – Sud je odlučio u tom smislu da …
- *dessen*: *Er war sich dessen bewusst, dass …*; *ungeachtet dessen, dass …*
- *derart …, dass* (toliko … da).

**4. Zašto?** Najavljuju ono što slijedi i precizno imenuju odnos: *Es ist dem Umstand geschuldet, dass …*`,
  },
  rules: [
    ['es disappears when the clause comes first // yan cümle öndeyse es düşer // es nestaje kad rečenica dođe prva',
     'Ich finde es wichtig, dass … ↔ Dass …, finde ich wichtig. // örnek // primjer',
     [['Dass Schöffen mitentscheiden, halte ich für sinnvoll.', 'I think it makes sense that lay judges take part in decisions. // Meslekten olmayan hâkimlerin karara katılmasını anlamlı buluyorum. // Smatram smislenim da porotnici sudjeluju u odlučivanju.']]],
    ['insofern … als = in so far as // … bakımından // utoliko … što',
     'Restricts or specifies a statement. // Bir ifadeyi sınırlar ya da belirginleştirir. // Ograničava ili precizira tvrdnju.',
     [['Der Fall ist insofern besonders, als der Täter selbst Polizist war.', 'The case is special in that the perpetrator was himself a police officer. // Dava, failin kendisinin polis olması bakımından özeldir. // Slučaj je poseban utoliko što je počinilac i sam bio policajac.']]],
  ],
  mist: [
    ['Dass er schuldig ist, halte ich es für erwiesen.', 'Dass er schuldig ist, halte ich für erwiesen.', 'No es when the dass-clause comes first. // dass cümlesi öndeyse es yok. // Nema es kad je dass-rečenica prva.'],
    ['Ich glaube es, dass er unschuldig ist.', 'Ich glaube, dass er unschuldig ist.', 'glauben takes no es-correlate. // glauben ile es kullanılmaz. // glauben ne uzima es.'],
  ],
  x: [
    Z('fill_blank', 'Das Gesetz wurde ___ geändert, dass Opfer früher informiert werden.', [['dahingehend', ['dahingehend', 'insofern', 'derart']]]),
    I('sentence_transformation', 'Beginnen Sie mit dem dass-Satz: Ich halte es für problematisch, dass die Verfahren so lange dauern.', ['Dass die Verfahren so lange dauern, halte ich für problematisch.']),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Die Reform ist insofern sinnvoll, als sie die Gerichte entlastet.', 'Die Reform ist insofern sinnvoll, dass sie die Gerichte entlastet.', 'Die Reform ist insofern sinnvoll, weil sie die Gerichte entlastet.'], 0),
    M('word_matching', [['insofern … als', 'in dem Punkt, dass'], ['dahingehend, dass', 'mit dem Inhalt, dass'], ['ungeachtet dessen, dass', 'obwohl'], ['derart …, dass', 'so sehr, dass']]),
  ],
  rel: ['de-g-correlates-darauf-dass', 'de-g-textual-cohesion', 'de-g-argumentation-advanced'],
},
];
