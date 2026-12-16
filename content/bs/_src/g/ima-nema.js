const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-ima-nema', cat: 'syntax',
  t: 'Ima / nema: there is, there isn’t // ima / nema: es gibt, es gibt nicht // ima / nema: var, yok',
  e: [
    'Without a personal subject, **ima** means **there is / there are** and **nema** means **there is no / there are no**.\n\n| | example |\n|---|---|\n| ima + nominative (countable) | *U sobi ima krevet.* There is a bed in the room. |\n| ima + genitive (quantity, uncountable) | *Ima hljeba. Ima puno ljudi.* There is bread. There are many people. |\n| nema + **genitive** (always) | *Nema lifta. Nema vode. Nema ljudi.* |\n\nThe verb is **always 3rd person singular**, even with a plural noun: *Ima pet soba.* (not *imaju*).\n\n**Questions**: *Ima li …?* / *Da li ima …?* — short answers *Ima.* / *Nema.*\n\nCompare with possession: *Imam auto* (I have a car) – *U garaži ima auto* (there is a car in the garage) – *Nema auta* (there is no car).\n\nUseful fixed phrases: *Nema problema.* (No problem.) *Nema na čemu.* (You’re welcome.) *Nema ga.* (He isn’t here.)',
    'Ohne persönliches Subjekt bedeutet **ima** **es gibt** und **nema** **es gibt kein(e)**.\n\n| | Beispiel |\n|---|---|\n| ima + Nominativ (zählbar) | *U sobi ima krevet.* Im Zimmer gibt es ein Bett. |\n| ima + Genitiv (Menge) | *Ima hljeba. Ima puno ljudi.* |\n| nema + **Genitiv** (immer) | *Nema lifta. Nema vode.* |\n\nDas Verb steht **immer im Singular**: *Ima pet soba.*\n\nFragen: *Ima li …?* — *Ima. / Nema.*\n\nVergleich: *Imam auto* (ich habe) – *U garaži ima auto* (es gibt) – *Nema auta* (es gibt keins).\n\nFeste Wendungen: *Nema problema. Nema na čemu. Nema ga.* (Er ist nicht da.)',
    'Kişisel bir özne olmadan **ima** **var**, **nema** **yok** demektir – Türkçedeki var/yok yapısına çok benzer!\n\n| | örnek |\n|---|---|\n| ima + yalın (sayılabilen) | *U sobi ima krevet.* Odada bir yatak var. |\n| ima + tamlayan (miktar) | *Ima hljeba. Ima puno ljudi.* Ekmek var. Çok insan var. |\n| nema + **tamlayan** (her zaman) | *Nema lifta. Nema vode.* Asansör yok. Su yok. |\n\nFiil **her zaman tekil**dir: *Ima pet soba.* (Beş oda var.)\n\nSorular: *Ima li …?* (… var mı?) — *Ima. / Nema.*\n\nKarşılaştırın: *Imam auto* (arabam var) – *U garaži ima auto* (garajda araba var) – *Nema auta* (araba yok).\n\nKalıplar: *Nema problema.* (Sorun yok.) *Nema na čemu.* (Rica ederim.) *Nema ga.* (Burada değil.)',
  ],
  rules: [
    ['Ima = there is // ima = es gibt // ima = var', 'Always singular. // Immer Singular. // Her zaman tekil.', [['U gradu ima pet kina.', 'There are five cinemas in the city. // In der Stadt gibt es fünf Kinos. // Şehirde beş sinema var.']]],
    ['Nema + genitive // nema + Genitiv // nema + tamlayan', 'Nema lifta, nema vremena. // Nema lifta. // Nema lifta.', [['Danas nema nastave.', 'There are no classes today. // Heute gibt es keinen Unterricht. // Bugün ders yok.']]],
  ],
  mist: [
    ['Nema lift.', 'Nema lifta.', 'nema + genitive. // nema + Genitiv. // nema + tamlayan.'],
    ['Imaju tri sobe u stanu.', 'U stanu ima tri sobe.', '“There are” = ima (singular). // „es gibt“ = ima. // “var” = ima.'],
    ['Ne ima vode.', 'Nema vode.', 'Negative is one word. // Verneinung ist ein Wort. // Olumsuz tek kelime.'],
  ],
  x: [
    C('case_selection', 'Nema ___. (problem) // Nema ___. (problem) // Nema ___. (problem)', ['problema', 'problem', 'problemu'], 0),
    Z('fill_blank', 'U ovoj ulici ___ pet restorana, ali ___ banke.', ['ima :: ima,imaju,nema', 'nema :: ima,imaju,nema'], 'In this street there are five restaurants but no bank. // In dieser Straße gibt es fünf Restaurants, aber keine Bank. // Bu sokakta beş restoran var ama banka yok.'),
    I('translate_sentence', 'Translate: “Is there a pharmacy here?” // Übersetze: „Gibt es hier eine Apotheke?“ // Çevirin: “Burada eczane var mı?”', 'Ima li ovdje apoteka?|Da li ovdje ima apoteka?|Ima li ovdje apoteke?|Da li ima apoteka ovdje?'),
  ],
  rel: ['bs-g-imati-nemati', 'bs-g-genitive', 'bs-g-locative'],
};
