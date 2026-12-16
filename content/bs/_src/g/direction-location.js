const { C, Z, K } = require('../h');
module.exports = {
  id: 'bs-g-direction-location', cat: 'cases',
  t: 'Where, where to, where from // Wo, wohin, woher // Nerede, nereye, nereden',
  e: [
    'Bosnian distinguishes **location** and **movement** with different cases after the same prepositions:\n\n| question | preposition + case | example |\n|---|---|---|\n| **gdje?** where? | u / na + **locative** | u školi, na trgu, u Sarajevu |\n| **kuda?** where to? | u / na + **accusative** | u školu, na trg, u Sarajevo |\n| **odakle?** where from? | iz / sa (s) + **genitive** | iz škole, sa trga, iz Sarajeva |\n\n**Pairs**: places that take *u* use *iz* for “from”; places that take *na* use *sa/s*:\n- u školu → u školi → iz škole\n- na posao → na poslu → sa posla\n\n**People**: to someone’s place = *kod* + genitive for location (*kod nane* – at grandma’s) and *kod* also for direction in everyday speech (*Idem kod nane*); from someone = *od* + genitive (*Dolazim od nane*).\n\n**Home**: *kući* (to home) – *kod kuće* (at home) – *od kuće / iz kuće* (from home).',
    'Bosnisch unterscheidet **Ort** und **Richtung** – wie das Deutsche mit Dativ/Akkusativ nach „in“, „auf“:\n\n| Frage | Präposition + Fall | Beispiel |\n|---|---|---|\n| **gdje?** wo? | u / na + **Lokativ** | u školi, na trgu |\n| **kuda?** wohin? | u / na + **Akkusativ** | u školu, na trg |\n| **odakle?** woher? | iz / sa + **Genitiv** | iz škole, sa trga |\n\nPaare: *u → iz*, *na → sa*: u školu – u školi – iz škole; na posao – na poslu – sa posla.\n\nPersonen: *kod nane* (bei Oma), *Idem kod nane* (zu Oma), *od nane* (von Oma).\n\nZuhause: *kući* (nach Hause) – *kod kuće* (zu Hause) – *od kuće* (von zu Hause).',
    'Boşnakça **yer** ve **yön** için aynı edatlardan sonra farklı hâller kullanır – Türkçedeki *-de / -e / -den* üçlüsü gibi:\n\n| soru | edat + hâl | örnek |\n|---|---|---|\n| **gdje?** nerede? | u / na + **bulunma** | u školi (okulda), na trgu (meydanda) |\n| **kuda?** nereye? | u / na + **belirtme** | u školu (okula), na trg (meydana) |\n| **odakle?** nereden? | iz / sa + **tamlayan** | iz škole (okuldan), sa trga (meydandan) |\n\nÇiftler: *u → iz*, *na → sa*: u školu – u školi – iz škole; na posao – na poslu – sa posla.\n\nKişiler: *kod nane* (ninemde), *Idem kod nane* (nineme gidiyorum), *od nane* (nineden).\n\nEv: *kući* (eve) – *kod kuće* (evde) – *od kuće* (evden).',
  ],
  rules: [
    ['Where? – locative // Wo? – Lokativ // Nerede? – bulunma', 'u gradu, na poslu. // u gradu. // u gradu.', [['Amra je na poslu.', 'Amra is at work. // Amra ist bei der Arbeit. // Amra işte.']]],
    ['Where to? – accusative // Wohin? – Akkusativ // Nereye? – belirtme', 'u grad, na posao. // u grad. // u grad.', [['Amra ide na posao.', 'Amra is going to work. // Amra geht zur Arbeit. // Amra işe gidiyor.']]],
    ['Where from? – genitive // Woher? – Genitiv // Nereden? – tamlayan', 'iz grada, sa posla. // iz grada. // iz grada.', [['Amra dolazi sa posla.', 'Amra is coming from work. // Amra kommt von der Arbeit. // Amra işten geliyor.']]],
  ],
  mist: [
    ['Idem u školi.', 'Idem u školu.', 'Movement → accusative. // Bewegung → Akkusativ. // Hareket → belirtme.'],
    ['Živim u Sarajevo.', 'Živim u Sarajevu.', 'Location → locative. // Ort → Lokativ. // Yer → bulunma.'],
    ['Dolazim iz posla.', 'Dolazim sa posla.', 'na posao ↔ sa posla. // na → sa. // na → sa.'],
  ],
  x: [
    K('word_categorization', [['gdje?', ['u kući', 'na moru']], ['kuda?', ['u kuću', 'na more']], ['odakle?', ['iz kuće', 'sa mora']]]),
    Z('fill_blank', 'Ljeti idemo na ___ (more). Na ___ (more) je lijepo.', ['more', 'moru'], 'In summer we go to the seaside. It’s nice at the seaside. // Im Sommer fahren wir ans Meer. Am Meer ist es schön. // Yazın denize gideriz. Denizde güzel.'),
    C('correct_sentence_selection', '“She is coming from the office.” // „Sie kommt aus dem Büro.“ // “Ofisten geliyor.”', ['Ona dolazi iz ureda.', 'Ona dolazi u uredu.', 'Ona dolazi iz ured.'], 0),
  ],
  rel: ['bs-g-locative', 'bs-g-accusative', 'bs-g-genitive', 'bs-g-prepositions-place'],
};
