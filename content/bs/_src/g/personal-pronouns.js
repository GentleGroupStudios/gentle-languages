const { C, M } = require('../h');
module.exports = {
  id: 'bs-g-personal-pronouns', cat: 'pronouns',
  t: 'Personal pronouns // Personalpronomen // Şahıs zamirleri',
  e: [
    'The subject pronouns are:\n\n| singular | plural |\n|---|---|\n| ja – I | mi – we |\n| ti – you (informal) | vi – you (plural or polite) |\n| on – he / it (m.) | oni – they (men or mixed) |\n| ona – she / it (f.) | one – they (women only) |\n| ono – it (n.) | ona – they (neuter plural) |\n\nTwo things are new for English speakers:\n1. **Bosnian distinguishes gender in “they”**: *oni* for men or mixed groups, *one* for women only.\n2. **Pronouns are usually dropped**, because the verb ending shows the person: *Umoran sam* = I am tired. Use the pronoun only for emphasis or contrast: *Ja sam iz Londona, a ti?*\n\n*On, ona, ono* also mean “it” — every noun has a gender, so a table (*sto*, m.) is *on* and a house (*kuća*, f.) is *ona*.\n\nPolite address: *Vi* (capitalised in letters) is used for one person you do not know well — see Chapter 2.',
    'Die Subjektpronomen sind:\n\n| Singular | Plural |\n|---|---|\n| ja – ich | mi – wir |\n| ti – du | vi – ihr / Sie |\n| on – er | oni – sie (Männer oder gemischt) |\n| ona – sie | one – sie (nur Frauen) |\n| ono – es | ona – sie (Neutrum Plural) |\n\nWichtig:\n1. **Im Plural gibt es drei Formen für „sie“**: *oni* (Männer oder gemischte Gruppe), *one* (nur Frauen), *ona* (Neutra).\n2. **Das Pronomen wird meist weggelassen**, weil die Verbform die Person zeigt: *Umoran sam* = Ich bin müde. Anders als im Deutschen ist das Pronomen nur für Betonung oder Kontrast nötig: *Ja sam iz Beča, a ti?*\n\n*On, ona, ono* richten sich wie im Deutschen nach dem grammatischen Geschlecht — aber das Geschlecht ist oft ein anderes: *sto* (Tisch) ist maskulin, *kuća* (Haus) feminin.',
    'Özne zamirleri şunlardır:\n\n| tekil | çoğul |\n|---|---|\n| ja – ben | mi – biz |\n| ti – sen | vi – siz |\n| on – o (erkek) | oni – onlar (erkekler ya da karışık) |\n| ona – o (kadın) | one – onlar (yalnız kadınlar) |\n| ono – o (nötr) | ona – onlar (nötr çoğul) |\n\nTürkçe konuşanlar için en önemli fark: Türkçede tek bir **o** vardır; Boşnakçada **cinsiyete göre** *on* (erkek), *ona* (kadın) ve *ono* (nötr) kullanılır. Bu, eşyalar için de geçerlidir: *sto* (masa) eril olduğu için *on*, *kuća* (ev) dişil olduğu için *ona* denir.\n\nTürkçede olduğu gibi Boşnakçada da zamir çoğu zaman **düşer**, çünkü fiil kişiyi gösterir: *Umoran sam* = Yorgunum. Zamir yalnızca vurgu ya da karşıtlık için kullanılır: *Ja sam iz Istanbula, a ti?*',
  ],
  rules: [
    ['Gender in the third person // Geschlecht in der 3. Person // Üçüncü şahısta cinsiyet', 'on (m.), ona (f.), ono (n.); plural oni, one, ona. // on, ona, ono; Plural oni, one, ona. // on (eril), ona (dişil), ono (nötr); çoğul oni, one, ona.', [['Amra i Lejla? One su iz Mostara.', 'Amra and Lejla? They are from Mostar. // Amra und Lejla? Sie sind aus Mostar. // Amra ve Lejla mı? Onlar Mostarlı.']]],
    ['Drop the pronoun // Pronomen weglassen // Zamiri düşürün', 'The verb shows the person; use pronouns only for emphasis. // Das Verb zeigt die Person; Pronomen nur zur Betonung. // Fiil kişiyi gösterir; zamiri yalnız vurgu için kullanın.', [['Iz Londona sam.', 'I’m from London. // Ich bin aus London. // Londralıyım.']]],
  ],
  mist: [
    ['Amra i Lejla, oni su …', 'Amra i Lejla, one su …', 'Two women = one. // Zwei Frauen = one. // İki kadın = one.'],
    ['Ona je Emir.', 'On je Emir.', 'Turkish speakers: choose on for a man, ona for a woman. // on für einen Mann. // Erkek için on, kadın için ona.'],
  ],
  x: [
    M('word_matching', [['ja', 'I // ich // ben'], ['ti', 'you (informal) // du // sen'], ['mi', 'we // wir // biz'], ['one', 'they (women) // sie (Frauen) // onlar (kadınlar)']]),
    C('correct_sentence_selection', 'Selma and Lejla are students. Which is correct? // Selma und Lejla sind Studentinnen. Was ist richtig? // Selma ve Lejla öğrenci. Hangisi doğru?', ['One su studentice.', 'Oni su studentice.', 'Ona su studentice.'], 0),
  ],
  rel: ['bs-g-biti-present', 'bs-g-ti-vi', 'bs-g-noun-gender'],
};
