const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-demonstratives-advanced', cat: 'pronouns',
  title: 'Advanced demonstratives: derjenige, derselbe, ebendieser, jener, solch- // İleri düzey işaret zamirleri // Napredne pokazne zamjenice',
  exp: {
    en: `Formal and academic German uses a richer set of demonstratives to refer **precisely** – to people defined by a relative clause, to identical things, or back to something just mentioned.

**1. derjenige / diejenige / dasjenige / diejenigen (+ relative clause)**
"the one(s) who/that" – prepares a relative clause. Both parts are declined: *der-* like the definite article, *-jenige* like an adjective (weak).
- ***Diejenigen**, **die** am lautesten schreien, haben nicht immer recht.*
- *Wir danken **denjenigen**, **die** geholfen haben.* (dative plural)
- *Das Angebot gilt nur für **diejenigen** Kunden, **die** sich angemeldet haben.*
Often replaceable by *der/die* or *wer*: *Wer am lautesten schreit, …*

**2. derselbe / dieselbe / dasselbe** – "the same (one)" = **identical**, one word, declined in both parts: *Wir wohnen im **selben** Haus / in **demselben** Haus.* *Er trägt **dieselbe** Jacke wie gestern.* (the same one)
Contrast: ***der gleiche*** = of the same kind (two separate items): *Wir haben **die gleiche** Jacke* (two jackets, same model). In everyday speech the distinction is often ignored.

**3. ebendieser / ebender / ebenjener** – "precisely this/that", emphatic reference back: ***Ebendiese** Frage stellt sich auch heute.* (formal)

**4. jener** – "that (one)", formal; mainly in contrast with *dieser* (*dieser … jener* = the latter … the former) or for something distant/known: *in **jenen** Jahren*, *Dieser Vorschlag ist billiger, **jener** nachhaltiger.*

**5. solch- / so ein**: *ein **solches** Verhalten / **solch ein** Verhalten / so ein Verhalten (spoken)*; plural ***solche** Aussagen*. After *ein* adjective-like endings: *ein solcher Fall, eines solchen Falles*.

**6. Referring back in texts** (*Textverweis*): *Letzterer/Letztere* (the latter), *Ersterer* (the former), *Ersteres … Letzteres*; *dies* for a whole statement: ***Dies** zeigt, dass …*`,
    tr: `Resmî ve akademik Almanca **kesin gönderme** için daha zengin işaret zamirleri kullanır.

**1. derjenige / diejenige / dasjenige (+ ilgi cümlesi)** – "… olan(lar)": *Diejenigen, die am lautesten schreien, haben nicht immer recht.* (En yüksek sesle bağıranlar her zaman haklı değildir.) Her iki kısım çekimlenir: *denjenigen, die geholfen haben*.
**2. derselbe / dieselbe / dasselbe** – "aynısı" (özdeş): *Er trägt dieselbe Jacke wie gestern.* (dünküyle aynı ceket) ↔ *der gleiche* = aynı türden: *Wir haben die gleiche Jacke.* (iki ayrı ceket)
**3. ebendieser** – "tam da bu" (vurgulu, resmî): *Ebendiese Frage stellt sich auch heute.*
**4. jener** – "o" (resmî), çoğunlukla *dieser* ile karşıtlıkta: *Dieser Vorschlag ist billiger, jener nachhaltiger.*
**5. solch- / so ein**: *ein solches Verhalten*, *solche Aussagen*.
**6. Metin içi gönderme**: *Ersterer … Letzterer* (ilki … sonuncusu); *Dies zeigt, dass …*`,
    bs: `Formalni i akademski njemački koristi bogatiji skup pokaznih zamjenica za **preciznu referencu**.

**1. derjenige / diejenige / dasjenige (+ relativna rečenica)** – "onaj/ona koji/koja": *Diejenigen, die am lautesten schreien, haben nicht immer recht.* (Oni koji najglasnije viču nisu uvijek u pravu.) Oba dijela se dekliniraju: *denjenigen, die geholfen haben*.
**2. derselbe / dieselbe / dasselbe** – "isti" (identičan): *Er trägt dieselbe Jacke wie gestern.* (istu jaknu kao jučer) ↔ *der gleiche* = iste vrste: *Wir haben die gleiche Jacke.* (dvije jakne, isti model)
**3. ebendieser** – "upravo ovaj" (naglašeno, formalno): *Ebendiese Frage stellt sich auch heute.*
**4. jener** – "onaj" (formalno), često u kontrastu s *dieser*: *Dieser Vorschlag ist billiger, jener nachhaltiger.*
**5. solch- / so ein**: *ein solches Verhalten*, *solche Aussagen*.
**6. Upućivanje u tekstu**: *Ersterer … Letzterer* (prvi … potonji); *Dies zeigt, dass …*`,
  },
  rules: [
    ['Decline both parts of derjenige / derselbe // derjenige / derselbe’nin iki kısmı da çekimlenir // Oba dijela derjenige / derselbe se dekliniraju',
     'denjenigen, desjenigen; demselben, derselben. // … // …',
     [['Die Preise werden nur denjenigen Teilnehmenden erstattet, die eine Quittung vorlegen.', 'Costs are only reimbursed to those participants who present a receipt. // Masraflar yalnızca makbuz sunan katılımcılara geri ödenir. // Troškovi se vraćaju samo onim učesnicima koji predoče priznanicu.']]],
    ['derselbe = identical; der gleiche = same kind // derselbe = özdeş; der gleiche = aynı türden // derselbe = identičan; der gleiche = iste vrste',
     'In careful writing keep the distinction. // Dikkatli yazıda ayrımı koruyun. // U pažljivom pisanju čuvajte razliku.',
     [['Beide Studien stammen von demselben Institut, kommen aber nicht zum gleichen Ergebnis.', 'Both studies come from the same institute but do not reach the same result. // Her iki çalışma da aynı enstitüden ama aynı sonuca varmıyor. // Obje studije potiču od istog instituta, ali ne dolaze do istog rezultata.']]],
  ],
  mist: [
    ['Wir danken diejenigen, die geholfen haben.', 'Wir danken denjenigen, die geholfen haben.', 'danken + dative: denjenigen. // danken + datif. // danken + dativ.'],
    ['Wir wohnen im dem selben Haus.', 'Wir wohnen im selben Haus. / Wir wohnen in demselben Haus.', 'derselbe is one word; with contraction: im selben. // derselbe tek sözcük. // derselbe je jedna riječ.'],
  ],
  x: [
    Z('multiple_blanks', 'Der Preis geht an ___, die die beste Idee eingereicht haben. Wir gratulieren ___ Gewinnerinnen herzlich.', [['diejenigen', ['diejenigen', 'denjenigen', 'derjenigen']], ['denjenigen', ['denjenigen', 'diejenigen', 'derjenigen']]]),
    C('correct_sentence_selection', 'Zwei Freundinnen kaufen unabhängig voneinander ein Kleid desselben Modells. Was ist präzise?', ['Sie haben das gleiche Kleid.', 'Sie haben dasselbe Kleid.', 'Sie haben jenes Kleid.'], 0),
    I('sentence_transformation', 'Mit „derjenige“: Wer zu spät kommt, muss draußen warten.', ['Derjenige, der zu spät kommt, muss draußen warten.', 'Diejenigen, die zu spät kommen, müssen draußen warten.']),
    M('word_matching', [['ebendieser', 'genau dieser (betont)'], ['jener', 'der andere, entferntere'], ['Letzterer', 'der zuletzt genannte'], ['ein solcher', 'einer von dieser Art']]),
  ],
  rel: ['de-g-demonstratives', 'de-g-relative-clauses-advanced'],
},
];
