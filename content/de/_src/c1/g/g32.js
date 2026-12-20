const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-restrictive-clauses', cat: 'connectors',
  title: 'Restrictive clauses: soweit, sofern, insoweit, es sei denn, außer dass, nur dass // Kısıtlayıcı yan cümleler // Restriktivne rečenice',
  exp: {
    en: `Precise arguments **limit** their claims. German has a set of conjunctions for this:

**1. Limiting the scope: soweit / insoweit / insofern (als)** – "as far as", "to the extent that"
- ***Soweit** bekannt, gibt es keine Nebenwirkungen.* (shortened clause, very common)
- ***Soweit** ich das beurteilen kann, ist der Plan realistisch.*
- *Der Vertrag ist **insoweit** unwirksam, **als** er gegen geltendes Recht verstößt.* (formal, legal)
- *Das stimmt **insofern**, **als** die Kosten tatsächlich gestiegen sind.* (= only in this respect)

**2. Condition: sofern / vorausgesetzt, dass / unter der Bedingung, dass**
- *Wir stimmen zu, **sofern** die Finanzierung gesichert ist.* (*sofern* ≈ *wenn*, but more formal and more "conditional")
- ***Vorausgesetzt, dass** alle mitmachen, kann es klappen.*

**3. Exception: es sei denn / außer wenn / außer dass / nur dass**
- ***es sei denn*** (unless) – followed by **main clause word order**: *Wir fahren, **es sei denn**, es regnet.* / *…, es sei denn, dass es regnet.*
- ***außer wenn*** – *Ich komme, **außer wenn** ich krank bin.*
- ***außer dass*** – "except that" (states a fact that is the only exception): *Der Urlaub war schön, **außer dass** es oft geregnet hat.*
- ***nur dass*** – similar, colloquial: *Alles lief gut, **nur dass** der Zug Verspätung hatte.*

**4. Word order**: *soweit, sofern, insoweit, außer dass, nur dass* → verb at the end. *es sei denn* + main clause (verb second).

**5. Typical fixed expressions**: *soweit ich weiß, sofern nicht anders angegeben, soweit möglich, sofern erforderlich, es sei denn, man …*`,
    tr: `Kesin argümanlar iddialarını **sınırlar**.

**1. Kapsamı sınırlamak: soweit / insoweit / insofern (als)** – "… kadarıyla", "… ölçüde"
- *Soweit bekannt, gibt es keine Nebenwirkungen.* (Bilindiği kadarıyla yan etki yok.)
- *Soweit ich das beurteilen kann, …* (Değerlendirebildiğim kadarıyla …)
- *Das stimmt insofern, als die Kosten gestiegen sind.* (Maliyetlerin arttığı ölçüde doğru.)

**2. Koşul: sofern / vorausgesetzt, dass**
- *Wir stimmen zu, sofern die Finanzierung gesichert ist.* (Finansman güvence altındaysa kabul ediyoruz.)

**3. İstisna: es sei denn / außer wenn / außer dass / nur dass**
- *es sei denn* (… olmadıkça) + ana cümle sırası: *Wir fahren, es sei denn, es regnet.*
- *außer dass* (… dışında): *Der Urlaub war schön, außer dass es oft geregnet hat.*
- *nur dass* (gündelik): *Alles lief gut, nur dass der Zug Verspätung hatte.*

**4. Söz dizimi**: *soweit, sofern, außer dass, nur dass* → fiil sonda; *es sei denn* + ana cümle.

**5. Kalıplar**: *soweit ich weiß, sofern nicht anders angegeben, soweit möglich*.`,
    bs: `Precizni argumenti **ograničavaju** svoje tvrdnje.

**1. Ograničavanje opsega: soweit / insoweit / insofern (als)** – "koliko", "u onoj mjeri u kojoj"
- *Soweit bekannt, gibt es keine Nebenwirkungen.* (Koliko je poznato, nema nuspojava.)
- *Soweit ich das beurteilen kann, …* (Koliko ja mogu procijeniti …)
- *Das stimmt insofern, als die Kosten gestiegen sind.* (To je tačno utoliko što su troškovi porasli.)

**2. Uslov: sofern / vorausgesetzt, dass**
- *Wir stimmen zu, sofern die Finanzierung gesichert ist.* (Slažemo se, pod uslovom da je finansiranje osigurano.)

**3. Izuzetak: es sei denn / außer wenn / außer dass / nur dass**
- *es sei denn* (osim ako) + red riječi glavne rečenice: *Wir fahren, es sei denn, es regnet.*
- *außer dass* (osim što): *Der Urlaub war schön, außer dass es oft geregnet hat.*
- *nur dass* (kolokvijalno): *Alles lief gut, nur dass der Zug Verspätung hatte.*

**4. Red riječi**: *soweit, sofern, außer dass, nur dass* → glagol na kraju; *es sei denn* + glavna rečenica.

**5. Fraze**: *soweit ich weiß, sofern nicht anders angegeben, soweit möglich*.`,
  },
  rules: [
    ['es sei denn + verb second // es sei denn + fiil ikinci sırada // es sei denn + glagol na drugom mjestu',
     'Wir kommen, es sei denn, das Wetter ist schlecht. (or: es sei denn, dass das Wetter schlecht ist) // … // …',
     [['Die Sitzung findet statt, es sei denn, der Vorsitzende sagt kurzfristig ab.', 'The meeting will take place unless the chair cancels at short notice. // Başkan son anda iptal etmedikçe toplantı yapılacak. // Sjednica će se održati, osim ako je predsjedavajući otkaže u zadnji čas.']]],
    ['außer dass = real exception; es sei denn = possible condition // außer dass = gerçek istisna; es sei denn = olası koşul // außer dass = stvarni izuzetak; es sei denn = mogući uslov',
     'Außer dass states a fact; es sei denn names a case that may occur. // … // …',
     [['Die Feier war gelungen, außer dass die Musik zu laut war.', 'The party was a success, except that the music was too loud. // Parti başarılıydı, müziğin çok yüksek olması dışında. // Proslava je uspjela, osim što je muzika bila preglasna.']]],
  ],
  mist: [
    ['Wir fahren, es sei denn es regnet nicht.', 'Wir fahren, es sei denn, es regnet.', 'No double negation – es sei denn already means "unless". // Çift olumsuzluk yok. // Bez dvostruke negacije.'],
    ['Soweit weiß ich, ist er nicht hier.', 'Soweit ich weiß, ist er nicht hier.', 'Verb at the end in the soweit-clause. // soweit cümlesinde fiil sonda. // U soweit-rečenici glagol na kraju.'],
  ],
  x: [
    Z('multiple_blanks', '___ ich weiß, ist das Büro heute geschlossen. Wir kommen trotzdem vorbei, es sei ___, Sie haben etwas dagegen.', [['Soweit', ['Soweit', 'Sofern', 'Außer']], ['denn', ['denn', 'dass', 'wenn']]]),
    I('sentence_transformation', 'Mit „außer dass“: Der Film war gut. Nur das Ende war enttäuschend.', ['Der Film war gut, außer dass das Ende enttäuschend war.']),
    C('correct_sentence_selection', 'Welcher Satz drückt eine Bedingung aus?', ['Wir unterschreiben, sofern die Frist verlängert wird.', 'Wir unterschreiben, außer dass die Frist verlängert wurde.', 'Wir unterschreiben, soweit die Frist verlängert wurde.'], 0),
    K('word_categorization', [['Einschränkung des Geltungsbereichs', ['soweit', 'insoweit … als', 'insofern … als']], ['Bedingung', ['sofern', 'vorausgesetzt, dass']], ['Ausnahme', ['es sei denn', 'außer dass', 'nur dass']]]),
  ],
  rel: ['de-g-conditional-clauses', 'de-g-conditional-without-wenn', 'de-g-argumentation-advanced'],
},
];
