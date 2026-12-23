// C1 authoring helper module: re-exports the B2 helpers (../b2/x.js -> b1 -> a2 -> h.js) and adds C1 templates.
// C1 readings: glossary + comprehension questions in Bosnian (no parallel translation), longer texts.
const x = require('../b2/x');
const I3 = {
  ...x.I2,
  reg3: 'Which register does the sentence belong to? // Zu welchem Register gehört der Satz? // Cümle hangi üslup düzeyine ait?',
  imp: 'What is meant but not said? // Was ist gemeint, aber nicht gesagt? // Söylenmeyen ama kastedilen ne?',
  para: 'Choose the best paraphrase. // Wähle die beste Paraphrase. // En iyi yeniden ifadeyi seçin.',
  nom: 'Rewrite in nominal style. // Schreib im Nominalstil um. // İsim ağırlıklı üslupla yeniden yazın.',
  verb: 'Rewrite in plain verbal style. // Schreib in einfachem Verbalstil um. // Sade, fiil ağırlıklı üslupla yeniden yazın.',
  idiom: 'What does the idiom mean? // Was bedeutet die Redewendung? // Deyim ne anlama geliyor?',
  coll: 'Choose the correct collocation. // Wähle die passende Kollokation. // Doğru eşdizimi seçin.',
  tone: 'What is the speaker’s attitude? // Welche Haltung hat der Sprecher? // Konuşmacının tutumu nedir?',
  lect: 'Listen to the lecture excerpt and answer. // Hör den Vorlesungsausschnitt und antworte. // Ders kesitini dinleyin ve cevaplayın.',
  med: 'Mediation: pass on the content in Bosnian. // Sprachmittlung: Gib den Inhalt auf Bosnisch wieder. // Aracılık: İçeriği Boşnakça aktarın.',
  aff: 'Complete the word with the correct affix. // Ergänze das Wort mit dem richtigen Affix. // Kelimeyi doğru ekle tamamlayın.',
};
const CK3 = {
  reg: 'I kept the register appropriate to the genre throughout. // Ich habe das Register der Textsorte durchgehend eingehalten. // Metin türüne uygun üslubu baştan sona korudum.',
  nom: 'I used nominal constructions where the genre requires them, without overloading the text. // Ich habe Nominalkonstruktionen passend eingesetzt, ohne zu überladen. // Gerekli yerlerde isim yapıları kullandım, metni ağırlaştırmadan.',
  src: 'I attributed ideas to sources (prema …, kako navodi …) and did not invent quotations. // Ich habe Ideen Quellen zugeordnet und keine Zitate erfunden. // Fikirleri kaynaklara dayandırdım (prema …, kako navodi …), alıntı uydurmadım.',
  counter: 'I anticipated and answered a counter-argument. // Ich habe ein Gegenargument vorweggenommen und beantwortet. // Bir karşı argümanı önceden ele alıp cevapladım.',
  coh: 'Paragraphs are linked with cohesive devices (s tim u vezi, naime, shodno tome …). // Absätze sind mit Kohäsionsmitteln verbunden. // Paragraflar bağdaşıklık araçlarıyla bağlandı (s tim u vezi, naime, shodno tome …).',
  nuance: 'I expressed degrees of certainty and nuance precisely. // Ich habe Grade von Gewissheit und Nuancen genau ausgedrückt. // Kesinlik derecelerini ve nüansları isabetli ifade ettim.',
  bal: 'I treated sensitive topics in a balanced, respectful way. // Ich habe sensible Themen ausgewogen und respektvoll behandelt. // Hassas konuları dengeli ve saygılı biçimde ele aldım.',
  fic: 'If I invented people, data or institutions, I said so clearly. // Erfundene Personen, Daten oder Institutionen habe ich als erfunden gekennzeichnet. // Uydurma kişi, veri veya kurumları açıkça belirttim.',
};
const ck3 = (...keys) => keys.map((k) => CK3[k] || x.CK2[k] || x.CK[k] || k);
const R4 = ['task', 'structure', 'coherence', 'vocabulary', 'grammar'];
module.exports = { ...x, I3, CK3, ck3, R4 };
