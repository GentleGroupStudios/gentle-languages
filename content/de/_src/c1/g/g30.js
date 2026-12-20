const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-wordplay-ambiguity', cat: 'style',
  title: 'Wordplay and ambiguity: homonyms, polysemy, structural ambiguity // Söz oyunları ve çok anlamlılık // Igra riječi i dvosmislenost',
  exp: {
    en: `Humour, advertising and headlines love **ambiguity** – and good writers avoid it where it is not intended.

**1. Lexical ambiguity**
- **Homonyms** (same form, unrelated meanings): *die **Bank*** (bench / bank), *das **Schloss*** (castle / lock), *der **Kiefer*** (jaw) vs. *die **Kiefer*** (pine) – sometimes the gender differs!
- **Polysemy** (related meanings): *die **Leiter*** (ladder) vs. *der **Leiter*** (head, manager); *der **Zug*** (train / move in chess / draught / trait).
- The German children's game **"Teekesselchen"** is based on exactly this: one player describes the two meanings of a word, the others guess it.

**2. Structural ambiguity**
- **Prepositional phrase attachment**: *Ich sah den Mann **mit dem Fernglas**.* – Did I use the binoculars, or did the man have them?
- **Genitive / possessor**: *die Beurteilung **des Lehrers*** – the teacher judges, or the teacher is judged?
- **Scope of negation or adjectives**: *alte Männer und Frauen* – are the women old, too?
- **Subject vs. object** (when case is not visible): *Die Mutter sieht die Tochter.* – feminine nominative and accusative look the same; word order suggests the mother is subject, but stress can reverse it.

**3. Resolving ambiguity**
- Word order: *Mit dem Fernglas sah ich den Mann.* (I used it)
- Relative clause: *Ich sah den Mann, der ein Fernglas hatte.*
- Different preposition or compound: *die Beurteilung **durch** den Lehrer* (he judges).
- Repetition: *alte Männer und alte Frauen*.

**4. Kalauer and puns**
A **Kalauer** is a (often groan-worthy) pun: *Was ist grün und klopft an die Tür? – Ein Klopfsalat.* (Kopfsalat + klopfen). Satire and cabaret use more pointed wordplay, often with political meaning.

**5. Irony signals in writing**: exaggeration (*ganz toll*), quotation marks (*die „Reform“*), contrast between register and content, particles such as *ja* and *natürlich*: *Natürlich hat **wieder** niemand etwas gewusst.*`,
    tr: `Mizah, reklam ve manşetler **çok anlamlılığı** sever – iyi yazarlar ise istenmediği yerde ondan kaçınır.

**1. Sözcüksel çok anlamlılık**
- **Eşsesliler**: *die Bank* (bank / banka), *das Schloss* (şato / kilit), *der Kiefer* (çene) – *die Kiefer* (çam).
- **Çok anlamlılık**: *die Leiter* (merdiven) – *der Leiter* (yönetici); *der Zug* (tren / satranç hamlesi / cereyan / özellik).
- **"Teekesselchen"** oyunu buna dayanır.

**2. Yapısal çok anlamlılık**
- *Ich sah den Mann mit dem Fernglas.* – Dürbünle mi gördüm, yoksa adamda mı dürbün vardı?
- *die Beurteilung des Lehrers* – öğretmen mi değerlendiriyor, değerlendirilen mi?
- *alte Männer und Frauen* – kadınlar da mı yaşlı?

**3. Çözme**: söz dizimi (*Mit dem Fernglas sah ich den Mann*), ilgi cümlesi, başka edat (*durch den Lehrer*), tekrar (*alte Männer und alte Frauen*).

**4. Kalauer**: genellikle "soğuk" kelime oyunu: *Was ist grün und klopft an die Tür? – Ein Klopfsalat.*

**5. Yazıda ironi işaretleri**: abartı, tırnak işareti (*die „Reform“*), üslup–içerik çelişkisi, *natürlich* gibi edatlar.`,
    bs: `Humor, reklame i naslovi vole **dvosmislenost** – a dobri pisci je izbjegavaju tamo gdje nije namjerna.

**1. Leksička dvosmislenost**
- **Homonimi**: *die Bank* (klupa / banka), *das Schloss* (dvorac / brava), *der Kiefer* (vilica) – *die Kiefer* (bor).
- **Polisemija**: *die Leiter* (merdevine) – *der Leiter* (rukovodilac); *der Zug* (voz / potez / promaja / crta karaktera).
- Igra **"Teekesselchen"** zasniva se upravo na tome.

**2. Strukturna dvosmislenost**
- *Ich sah den Mann mit dem Fernglas.* – Jesam li ja gledao dvogledom ili je čovjek imao dvogled?
- *die Beurteilung des Lehrers* – ocjenjuje li nastavnik ili je on ocijenjen?
- *alte Männer und Frauen* – jesu li i žene stare?

**3. Razrješavanje**: red riječi (*Mit dem Fernglas sah ich den Mann*), relativna rečenica, drugi prijedlog (*durch den Lehrer*), ponavljanje (*alte Männer und alte Frauen*).

**4. Kalauer**: često "otrcana" igra riječi: *Was ist grün und klopft an die Tür? – Ein Klopfsalat.*

**5. Signali ironije u pisanju**: pretjerivanje, navodnici (*die „Reform“*), kontrast registra i sadržaja, čestice poput *natürlich*.`,
  },
  rules: [
    ['Check the gender: it may change the meaning // Cinsiyete bakın: anlam değişebilir // Provjerite rod: može promijeniti značenje',
     'der Leiter / die Leiter, der Kiefer / die Kiefer, der See / die See, das Steuer / die Steuer. // der/die Leiter … // der/die Leiter …',
     [['Der Leiter der Feuerwehr stieg selbst auf die Leiter.', 'The fire chief climbed the ladder himself. // İtfaiye amiri merdivene kendisi çıktı. // Šef vatrogasaca sam se popeo na merdevine.']]],
    ['Move or rephrase to remove ambiguity // Belirsizliği gidermek için yer değiştirin // Premjestite ili preformulišite',
     'Mit dem Fernglas sah ich den Mann. / Ich sah den Mann, der ein Fernglas trug. // … // …',
     [['Die Bewertung durch die Lehrerin fiel streng aus.', "The teacher's assessment (of others) was strict. // Öğretmenin yaptığı değerlendirme sertti. // Ocjena koju je dala nastavnica bila je stroga."]]],
  ],
  mist: [
    ['Der Steuer ist zu hoch.', 'Die Steuer ist zu hoch.', 'die Steuer = tax; das Steuer = steering wheel. // die Steuer = vergi; das Steuer = direksiyon. // die Steuer = porez; das Steuer = volan.'],
    ['Ich traf den Freund meiner Schwester mit dem Auto. (unclear)', 'Ich traf den Freund meiner Schwester, als ich mit dem Auto unterwegs war.', 'Avoid unintended ambiguity in formal texts. // Resmî metinlerde istenmeyen belirsizlikten kaçının. // U formalnim tekstovima izbjegavajte nenamjernu dvosmislenost.'],
  ],
  x: [
    K('word_categorization', [['Homonym mit anderem Genus', ['der/die Leiter', 'der/die Kiefer', 'das/die Steuer']], ['gleiches Genus, mehrere Bedeutungen', ['die Bank', 'das Schloss', 'der Zug']]]),
    I('sentence_transformation', 'Eindeutig machen (ich benutze das Fernglas): Ich sah den Mann mit dem Fernglas.', ['Mit dem Fernglas sah ich den Mann.', 'Ich sah den Mann durch das Fernglas.']),
    C('article_selection', 'Er sitzt am ___ und fährt.', ['Steuer (das)', 'Steuer (die)', 'Steuer (der)'], 0),
    C('correct_sentence_selection', 'Welcher Satz ist eindeutig?', ['Die Kritik am Lehrer war heftig.', 'Die Kritik des Lehrers war heftig.', 'Die Beurteilung des Lehrers war heftig.'], 0),
  ],
  rel: ['de-g-noun-gender', 'de-g-relative-clauses-advanced'],
},
];
