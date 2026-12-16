const { C, Z, I } = require('../h');
module.exports = {
  id: 'bs-g-imperative', cat: 'verbs',
  t: 'The imperative // Der Imperativ // Emir kipi',
  e: [
    'The imperative is formed from the **present stem** (take the *oni* form and drop the ending):\n\n| type | present (ja / oni) | ti | mi (let’s) | vi (pl./formal) |\n|---|---|---|---|---|\n| -a- verbs | čekam / čekaju | **čekaj!** | čekajmo! | **čekajte!** |\n| stems in -j | pijem / piju | **pij!** | pijmo! | **pijte!** |\n| other -e-/-i- verbs | idem / idu | **idi!** | idimo! | **idite!** |\n| | skrenem / skrenu | **skreni!** | skrenimo! | **skrenite!** |\n| | pišem / pišu | **piši!** | pišimo! | **pišite!** |\n| | radim / rade | **radi!** | radimo! | **radite!** |\n\n**Reflexive**: *se* follows the verb: *Odmori se! Odmorite se!*\n\n**Irregular**: *biti → budi! budite!*, *jesti → jedi! jedite!*, *doći → dođi! dođite!*, *reći → reci! recite!*\n\n**Negative**: *ne + imperative* (*Ne idi! Ne pušite!*) or, more softly and very commonly, **nemoj / nemojte + infinitive**: *Nemoj kasniti! Nemojte brinuti!*\n\nThe *-te* form is used for several people **and** for one person you address with *Vi*. To be polite add *molim Vas* or use a question: *Možete li …?*',
    'Der Imperativ wird vom **Präsensstamm** gebildet (oni-Form ohne Endung):\n\n| Typ | Präsens (ja / oni) | ti | mi | vi (Plural/Sie) |\n|---|---|---|---|---|\n| a-Verben | čekam / čekaju | **čekaj!** | čekajmo! | **čekajte!** |\n| Stamm auf -j | pijem / piju | **pij!** | pijmo! | **pijte!** |\n| andere | idem / idu | **idi!** | idimo! | **idite!** |\n| | skrenem / skrenu | **skreni!** | skrenimo! | **skrenite!** |\n| | pišem / pišu | **piši!** | pišimo! | **pišite!** |\n| | radim / rade | **radi!** | radimo! | **radite!** |\n\nReflexiv: *Odmori se! Odmorite se!*\n\nUnregelmäßig: *budi! jedi! dođi! reci!*\n\nVerneinung: *ne idi!* oder höflicher und sehr häufig **nemoj / nemojte + Infinitiv**: *Nemoj kasniti!*\n\nDie *-te*-Form gilt für mehrere Personen **und** für „Sie“ – wie deutsch „Gehen Sie!“ / „Geht!“ zusammen.',
    'Emir kipi **şimdiki zaman kökünden** yapılır (oni biçiminin ekini atın):\n\n| tür | şimdiki zaman (ja / oni) | ti | mi (-elim) | vi (siz) |\n|---|---|---|---|---|\n| -a- fiilleri | čekam / čekaju | **čekaj!** | čekajmo! | **čekajte!** |\n| -j kökler | pijem / piju | **pij!** | pijmo! | **pijte!** |\n| diğerleri | idem / idu | **idi!** | idimo! | **idite!** |\n| | skrenem / skrenu | **skreni!** | skrenimo! | **skrenite!** |\n| | pišem / pišu | **piši!** | pišimo! | **pišite!** |\n| | radim / rade | **radi!** | radimo! | **radite!** |\n\nDönüşlü: *Odmori se! Odmorite se!*\n\nDüzensiz: *budi! jedi! dođi! reci!*\n\nOlumsuz: *ne idi!* ya da daha yumuşak ve çok yaygın **nemoj / nemojte + mastar**: *Nemoj kasniti!* (Geç kalma!)\n\n*-te* biçimi hem çoğul hem resmî *Vi* içindir – Türkçedeki *gidin / gidiniz* gibi.',
  ],
  rules: [
    ['ti-form // ti-Form // ti biçimi', 'čekaj! idi! piši! pij! // čekaj! idi! // čekaj! idi!', [['Čekaj me ispred kina!', 'Wait for me in front of the cinema! // Warte vor dem Kino auf mich! // Beni sinemanın önünde bekle!']]],
    ['vi-form // vi-Form // vi biçimi', 'čekajte! idite! pišite! // čekajte! // čekajte!', [['Izvolite, sjednite!', 'Please, sit down! // Bitte, setzen Sie sich! // Buyurun, oturun!']]],
    ['Negative // Verneinung // Olumsuz', 'nemoj + infinitive. // nemoj + Infinitiv. // nemoj + mastar.', [['Nemoj zaboraviti ključeve!', 'Don’t forget the keys! // Vergiss die Schlüssel nicht! // Anahtarları unutma!']]],
  ],
  mist: [
    ['Idaj!', 'Idi!', 'Ići is irregular: idi! // ići: idi! // ići: idi!'],
    ['Pijete! (as an order)', 'Pijte!', 'Imperative pijte vs present pijete. // Imperativ pijte, Präsens pijete. // Emir pijte, şimdiki zaman pijete.'],
    ['Ne zaboravljaj!', 'Nemoj zaboraviti!', 'Nemoj + infinitive is the natural negative. // nemoj + Infinitiv ist natürlicher. // nemoj + mastar daha doğaldır.'],
  ],
  x: [
    Z('fill_blank', '(ti, pisati) ___ mi poruku! (vi, doći) ___ sutra!', ['Piši', 'Dođite'], 'Write me a message! Come tomorrow! // Schreib mir eine Nachricht! Kommen Sie morgen! // Bana mesaj yaz! Yarın gelin!'),
    C('correct_sentence_selection', '“Don’t be late!” (ti) // „Komm nicht zu spät!“ // “Geç kalma!”', ['Nemoj kasniti!', 'Nemoj kasniš!', 'Ne kasniti!'], 0),
    I('sentence_transformation', 'Make it formal: “Čekaj ovdje!” // Mach es höflich: „Čekaj ovdje!“ // Resmî yapın: “Čekaj ovdje!”', 'Čekajte ovdje!|Čekajte ovdje'),
  ],
  rel: ['bs-g-present-tense', 'bs-g-ti-vi', 'bs-g-modal-verbs'],
};
