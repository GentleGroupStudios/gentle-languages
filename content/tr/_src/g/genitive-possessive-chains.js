const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-genitive-possessive-chains', level: 'A2', cat: 'cases',
  t: 'Genitive–possessive chains: arkadaşımın annesinin evi // Genitiv-Possessiv-Ketten: arkadaşımın annesinin evi // Lanci genitiva i posvojnosti: arkadaşımın annesinin evi', tr: 'Tamlama zincirleri',
  e: {
    en: `## "My friend's mother's house"

You know the basic pattern from A1: **owner-(n)In + thing-(s)I**
*Ali'**nin** araba**sı*** – Ali's car, *ev**in** kapı**sı*** – the door of the house.

### 1. Chains
Each owner can itself be owned. Just repeat the pattern from left to right:

| | |
|---|---|
| arkadaşı**m** | my friend |
| arkadaşım**ın** anne**si** | my friend's mother |
| arkadaşımın anne**sinin** ev**i** | my friend's mother's house |
| arkadaşımın annesinin ev**inin** bahçe**si** | … house's garden |

Note **-sI + nIn = -sInIn**: *annesi**nin***, *apartmanı**nın***.

### 2. Adding a case after the possessive: buffer n
After the 3rd-person possessive **-(s)I**, every case ending needs **n**:

| case | example |
|---|---|
| -DA | evin bahçe**sinde** – in the garden of the house |
| -(y)A | ev sahibinin oğlu**na** – to the landlord's son |
| -(y)I | dairenin anahtar**ını** – the key of the flat (acc.) |
| -DAn | binanın giriş**inden** – from the entrance of the building |

### 3. Genitive or compound?
- **Genitive (specific owner)**: *bu evin kapısı* – the door of this (particular) house.
- **Compound (type, no -In)**: *ev kapısı* – a front door, house door.
*Apartman yöneticisi* (building manager – a job), *apartmanın yöneticisi* (the manager of the building).

### 4. With pronouns
*benim odam, senin evin, onun annesi, bizim mahallemiz, sizin daireniz, onların bahçesi* – the genitive pronoun is often dropped: *odam, evin*.`,
    de: `## „Das Haus der Mutter meines Freundes“

Grundmuster aus A1: **Besitzer-(n)In + Sache-(s)I** – *Ali'nin arabası*, *evin kapısı*.

### 1. Ketten
Man wiederholt das Muster von links nach rechts:
*arkadaşım* → *arkadaşımın annesi* → *arkadaşımın annesinin evi* → *… evinin bahçesi*.
**-sI + nIn = -sInIn**: *annesinin*.

### 2. Fall nach dem Possessiv: Bindelaut n
Nach **-(s)I** braucht jede Fallendung ein **n**: *evin bahçesinde*, *ev sahibinin oğluna*, *dairenin anahtarını*, *binanın girişinden*.

### 3. Genitiv oder Kompositum?
*bu evin kapısı* (die Tür dieses Hauses) – *ev kapısı* (Haustür, allgemein). *apartman yöneticisi* (Hausverwalter als Beruf).

### 4. Mit Pronomen
*benim odam, senin evin, onun annesi, bizim mahallemiz* – das Pronomen fällt oft weg.`,
    bs: `## „Kuća majke mog prijatelja“

Osnovni obrazac iz A1: **vlasnik-(n)In + stvar-(s)I** – *Ali'nin arabası* (Alijin auto), *evin kapısı* (vrata kuće).

### 1. Lanci
Obrazac se ponavlja slijeva nadesno:
*arkadaşım* → *arkadaşımın annesi* (majka mog prijatelja) → *arkadaşımın annesinin evi* (kuća majke mog prijatelja) → *… evinin bahçesi* (bašta…).
Turski red je obrnut od bosanskog: vlasnik ide prvi!

### 2. Padež iza posvojnog nastavka: spojno n
Iza **-(s)I** svaki padež traži **n**: *evin bahçesinde* (u bašti kuće), *ev sahibinin oğluna* (sinu stanodavca), *dairenin anahtarını* (ključ stana, akuz.), *binanın girişinden* (s ulaza zgrade).

### 3. Genitiv ili složenica?
*bu evin kapısı* (vrata ove kuće) – *ev kapısı* (kućna vrata, općenito).

### 4. Sa zamjenicama
*benim odam, senin evin, onun annesi, bizim mahallemiz* – zamjenica često otpada.`,
  },
  rules: [
    ['Building a chain // Eine Kette bilden // Gradnja lanca', 'owner-(n)In + owned-(s)I, repeated: -sInIn. // Besitzer-(n)In + Besitz-(s)I, wiederholt. // vlasnik-(n)In + posjed-(s)I, ponavljano.', [
      ['Komşumuzun kızının düğünü cumartesi.', 'Our neighbour\'s daughter\'s wedding is on Saturday. // Die Hochzeit der Tochter unseres Nachbarn ist am Samstag. // Svadba kćerke našeg komšije je u subotu.'],
      ['Ev sahibinin telefon numarası bende yok.', 'I don\'t have the landlord\'s phone number. // Ich habe die Telefonnummer des Vermieters nicht. // Nemam broj telefona stanodavca.'],
    ]],
    ['Case after -(s)I: n // Fall nach -(s)I: n // Padež iza -(s)I: n', '-(s)I + n + case. // -(s)I + n + Fall. // -(s)I + n + padež.', [
      ['Anahtarı kapının önündeki paspasın altına koydum.', 'I put the key under the doormat in front of the door. // Ich habe den Schlüssel unter die Fußmatte vor der Tür gelegt. // Ključ sam stavio ispod otirača ispred vrata.'],
      ['Arkadaşımın evinde kaldım.', 'I stayed at my friend\'s house. // Ich habe bei meinem Freund übernachtet. // Odsjeo sam kod prijatelja.'],
    ]],
  ],
  mist: [
    ['evin bahçesine de', 'evin bahçesinde', 'Locative after -sI = -sInde. // Lokativ nach -sI = -sInde. // Lokativ iza -sI = -sInde.'],
    ['annesin evi', 'annesinin evi', 'Genitive of annesi = annesinin. // Genitiv von annesi = annesinin. // Genitiv od annesi = annesinin.'],
    ['Ali evi', 'Ali\'nin evi', 'A named owner needs the genitive (+ apostrophe). // Ein benannter Besitzer braucht den Genitiv. // Imenovani vlasnik traži genitiv.'],
  ],
  x: [
    Z('affix_exercise', 'Arkadaşım___ annesi___ evi çok büyük. · Dairenin anahtar___ kaybettim.', ['ın :: ın,in,un', 'nin :: nin,in,nın', 'ını :: ını,ı,ına']),
    M('word_matching', [['ev kapısı', 'front door (in general) // Haustür (allgemein) // kućna vrata (općenito)'], ['bu evin kapısı', 'the door of this house // die Tür dieses Hauses // vrata ove kuće'], ['apartman yöneticisi', 'building manager (job) // Hausverwalter (Beruf) // upravnik zgrade (posao)']]),
    I('translate_sentence', 'Translate: my sister\'s husband\'s car // Übersetze: das Auto des Mannes meiner Schwester // Prevedi: auto muža moje sestre', 'kız kardeşimin kocasının arabası|ablamın kocasının arabası|kardeşimin kocasının arabası|kız kardeşimin eşinin arabası|ablamın eşinin arabası'),
  ],
  rel: 'genitive-case possessive-suffixes noun-compounds buffer-consonants spatial-nouns',
};
