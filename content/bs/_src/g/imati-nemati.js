const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-imati-nemati', cat: 'verbs',
  t: 'Imati and nemati (to have / not to have) // imati und nemati (haben / nicht haben) // imati ve nemati (sahip olmak / olmamak)',
  e: [
    '*Imati* is a regular -a verb; its negative is **one word**, *nemati*:\n\n| | imati | nemati |\n|---|---|---|\n| ja | imam | nemam |\n| ti | imaš | nemaš |\n| on/ona/ono | ima | nema |\n| mi | imamo | nemamo |\n| vi | imate | nemate |\n| oni/one/ona | imaju | nemaju |\n\n**Never** say *ne imam*.\n\n**Questions**: *Imaš li auto?* or *Da li imaš auto?* Short answers: *Imam. / Nemam.*\n\n**Age** uses imati: *Imam dvadeset godina* (literally “I have twenty years”). Do not use *biti* here.\n\n**After nemati** the noun often goes into the genitive (*Nemam vremena, Nema problema*). You will learn the genitive in Chapter 10; for now learn these as phrases.\n\n**Ima / nema** without a subject means “there is / there isn’t” – see Chapter 14.',
    '*imati* ist ein regelmäßiges a-Verb; die Verneinung ist **ein Wort**: *nemati*.\n\n| | imati | nemati |\n|---|---|---|\n| ja | imam | nemam |\n| ti | imaš | nemaš |\n| on/ona/ono | ima | nema |\n| mi | imamo | nemamo |\n| vi | imate | nemate |\n| oni/one/ona | imaju | nemaju |\n\n**Nie** *ne imam* sagen. Deutsch „kein“ entspricht meist einfach *nemam*: *Nemam auto* = Ich habe kein Auto.\n\n**Fragen**: *Imaš li auto?* oder *Da li imaš auto?* Kurzantwort: *Imam. / Nemam.*\n\n**Alter** mit imati: *Imam dvadeset godina* (wörtlich „ich habe zwanzig Jahre“) – nicht *ja sam dvadeset*.\n\n**Nach nemati** steht oft der Genitiv (*Nemam vremena, Nema problema*). Der Genitiv kommt in Kapitel 10; lerne diese Ausdrücke vorerst als feste Wendungen.',
    'Türkçede sahiplik *var / yok* ile anlatılır (*Arabam var*). Boşnakçada bunun için bir **fiil** kullanılır: *imati* (sahip olmak). Olumsuzu **tek kelimedir**: *nemati*.\n\n| | imati | nemati |\n|---|---|---|\n| ja | imam | nemam |\n| ti | imaš | nemaš |\n| on/ona/ono | ima | nema |\n| mi | imamo | nemamo |\n| vi | imate | nemate |\n| oni/one/ona | imaju | nemaju |\n\n*Imam auto* = Arabam var. *Nemam auto* = Arabam yok. Asla *ne imam* denmez.\n\n**Sorular**: *Imaš li auto?* veya *Da li imaš auto?* (Araban var mı?) Kısa cevap: *Imam. / Nemam.*\n\n**Yaş** imati ile söylenir: *Imam dvadeset godina* (Yirmi yaşındayım).\n\n**nemati’den sonra** isim çoğu zaman tamlayan hâlindedir (*Nemam vremena* – Vaktim yok). Bu hâli 10. bölümde öğreneceksiniz.',
  ],
  rules: [
    ['One-word negative // Verneinung in einem Wort // Tek kelimelik olumsuz', 'ne + imati → nemati. // ne + imati → nemati. // ne + imati → nemati.', [['Nemam pitanje.', 'I don’t have a question. // Ich habe keine Frage. // Sorum yok.']]],
    ['Age // Alter // Yaş', 'imati + number + godina/godine/godinu. // imati + Zahl + godina. // imati + sayı + godina.', [['Koliko imaš godina? — Imam trideset.', 'How old are you? — Thirty. // Wie alt bist du? — Dreißig. // Kaç yaşındasın? — Otuz.']]],
  ],
  mist: [
    ['Ne imam auto.', 'Nemam auto.', 'The negative is one word. // Die Verneinung ist ein Wort. // Olumsuz tek kelimedir.'],
    ['Ja sam dvadeset godina.', 'Imam dvadeset godina.', 'Age is expressed with imati. // Alter mit imati. // Yaş imati ile söylenir.'],
  ],
  x: [
    Z('verb_conjugation', 'Mi ___ dva auta, ali vi ___ nijedan.', ['imamo', 'nemate'], 'We have two cars, but you have none. // Wir haben zwei Autos, aber ihr habt keins. // Bizim iki arabamız var ama sizin hiç yok.'),
    I('sentence_transformation', 'Make it negative: “Ona ima telefon.” // Verneine: „Ona ima telefon.“ // Olumsuz yapın: “Ona ima telefon.”', 'Ona nema telefon.|Nema telefon.|Ona nema telefona.'),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Hangisi doğru?', ['Imam dvadeset godina.', 'Ja sam dvadeset godina.', 'Ne imam dvadeset godina.'], 0),
  ],
  rel: ['bs-g-negation', 'bs-g-genitive', 'bs-g-ima-nema'],
};
