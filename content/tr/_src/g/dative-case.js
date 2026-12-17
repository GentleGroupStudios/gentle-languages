const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-dative-case', cat: 'cases',
  t: 'The dative -(y)A: where to? to whom? // Der Dativ -(y)A: wohin? wem? // Dativ -(y)A: kamo? kome?', tr: 'Yönelme hâli -(y)A',
  e: {
    en: `## -e / -a (after a vowel -ye / -ya)

| | after a consonant | after a vowel |
|---|---|---|
| e i ö ü | ev**e**, iş**e** | anne**ye**, üniversite**ye** |
| a ı o u | okul**a**, park**a** | Ankara**ya**, oda**ya** |

### Direction: Nereye? (where to?)
*Eve gidiyorum.* (I'm going home.) *İstanbul'a geliyoruz.* (We're coming to Istanbul.)

### Recipient: Kime? (to whom?)
*Anneme mesaj gönderiyorum.* (I'm sending my mother a message.) *Ali'ye kitap veriyorum.*

### Pronouns (irregular!)
**bana, sana**, ona, bize, size, onlara.

### Softening and n
*sokak → sokağa, kitap → kitaba*; after a 3rd-person possessive add n: *ev-i-**ne***, *merkez-i-**ne***.

### Verbs with the dative
Some verbs that take a direct object in English/German/Bosnian take the dative in Turkish: **bakmak** (to look at: *bana bak*), **yardım etmek** (to help: *anneme yardım ediyorum*), **binmek** (to get on: *otobüse biniyorum*), **başlamak** (to start: *derse başlıyoruz*).`,
    de: `## -e / -a (nach Vokal -ye / -ya)

| | nach Konsonant | nach Vokal |
|---|---|---|
| e i ö ü | ev**e**, iş**e** | anne**ye** |
| a ı o u | okul**a**, park**a** | Ankara**ya** |

### Richtung: Nereye? (wohin?)
*Eve gidiyorum.* (Ich gehe nach Hause.) *İstanbul'a geliyoruz.*

### Empfänger: Kime? (wem?)
*Anneme mesaj gönderiyorum.* (Ich schicke meiner Mutter eine Nachricht.)

### Pronomen (unregelmäßig!)
**bana, sana**, ona, bize, size, onlara.

### Erweichung und n
*sokağa, kitaba*; nach Possessiv 3. Person n: *evine*.

### Verben mit Dativ
**bakmak** (anschauen: *bana bak*), **yardım etmek** (helfen – wie im Deutschen mit Dativ!), **binmek** (einsteigen: *otobüse binmek*), **başlamak** (anfangen mit).`,
    bs: `## -e / -a (iza vokala -ye / -ya)

| | iza suglasnika | iza vokala |
|---|---|---|
| e i ö ü | ev**e**, iş**e** | anne**ye** |
| a ı o u | okul**a**, park**a** | Ankara**ya** |

### Smjer: Nereye? (kamo?)
*Eve gidiyorum.* (Idem kući.) *İstanbul'a geliyoruz.* U bosanskom se ovdje koristi akuzativ s „u/na“ (u školu, na pijacu) – u turskom dativ.

### Primalac: Kime? (kome?)
*Anneme mesaj gönderiyorum.* (Šaljem mami poruku.) – kao bosanski dativ.

### Zamjenice (nepravilno!)
**bana, sana**, ona, bize, size, onlara.

### Omekšavanje i n
*sokağa, kitaba*; iza posvojnog 3. lica n: *evine*.

### Glagoli s dativom
**bakmak** (gledati: *bana bak* = pogledaj me), **yardım etmek** (pomoći – kao u bosanskom!), **binmek** (ući u vozilo: *otobüse binmek*), **başlamak** (početi).`,
  },
  rules: [
    ['Direction // Richtung // Smjer', 'Nereye? → -(y)A. // Nereye? → -(y)A. // Nereye? → -(y)A.', [
      ['Okula gidiyorum.', 'I\'m going to school. // Ich gehe zur Schule. // Idem u školu.'],
    ]],
    ['Recipient // Empfänger // Primalac', 'Kime? → -(y)A. // Kime? → -(y)A. // Kime? → -(y)A.', [
      ['Sana bir şey veriyorum.', 'I\'m giving you something. // Ich gebe dir etwas. // Dajem ti nešto.'],
    ]],
  ],
  mist: [
    ['Okulda gidiyorum.', 'Okula gidiyorum.', 'Movement towards → dative, not locative. // Bewegung → Dativ. // Kretanje → dativ.'],
    ['bene, sene', 'bana, sana', 'Irregular pronoun forms. // Unregelmäßig. // Nepravilno.'],
    ['Ankara\'a', 'Ankara\'ya', 'After a vowel: -ya. // Nach Vokal: -ya. // Iza vokala: -ya.'],
  ],
  x: [
    Z('affix_exercise', 'Kardeşim Türkiye\'___ gidiyor. Ben ona telefon___ bakıyorum.', ['ye :: ye,e,ya', 'a :: a,u,da']),
    C('case_selection', 'Bu hediyeyi ___ veriyorum. (sen) // dir // tebi', ['sana', 'seni', 'sende'], 0),
    I('translate_sentence', 'Translate: We are going to the park. // Übersetze: Wir gehen in den Park. // Prevedi: Idemo u park.', 'Parka gidiyoruz.|Biz parka gidiyoruz.'),
  ],
  rel: 'locative-case ablative-case consonant-softening buffer-consonants',
};
