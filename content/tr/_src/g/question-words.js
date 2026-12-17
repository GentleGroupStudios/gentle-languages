const { C, Z, M } = require('../h');
module.exports = {
  id: 'tr-g-question-words', cat: 'syntax',
  t: 'Question words // Fragewörter // Upitne riječi', tr: 'Soru kelimeleri',
  e: {
    en: `## The question words

| word | meaning | example |
|---|---|---|
| ne | what | *Ne yapıyorsun?* |
| kim | who | *O kim?* |
| nerede / nereye / nereden | where / where to / where from | *Nereye gidiyorsun?* |
| ne zaman | when | *Ne zaman geliyorsun?* |
| nasıl | how | *Nasılsın? Nasıl gidiyorsun?* |
| neden / niçin / niye | why | *Neden gülüyorsun?* |
| hangi | which | *Hangi otobüs?* |
| kaç | how many | *Kaç kardeşin var?* |
| ne kadar | how much | *Bu ne kadar?* |
| kaçta | at what time | *Saat kaçta?* |

### Position
The question word usually stands **directly before the verb**: *Sen bugün **nereye** gidiyorsun?*

### No mI!
A sentence with a question word does **not** take the question particle mI: *Ne yapıyorsun?* – never *Ne yapıyor musun?*

### Question words take cases
They behave like nouns: **kim** → kimi (whom), kime (to whom), kimden (from whom), kiminle (with whom), kimin (whose); **ne** → neyi, neye, neden (also "why"!), neyle; **nere-** → nerede, nereye, nereden, neresi.

### With "to be"
Personal endings attach to the question word: *Kimsin? Neredesiniz? Nasılsın? Kaç yaşındasın?*

### Answers with çünkü
*Neden? – Çünkü yorgunum.* (Because I'm tired.)`,
    de: `## Die Fragewörter

| Wort | Bedeutung | Beispiel |
|---|---|---|
| ne | was | *Ne yapıyorsun?* |
| kim | wer | *O kim?* |
| nerede / nereye / nereden | wo / wohin / woher | *Nereye gidiyorsun?* |
| ne zaman | wann | *Ne zaman geliyorsun?* |
| nasıl | wie | *Nasıl gidiyorsun?* |
| neden / niçin / niye | warum | *Neden?* |
| hangi | welcher | *Hangi otobüs?* |
| kaç | wie viele | *Kaç kardeşin var?* |
| ne kadar | wie viel | *Bu ne kadar?* |

### Stellung
Direkt **vor dem Verb**.

### Kein mI!
*Ne yapıyorsun?* – nie *Ne yapıyor musun?*

### Fragewörter mit Kasus
**kim** → kimi (wen), kime (wem), kimden, kiminle (mit wem), kimin (wessen).

### Mit „sein“
*Kimsin? Neredesiniz?*

### Antwort mit çünkü
*Neden? – Çünkü yorgunum.*`,
    bs: `## Upitne riječi

| riječ | značenje | primjer |
|---|---|---|
| ne | šta | *Ne yapıyorsun?* |
| kim | ko | *O kim?* |
| nerede / nereye / nereden | gdje / kamo / odakle | *Nereye gidiyorsun?* |
| ne zaman | kada | *Ne zaman geliyorsun?* |
| nasıl | kako | *Nasıl gidiyorsun?* |
| neden / niçin / niye | zašto | *Neden?* |
| hangi | koji | *Hangi otobüs?* |
| kaç | koliko (komada) | *Kaç kardeşin var?* |
| ne kadar | koliko (količina, cijena) | *Bu ne kadar?* |

### Mjesto
Neposredno **ispred glagola** – ne na početku kao u bosanskom.

### Bez mI!
*Ne yapıyorsun?* – nikad *Ne yapıyor musun?*

### Padeži upitnih riječi
**kim** → kimi (koga), kime (kome), kimden (od koga), kiminle (s kim), kimin (čiji) – kao bosanski ko/koga/kome.

### S „biti“
*Kimsin? Neredesiniz?*

### Odgovor s çünkü
*Neden? – Çünkü yorgunum.* (Zato što sam umoran.)`,
  },
  rules: [
    ['No mI // Kein mI // Bez mI', 'Question word OR mI, not both. // Fragewort ODER mI. // Upitna riječ ILI mI.', [
      ['Nereye gidiyorsun? – Eve mi gidiyorsun?', 'Where are you going? – Are you going home? // Wohin gehst du? – Gehst du nach Hause? // Kamo ideš? – Ideš li kući?'],
    ]],
    ['Cases // Kasus // Padeži', 'kim/ne/nere- + case. // kim/ne/nere- + Kasus. // kim/ne/nere- + padež.', [
      ['Kime veriyorsun? Kimden alıyorsun?', 'To whom are you giving it? From whom are you taking it? // Wem gibst du es? Von wem nimmst du es? // Kome daješ? Od koga uzimaš?'],
    ]],
  ],
  mist: [
    ['Ne yapıyor musun?', 'Ne yapıyorsun?', 'No mI with question words. // Kein mI mit Fragewort. // Bez mI uz upitnu riječ.'],
    ['Nerede gidiyorsun?', 'Nereye gidiyorsun?', 'Direction → nereye. // Richtung → nereye. // Smjer → nereye.'],
    ['Kim ile?', 'Kiminle?', 'kim + ile = kiminle. // kim + ile = kiminle. // kim + ile = kiminle.'],
  ],
  x: [
    M('word_matching', [['Kaç?', 'Üç.'], ['Nerede?', 'Evde.'], ['Ne zaman?', 'Yarın.'], ['Kiminle?', 'Ablamla.'], ['Neden?', 'Çünkü hastayım.']], { i: 'Match question and answer. // Ordne Frage und Antwort zu. // Spoji pitanje i odgovor.' }),
    Z('fill_blank', '___ telefon ediyorsun? – Babama.', ['Kime :: Kime,Kimi,Kimin']),
    C('correct_sentence_selection', 'Which is correct? // Was ist richtig? // Šta je tačno?', ['Ne zaman geliyorsun?', 'Ne zaman geliyor musun?', 'Geliyor ne zaman musun?'], 0),
  ],
  rel: 'question-particle-mi word-order-sov dative-case ablative-case locative-case instrumental-ile',
};
