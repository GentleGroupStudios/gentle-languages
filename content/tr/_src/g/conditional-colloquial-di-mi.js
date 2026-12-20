const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-conditional-colloquial-di-mi', level: 'B2', cat: 'clauses',
  t: 'Colloquial conditions: -DI mI and urging -sAnA // Umgangssprachlich: -DI mI und -sAnA // Kolokvijalno: -DI mI i -sAnA', tr: '-DI mI şartı, -sAnA',
  e: {
    en: `## -DI mI = "once / whenever …"
Past tense + separate question particle, **without** question intonation, followed by the main clause:
- *Bir kız**dı mı**, kimseyi dinlemez.* – Once he gets angry, he listens to no one.
- *Yağmur yağ**dı mı** yollar göl oluyor.* – Whenever it rains, the roads flood.
- *Sen bir söz ver**din mi**, tutacaksın.* – Once you've given your word, you keep it.

Often with **bir** ("once"). Close to -sA: *Bir başladı mı durmaz ≈ Bir başlarsa durmaz.*
Don't confuse with a real question: *Geldi mi?* (rising intonation, stands alone).

## -sAnA / -sAnIzA = urging imperative
| to | form | example |
|---|---|---|
| sen | -sAnA | Gel**sene**! Bak**sana**! |
| siz | -sAnIzA | Otur**sanıza**! Gir**senize**! |

Tone depends on context: friendly (*Otursanıza, ayakta kalmayın!*), encouraging (*Sen de bir şey söylesene!*) or impatient (*Dinlesene beni!*). With strangers prefer *Oturur musunuz?*`,
    de: `## -DI mI = „sobald / wann immer …“
Vergangenheit + getrenntes mI, ohne Frageintonation: *Bir kızdı mı, kimseyi dinlemez. Yağmur yağdı mı yollar göl oluyor. Sen bir söz verdin mi, tutacaksın.* Oft mit **bir**. Nahe an -sA. Nicht mit der echten Frage *Geldi mi?* verwechseln.

## -sAnA / -sAnIzA = drängender Imperativ
*Gelsene! Baksana! Otursanıza! Girsenize!* – freundlich, ermutigend oder ungeduldig (*Dinlesene beni!*). Bei Fremden besser *Oturur musunuz?*`,
    bs: `## -DI mI = „čim / kad god …“
Prošlo vrijeme + odvojeno mI, bez upitne intonacije: *Bir kızdı mı, kimseyi dinlemez. Yağmur yağdı mı yollar göl oluyor. Sen bir söz verdin mi, tutacaksın.* Često s **bir**. Blisko -sA. Ne miješati s pravim pitanjem *Geldi mi?*

## -sAnA / -sAnIzA = poticajni imperativ
*Gelsene! Baksana! Otursanıza! Girsenize!* – prijateljski, ohrabrujuće ili nestrpljivo (*Dinlesene beni!*). Sa strancima je bolje *Oturur musunuz?*`,
  },
  rules: [
    ['-DI mI (condition)', 'bir kızdı mı …', [
      ['Bu adam bir konuşmaya başladı mı, saatlerce susmaz.', 'Once this man starts talking, he doesn\'t stop for hours. // Fängt er an zu reden, hört er stundenlang nicht auf. // Kad ovaj čovjek jednom počne pričati, satima ne ušuti.'],
    ]],
    ['-sAnA (sen)', 'gelsene · baksana', [
      ['Bir dakika beklesene, ben de geliyorum!', 'Wait a minute, will you, I\'m coming too! // Warte doch mal, ich komme mit! // Sačekaj malo, i ja dolazim!'],
    ]],
    ['-sAnIzA (siz)', 'otursanıza · girsenize', [
      ['Yemekten bir parça daha alsanıza!', 'Do have another piece! // Nehmen Sie doch noch ein Stück! // Uzmite još jedan komad!'],
    ]],
  ],
  mist: [
    ['Bir kızarsa mı kimseyi dinlemez.', 'Bir kızdı mı kimseyi dinlemez.', 'Use the -DI past form before mI. // -DI vor mI. // -DI ispred mI.'],
    ['Bir kızdımı…', 'Bir kızdı mı…', 'mI is written separately. // mI getrennt schreiben. // mI se piše odvojeno.'],
    ['Otursana! (to an elderly stranger)', 'Oturur musunuz? / Buyurun, oturun.', '-sAnA is informal and can sound impatient. // Informell, evtl. ungeduldig. // Neformalno, može zvučati nestrpljivo.'],
  ],
  x: [
    Z('fill_blank', 'Çocuk bir uyu___ ___, sabaha kadar uyanmaz.', ['du :: du,sa,yor', 'mu :: mu,mı,mü']),
    I('sentence_transformation', 'Urging (siz): Oturun! → …', 'Otursanıza!|Otursanıza'),
    K('word_categorization', [['condition // Bedingung // uslov', ['Bir yağdı mı durmaz.', 'Söz verdin mi tutarsın.']], ['urging // Aufforderung // poticaj', ['Gelsene!', 'Baksanıza!']]]),
    C('mc_comprehension', '"Para eline geçti mi harcıyor." means… // bedeutet … // znači…', ['As soon as he gets money, he spends it. // Sobald er Geld hat, gibt er es aus. // Čim dobije novac, potroši ga.', 'Did he get the money? // Hat er Geld bekommen? // Je li dobio novac?', 'He never spends money. // Er gibt nie Geld aus. // Nikad ne troši novac.'], 0),
  ],
  rel: 'conditional-se question-particle-mi imperative imperative-polite colloquial-forms',
};
