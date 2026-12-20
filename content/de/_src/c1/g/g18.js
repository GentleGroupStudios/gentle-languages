const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-case-government-advanced', cat: 'cases',
  title: 'Advanced case government: verbs, adjectives and nouns with fixed cases and prepositions // İleri düzey durum yönetimi: sabit durum ve edat alan fiiller, sıfatlar ve adlar // Napredna rekcija: glagoli, pridjevi i imenice s fiksnim padežima i prijedlozima',
  exp: {
    en: `At C1, precision depends on knowing which case or preposition a word **governs** (*Rektion*). Errors here are among the most noticeable in advanced learners' German.

**1. Verbs with two objects**
- Accusative person + genitive thing (formal/legal): *jemanden **eines Verbrechens** verdächtigen / beschuldigen / überführen*
- Dative person + accusative thing: *jemandem **etwas** vorwerfen / zutrauen / verweigern / ersparen*
- Accusative person + preposition: *jemanden **zu etwas** bewegen / überreden / ermutigen*; *jemanden **von etwas** abhalten / überzeugen*; *jemanden **an etwas** hindern / erinnern*; *jemanden **um etwas** bitten / beneiden*; *jemanden **vor etwas** warnen / bewahren*.

**2. Adjectives with fixed case/preposition**
- Dative: *jemandem **behilflich, dankbar, fremd, gewachsen, überlegen, ähnlich*** – *Sie ist der Aufgabe gewachsen.*
- Genitive (formal): *sich einer Sache **bewusst, sicher, schuldig*** – *Er war sich des Risikos bewusst.*
- Preposition: *abhängig **von**, stolz **auf**, empfänglich **für**, gewöhnt **an**, zuständig **für**, besorgt **um**, frei **von***.

**3. Nouns keep the government of their verb or adjective**
*sich fürchten **vor** → die Furcht **vor**; sich interessieren **für** → das Interesse **an** (!); verzichten **auf** → der Verzicht **auf**; abhängig **von** → die Abhängigkeit **von**; teilnehmen **an** → die Teilnahme **an**.*
Note the exceptions: *Interesse **an**, Freude **an/über**, Hoffnung **auf**, Kritik **an***.

**4. Prepositional adverbs as placeholders**: *Ich bin **daran** gewöhnt, früh aufzustehen. Sie warnte **davor**, zu schnell zu entscheiden.*

Learn government together with the word: always note *jdn./jdm./etw. + Präp. + Kasus*.`,
    tr: `C1'de kesinlik, bir sözcüğün hangi durumu ya da edatı **yönettiğini** (*Rektion*) bilmeye bağlıdır.

**1. İki nesneli fiiller**
- Akuzatif kişi + genitif şey (resmî/hukuki): *jemanden eines Verbrechens verdächtigen* – birinden bir suç şüphelenmek
- Datif kişi + akuzatif şey: *jemandem etwas vorwerfen / zutrauen / ersparen*
- Akuzatif kişi + edat: *jemanden zu etwas bewegen* (birini bir şeye ikna etmek), *von etwas abhalten*, *an etwas hindern*, *vor etwas warnen*.

**2. Sabit durum/edat alan sıfatlar**
- Datif: *behilflich, dankbar, gewachsen, überlegen* – *Sie ist der Aufgabe gewachsen.* (Göreve yeterli.)
- Genitif: *sich einer Sache bewusst sein* – *Er war sich des Risikos bewusst.*
- Edat: *abhängig von, stolz auf, gewöhnt an, zuständig für, besorgt um*.

**3. Adlar fiilin/sıfatın yönetimini korur**: *die Furcht vor, der Verzicht auf, die Teilnahme an*. İstisnalara dikkat: *Interesse an* (fiil: *sich interessieren für*), *Kritik an, Hoffnung auf*.

**4. Yer tutucu olarak edat zarfları**: *Ich bin daran gewöhnt, früh aufzustehen.*

Yönetimi sözcükle birlikte öğrenin.`,
    bs: `Na C1 preciznost zavisi od poznavanja padeža ili prijedloga koji riječ **traži** (*Rektion*).

**1. Glagoli s dva objekta**
- Osoba u akuzativu + stvar u genitivu (formalno/pravno): *jemanden eines Verbrechens verdächtigen* – sumnjičiti nekoga za zločin
- Osoba u dativu + stvar u akuzativu: *jemandem etwas vorwerfen / zutrauen / ersparen*
- Osoba u akuzativu + prijedlog: *jemanden zu etwas bewegen* (navesti nekoga na nešto), *von etwas abhalten*, *an etwas hindern*, *vor etwas warnen*.

**2. Pridjevi s fiksnim padežom/prijedlogom**
- Dativ: *behilflich, dankbar, gewachsen, überlegen* – *Sie ist der Aufgabe gewachsen.* (Dorasla je zadatku.)
- Genitiv: *sich einer Sache bewusst sein* – *Er war sich des Risikos bewusst.*
- Prijedlog: *abhängig von, stolz auf, gewöhnt an, zuständig für, besorgt um*.

**3. Imenice zadržavaju rekciju glagola/pridjeva**: *die Furcht vor, der Verzicht auf, die Teilnahme an*. Pazite na izuzetke: *Interesse an* (glagol: *sich interessieren für*), *Kritik an, Hoffnung auf*.

**4. Prijedložni prilozi kao zamjenice**: *Ich bin daran gewöhnt, früh aufzustehen.*

Učite rekciju zajedno s riječju.`,
  },
  rules: [
    ['jdn. zu etw. bewegen / von etw. abhalten / vor etw. warnen // kişi akuzatif + edat // osoba u akuzativu + prijedlog',
     'The person is in the accusative; the thing follows a fixed preposition. // Kişi akuzatif; şey sabit edatla. // Osoba u akuzativu; stvar s fiksnim prijedlogom.',
     [['Nichts konnte ihn davon abhalten, das Rauchen aufzugeben.', 'Nothing could stop him from giving up smoking. // Hiçbir şey onu sigarayı bırakmaktan alıkoyamadı. // Ništa ga nije moglo spriječiti da ostavi cigarete.']]],
    ['Nouns: das Interesse an, die Kritik an, die Hoffnung auf // istisnalar // izuzeci',
     'Most nouns keep the verb preposition – learn the exceptions. // Çoğu ad fiilin edatını korur – istisnaları öğrenin. // Većina imenica zadržava prijedlog glagola – naučite izuzetke.',
     [['Das Interesse an Achtsamkeitskursen ist stark gestiegen.', 'Interest in mindfulness courses has risen sharply. // Farkındalık kurslarına ilgi çok arttı. // Interes za kurseve svjesnosti snažno je porastao.']]],
  ],
  mist: [
    ['das Interesse für Politik', 'das Interesse an Politik', 'Noun: Interesse an + dative. // Ad: Interesse an. // Imenica: Interesse an.'],
    ['Er ist dem Risiko bewusst.', 'Er ist sich des Risikos bewusst.', 'sich + genitive. // sich + genitif. // sich + genitiv.'],
  ],
  x: [
    Z('multiple_blanks', 'Die Ärztin warnte ihn ___ den Folgen. Seine Frau konnte ihn schließlich ___ einer Therapie bewegen.', [['vor', ['vor', 'über', 'von']], ['zu', ['zu', 'an', 'für']]]),
    C('case_selection', 'Die neue Mitarbeiterin ist ___ gewachsen.', ['der Aufgabe', 'die Aufgabe', 'an der Aufgabe'], 0),
    M('word_matching', [['die Abhängigkeit', 'von'], ['das Interesse', 'an'], ['die Hoffnung', 'auf'], ['die Furcht', 'vor']]),
    I('grammar_correction', 'Korrigieren Sie: Sie war dem Risiko völlig bewusst.', ['Sie war sich des Risikos völlig bewusst.']),
  ],
  rel: ['de-g-verbs-with-prepositions', 'de-g-genitive-objects-archaic', 'de-g-attribute-transformation'],
},
];
