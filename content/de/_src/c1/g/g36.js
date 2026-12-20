const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-negation-advanced', cat: 'negation',
  title: 'Advanced negation: position and scope of nicht, double negation, weder … noch, keinesfalls // İleri düzey olumsuzluk // Napredna negacija',
  exp: {
    en: `At C1 you need to negate **exactly the right element** and understand stylistic effects of negation.

**1. Sentence negation vs. part negation**
- **Sentence negation**: *nicht* goes as far to the end as possible, but **before** the second verb part, predicatives, directional phrases and most prepositional objects: *Ich habe ihn gestern **nicht** gesehen. / Er ist **nicht** krank. / Sie fährt **nicht** nach Wien.*
- **Part negation**: *nicht* goes **directly before** the negated element, often with a contrast (*sondern*): *Ich habe **nicht** ihn gesehen, sondern seine Schwester. / **Nicht** gestern, sondern heute.*

**2. Scope with quantifiers**
- *Ich habe **nicht alle** Filme gesehen.* = some, but not all.
- *Ich habe **alle** Filme **nicht** gesehen.* = unusual; means "for all films: I didn't see them" = I saw none → better: *Ich habe **keinen** Film gesehen.*
- *Nicht jeder* ≠ *jeder nicht*: *Nicht jeder mag Jazz* (some don't) vs. *Keiner mag Jazz*.
- *Er hat **absichtlich nicht** geantwortet* (he deliberately didn't answer) vs. *Er hat **nicht absichtlich** geantwortet* (he answered, but not on purpose).

**3. nicht vs. kein** – *kein* negates nouns with indefinite or no article: *Ich habe **keine** Zeit.* But *nicht* for definite nouns and for contrast: *Das ist **nicht** das Problem. / Das ist **nicht ein** Problem, sondern drei.*

**4. Double negation**
In standard German two negations cancel each other and produce a **positive with nuance** (litotes): *nicht unwichtig* (= quite important), *nicht ohne Grund* (= for good reason), *nicht unbegründet*. In some dialects double negation intensifies (*Da hat keiner nix gesagt*) – this is non-standard.

**5. Emphatic and correlative negation**
- *keinesfalls, keineswegs, auf keinen Fall, mitnichten, ganz und gar nicht, überhaupt nicht*
- *weder … noch* (neither … nor): ***Weder** der Vorstand **noch** die Mitarbeiter wussten davon.* (verb usually plural when both are plural; with two singulars both singular and plural occur)
- *nicht einmal* (not even), *noch nicht* (not yet), *nicht mehr* (no longer), *kein … mehr*.`,
    tr: `C1'de **tam olarak doğru öğeyi** olumsuzlamanız gerekir.

**1. Cümle olumsuzluğu – öğe olumsuzluğu**
- Cümle: *nicht* mümkün olduğunca sona, ama ikinci fiil parçası, yüklem ve yön öğelerinden önce: *Ich habe ihn gestern nicht gesehen.*
- Öğe: *nicht* doğrudan olumsuzlanan öğeden önce, genellikle *sondern* ile: *Ich habe nicht ihn gesehen, sondern seine Schwester.*

**2. Niceleyicilerle kapsam**
- *Ich habe nicht alle Filme gesehen.* = bazılarını gördüm, hepsini değil.
- *Nicht jeder mag Jazz* (bazıları sevmez) ↔ *Keiner mag Jazz* (kimse sevmez).
- *Er hat absichtlich nicht geantwortet* (kasten cevap vermedi) ↔ *Er hat nicht absichtlich geantwortet* (cevap verdi ama kasten değil).

**3. nicht – kein**: *kein* belirsiz/artikelsiz isimleri olumsuzlar; belirli isimler ve karşıtlık için *nicht*.

**4. Çift olumsuzluk**: Standart Almancada olumluya döner (litotes): *nicht unwichtig* (oldukça önemli), *nicht ohne Grund* (boşuna değil). Lehçelerde pekiştirme yapabilir (standart dışı).

**5. Vurgulu olumsuzluk**: *keinesfalls, keineswegs, mitnichten, ganz und gar nicht*; *weder … noch* (ne … ne de); *nicht einmal, noch nicht, nicht mehr*.`,
    bs: `Na C1 trebate negirati **tačno pravi element**.

**1. Rečenična negacija – negacija dijela**
- Rečenična: *nicht* što bliže kraju, ali prije drugog glagolskog dijela, predikativa i odredbe smjera: *Ich habe ihn gestern nicht gesehen.*
- Dijela: *nicht* neposredno ispred negiranog elementa, često sa *sondern*: *Ich habe nicht ihn gesehen, sondern seine Schwester.*

**2. Opseg s kvantifikatorima**
- *Ich habe nicht alle Filme gesehen.* = neke jesam, ali ne sve.
- *Nicht jeder mag Jazz* (neki ne vole) ↔ *Keiner mag Jazz* (niko ne voli).
- *Er hat absichtlich nicht geantwortet* (namjerno nije odgovorio) ↔ *Er hat nicht absichtlich geantwortet* (odgovorio je, ali ne namjerno).

**3. nicht – kein**: *kein* negira imenice s neodređenim ili bez člana; *nicht* za određene imenice i kontrast.

**4. Dvostruka negacija**: u standardnom njemačkom daje pozitivno značenje (litota): *nicht unwichtig* (prilično važno), *nicht ohne Grund* (s razlogom). U dijalektima može pojačavati (nestandardno) – za razliku od bosanskog, gdje je dvostruka negacija normalna (*niko ništa nije rekao*).

**5. Naglašena negacija**: *keinesfalls, keineswegs, mitnichten, ganz und gar nicht*; *weder … noch* (ni … ni); *nicht einmal, noch nicht, nicht mehr*.`,
  },
  rules: [
    ['nicht before the element you contrast // Karşıtlık yapılan öğeden önce nicht // nicht ispred elementa koji se kontrastira',
     'Nicht der Minister hat das gesagt, sondern sein Sprecher. // … // …',
     [['Wir haben nicht über das Budget gestritten, sondern über den Zeitplan.', "We didn't argue about the budget but about the schedule. // Bütçe hakkında değil, takvim hakkında tartıştık. // Nismo se svađali oko budžeta, nego oko rasporeda."]]],
    ['Standard German: double negation = positive // Standart Almanca: çift olumsuz = olumlu // Standardni njemački: dvostruka negacija = pozitivno',
     'nicht unwichtig = rather important; niemand hat nichts gesagt = everybody said something. // … // …',
     [['Die Kritik ist nicht unberechtigt.', 'The criticism is not unjustified (= fairly justified). // Eleştiri haksız değil. // Kritika nije neopravdana.']]],
  ],
  mist: [
    ['Ich habe nicht Zeit.', 'Ich habe keine Zeit.', 'kein with nouns without article. // Artikelsiz isimlerle kein. // kein uz imenice bez člana.'],
    ['Niemand hat nichts gesagt. (meaning: nobody said anything)', 'Niemand hat etwas gesagt.', 'In standard German two negatives cancel out. // … // U standardnom njemačkom dvije negacije se poništavaju (za razliku od bosanskog).'],
  ],
  x: [
    C('mc_comprehension', '„Ich habe nicht alle Bücher gelesen.“ Was bedeutet das?', ['Ich habe einige, aber nicht alle gelesen.', 'Ich habe kein Buch gelesen.', 'Ich habe alle gelesen.'], 0),
    I('sentence_transformation', 'Teilnegation mit „sondern“: Anna hat angerufen (nicht Anna – Maria).', ['Nicht Anna hat angerufen, sondern Maria.']),
    Z('multiple_blanks', '___ das Wetter ___ die Anreise war ein Problem.', [['Weder', ['Weder', 'Nicht', 'Kein']], ['noch', ['noch', 'oder', 'nicht']]]),
    C('correct_sentence_selection', 'Welcher Satz bedeutet „Die Frage ist ziemlich wichtig“?', ['Die Frage ist nicht unwichtig.', 'Die Frage ist nicht wichtig.', 'Die Frage ist keineswegs wichtig.'], 0),
  ],
  rel: ['de-g-negation-nicht-kein', 'de-g-epistemic-expressions'],
},
];
