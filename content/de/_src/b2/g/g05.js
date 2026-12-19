const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-funktionsverbgefuege', cat: 'verbs',
  title: 'Funktionsverbgefüge: zur Verfügung stellen, in Auftrag geben // Funktionsverbgefüge (isim-fiil öbekleri): zur Verfügung stellen, in Auftrag geben // Funktionsverbgefüge (imeničko-glagolske veze): zur Verfügung stellen, in Auftrag geben',
  exp: {
    en: `A **Funktionsverbgefüge** (FVG) is a fixed combination of a **noun** (often with a preposition) and a **"light" verb** that has lost most of its own meaning. The meaning lies in the noun. FVGs are typical of business letters, official texts and the news.

| FVG | simple verb |
|---|---|
| zur Verfügung **stellen** | bereitstellen / geben |
| in Auftrag **geben** | beauftragen / bestellen |
| eine Entscheidung **treffen** | entscheiden |
| in Frage **kommen** | möglich sein |
| zur Diskussion **stellen** | (zur Diskussion) vorschlagen |
| Kritik **üben** (an) | kritisieren |
| in Kraft **treten** | gültig werden |
| Bescheid **geben/sagen** | informieren |
| Rücksicht **nehmen** auf | berücksichtigen |
| einen Antrag **stellen** | beantragen |
| in Anspruch **nehmen** | nutzen |
| zum Abschluss **bringen** | abschließen |

**Active vs. passive pairs** – the light verb changes the perspective:
- zur Diskussion **stellen** (someone puts it up for discussion) ↔ zur Diskussion **stehen** (it is under discussion)
- zur Verfügung **stellen** ↔ zur Verfügung **stehen**
- in Gang **setzen/bringen** ↔ in Gang **kommen**
- unter Druck **setzen** ↔ unter Druck **stehen/geraten**
- zum Abschluss **bringen** ↔ zum Abschluss **kommen**

Negation: FVGs with a preposition are negated with **nicht** (*kommt **nicht** in Frage*); with a bare noun often with **kein** (*keine Rücksicht nehmen*).

FVGs sound formal; in conversation the simple verb is usually more natural.`,
    tr: `**Funktionsverbgefüge** (FVG), bir **isim** (çoğu zaman edatla) ve kendi anlamını büyük ölçüde yitirmiş **"hafif" bir fiil**den oluşan kalıplaşmış bir öbektir. Anlam isimdedir. Türkçedeki *karar vermek, yardım etmek, kabul etmek* gibi isim + fiil birleşimlerine benzer. İş yazışmalarında, resmî metinlerde ve haberlerde çok yaygındır.

| FVG | basit fiil |
|---|---|
| zur Verfügung **stellen** (kullanıma sunmak) | bereitstellen |
| in Auftrag **geben** (sipariş vermek, ısmarlamak) | beauftragen |
| eine Entscheidung **treffen** (karar vermek) | entscheiden |
| in Frage **kommen** (söz konusu olmak) | möglich sein |
| Kritik **üben** an (eleştiri yöneltmek) | kritisieren |
| in Kraft **treten** (yürürlüğe girmek) | gültig werden |
| Bescheid **geben** (haber vermek) | informieren |
| Rücksicht **nehmen** auf (dikkate almak) | berücksichtigen |
| einen Antrag **stellen** (başvuru yapmak) | beantragen |
| in Anspruch **nehmen** (yararlanmak) | nutzen |

**Etken – edilgen çiftleri**: hafif fiil bakış açısını değiştirir:
- zur Diskussion **stellen** (birisi tartışmaya açar) ↔ zur Diskussion **stehen** (tartışılıyor)
- zur Verfügung **stellen** ↔ zur Verfügung **stehen** (mevcut olmak)
- in Gang **setzen** ↔ in Gang **kommen** (harekete geçmek)
- unter Druck **setzen** ↔ unter Druck **stehen** (baskı altında olmak)

Olumsuzluk: edatlı FVG'ler **nicht** ile (*kommt **nicht** in Frage* — söz konusu bile olamaz). FVG'ler resmî tınlar; konuşmada basit fiil daha doğaldır.`,
    bs: `**Funktionsverbgefüge** (FVG) je ustaljena veza **imenice** (često s prijedlogom) i **"laganog" glagola** koji je izgubio veći dio svog značenja. Značenje nosi imenica. Slično bosanskim vezama *donijeti odluku, staviti na raspolaganje, stupiti na snagu*. Tipične su za poslovna pisma, službene tekstove i vijesti.

| FVG | jednostavan glagol |
|---|---|
| zur Verfügung **stellen** (staviti na raspolaganje) | bereitstellen |
| in Auftrag **geben** (naručiti, dati nalog) | beauftragen |
| eine Entscheidung **treffen** (donijeti odluku) | entscheiden |
| in Frage **kommen** (dolaziti u obzir) | möglich sein |
| Kritik **üben** an (kritikovati) | kritisieren |
| in Kraft **treten** (stupiti na snagu) | gültig werden |
| Bescheid **geben** (javiti) | informieren |
| Rücksicht **nehmen** auf (uzeti u obzir) | berücksichtigen |
| einen Antrag **stellen** (podnijeti zahtjev) | beantragen |
| in Anspruch **nehmen** (koristiti) | nutzen |

**Aktivni i pasivni parovi** – laki glagol mijenja perspektivu:
- zur Diskussion **stellen** (neko stavlja na diskusiju) ↔ zur Diskussion **stehen** (o tome se raspravlja)
- zur Verfügung **stellen** ↔ zur Verfügung **stehen** (biti na raspolaganju)
- in Gang **setzen** ↔ in Gang **kommen** (pokrenuti se)
- unter Druck **setzen** ↔ unter Druck **stehen** (biti pod pritiskom)

Negacija: FVG s prijedlogom negira se s **nicht** (*kommt **nicht** in Frage* — ne dolazi u obzir). FVG zvuče formalno; u razgovoru je jednostavan glagol prirodniji.`,
  },
  rules: [
    ['The noun carries the meaning // Anlamı isim taşır // Značenje nosi imenica',
     'Learn FVGs as fixed units: the preposition, the article (often contracted: zur, zum, in) and the verb belong together. // FVG\'leri bütün olarak öğrenin: edat, artikel (çoğu zaman kaynaşmış: zur, zum) ve fiil birliktedir. // Učite FVG kao cjeline: prijedlog, član (često stopljen: zur, zum) i glagol idu zajedno.',
     [['Wir stellen Ihnen gern weitere Unterlagen zur Verfügung.', "We'll be happy to provide you with further documents. // Size memnuniyetle başka belgeler de sunarız. // Rado ćemo vam staviti na raspolaganje dodatne dokumente."]]],
    ['stellen/setzen/bringen (active) – stehen/kommen (passive meaning) // stellen/setzen/bringen (etken) – stehen/kommen (edilgen anlam) // stellen/setzen/bringen (aktivno) – stehen/kommen (pasivno značenje)',
     'The same noun with a different light verb changes who acts. // Aynı isim, farklı hafif fiille kimin eylemde bulunduğunu değiştirir. // Ista imenica s drugim lakim glagolom mijenja ko djeluje.',
     [['Die Geschäftsführung stellt den Plan zur Diskussion. – Der Plan steht zur Diskussion.', "Management is putting the plan up for discussion. – The plan is under discussion. // Yönetim planı tartışmaya açıyor. – Plan tartışılıyor. // Uprava stavlja plan na diskusiju. – O planu se raspravlja."]]],
    ['Negation with nicht // nicht ile olumsuzluk // Negacija s nicht',
     'Ein Rabatt kommt nicht in Frage. Not: kommt in keine Frage. // Doğru: kommt nicht in Frage. // Tačno: kommt nicht in Frage.',
     [['Eine Verschiebung des Termins kommt für uns nicht in Frage.', "Postponing the date is out of the question for us. // Tarihin ertelenmesi bizim için söz konusu değil. // Odgađanje termina za nas ne dolazi u obzir."]]],
  ],
  mist: [
    ['Wir stellen Ihnen die Unterlagen in Verfügung.', 'Wir stellen Ihnen die Unterlagen zur Verfügung.', 'Fixed preposition: zur. // Sabit edat: zur. // Ustaljen prijedlog: zur.'],
    ['eine Entscheidung machen', 'eine Entscheidung treffen', 'Not a word-for-word translation of "make a decision". // "make a decision"ın kelimesi kelimesine çevirisi değil. // Nije doslovni prevod "make a decision".'],
    ['Das kommt in keine Frage.', 'Das kommt nicht in Frage.', 'Negation with nicht. // nicht ile olumsuzluk. // Negacija s nicht.'],
  ],
  x: [
    M('word_matching', [['eine Entscheidung', 'treffen'], ['in Auftrag', 'geben'], ['Kritik', 'üben'], ['in Kraft', 'treten'], ['einen Antrag', 'stellen']]),
    I('sentence_transformation', 'Ersetzen Sie das Verb durch ein Funktionsverbgefüge: Wir entscheiden morgen.', ['Wir treffen morgen eine Entscheidung.', 'Morgen treffen wir eine Entscheidung.']),
    Z('fill_blank', 'Der neue Vertrag ___ am 1. Januar in Kraft.', [['tritt', ['tritt', 'kommt', 'stellt']]]),
    C('correct_sentence_selection', 'Welcher Satz hat passive Bedeutung?', ['Das Thema steht heute zur Diskussion.', 'Die Chefin stellt das Thema zur Diskussion.', 'Wir stellen das Thema zur Diskussion.'], 0),
  ],
  rel: ['de-g-nominalization', 'de-g-passive-present'],
},
];
