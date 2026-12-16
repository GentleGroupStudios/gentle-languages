const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-locative-case', cat: 'cases',
  t: 'The locative -DA: where? // Der Lokativ -DA: wo? // Lokativ -DA: gdje?', tr: 'Bulunma hâli -DA',
  e: {
    en: `## -de / -da / -te / -ta = in, at, on

| | after voiced sound | after f s t k ç ş h p |
|---|---|---|
| e i ö ü | ev**de**, bahçe**de** | iş**te**, ofis**te** |
| a ı o u | okul**da**, masa**da** | park**ta**, mutfak**ta** |

One ending covers English *in, at, on* and German *in, an, auf, bei*: *evde* (at home), *masada* (on the table), *İstanbul'da* (in Istanbul).

### Names
Apostrophe before the ending: *Ankara'da, Paris'te, Saraybosna'da.*

### With personal endings
*Evde**yim**.* (I'm at home.) *Okulda**sın**.* (You're at school.) *İşte**yiz**.* (We're at work.) Negative: *Evde değilim.*

### Questions
*Nerede?* (Where?) – *Neredesin?* (Where are you?) *Ali evde mi?* (Is Ali at home?)

### Pronouns and possessives
Pronouns add n: *bende, sende, onda* (with me…). After a 3rd person possessive also n: *okulun bahçesi**nde*** (in the school garden), *alışveriş merkezi**nde***.

### Place + var / yok
*Sokakta bir eczane var.* (There's a pharmacy in the street.) The place comes first.`,
    de: `## -de / -da / -te / -ta = in, an, auf, bei

| | nach stimmhaftem Laut | nach f s t k ç ş h p |
|---|---|---|
| e i ö ü | ev**de**, bahçe**de** | iş**te**, ofis**te** |
| a ı o u | okul**da**, masa**da** | park**ta**, mutfak**ta** |

Eine Endung für *in, an, auf, bei*: *evde* (zu Hause), *masada* (auf dem Tisch), *İstanbul'da*.

### Namen
Apostroph: *Ankara'da, Paris'te.*

### Mit Personalendungen
*Evdeyim.* (Ich bin zu Hause.) *Okuldasın.* *İşteyiz.* Verneint: *Evde değilim.*

### Fragen
*Nerede? Neredesin? Ali evde mi?*

### Pronomen und Possessiv
*bende, sende, onda*; nach Possessiv 3. Person n: *bahçesi**nde**, merkezi**nde***.

### Ort + var / yok
*Sokakta bir eczane var.* Der Ort steht vorn.`,
    bs: `## -de / -da / -te / -ta = u, na, kod

| | iza zvučnog glasa | iza f s t k ç ş h p |
|---|---|---|
| e i ö ü | ev**de**, bahçe**de** | iş**te**, ofis**te** |
| a ı o u | okul**da**, masa**da** | park**ta**, mutfak**ta** |

Jedan nastavak za *u, na, kod*: *evde* (kod kuće), *masada* (na stolu), *İstanbul'da* (u Istanbulu). Odgovara bosanskom lokativu na pitanje *gdje?*

### Imena
Apostrof: *Ankara'da, Paris'te, Saraybosna'da.*

### S ličnim nastavcima
*Evdeyim.* (Kod kuće sam.) *Okuldasın.* *İşteyiz.* Odrično: *Evde değilim.*

### Pitanja
*Nerede? Neredesin? Ali evde mi?*

### Zamjenice i posvojni oblici
*bende, sende, onda*; iza posvojnog 3. lica n: *bahçesi**nde**, merkezi**nde***.

### Mjesto + var / yok
*Sokakta bir eczane var.* (U ulici ima apoteka.) Mjesto stoji naprijed.`,
  },
  rules: [
    ['Form // Form // Oblik', 'Two-way harmony + d/t. // Zweifache Harmonie + d/t. // Dvostruka harmonija + d/t.', [
      ['evde, okulda, işte, parkta', 'at home, at school, at work, in the park // zu Hause, in der Schule, bei der Arbeit, im Park // kod kuće, u školi, na poslu, u parku'],
    ]],
    ['With personal endings // Mit Personalendungen // S ličnim nastavcima', 'Place-DA + -(y)Im, -sIn … // Ort-DA + -(y)Im … // Mjesto-DA + -(y)Im …', [
      ['Neredesiniz? – Oteldeyiz.', 'Where are you? – We are at the hotel. // Wo sind Sie? – Wir sind im Hotel. // Gdje ste? – U hotelu smo.'],
    ]],
  ],
  mist: [
    ['Ben ev.', 'Ben evdeyim.', 'Location needs -DA. // Ort braucht -DA. // Mjesto treba -DA.'],
    ['parkda', 'parkta', 'After k: -ta. // Nach k: -ta. // Iza k: -ta.'],
    ['İstanbulda (in formal writing)', 'İstanbul\'da', 'Apostrophe with names. // Apostroph bei Namen. // Apostrof uz imena.'],
    ['Eczane var sokakta.', 'Sokakta eczane var.', 'Place first, var last. // Ort zuerst, var zuletzt. // Mjesto prvo, var na kraju.'],
  ],
  x: [
    Z('affix_exercise', 'otel___ · sınıf___ · araba___ · Berlin\'___', ['de :: de,da,te', 'ta :: da,ta,te', 'da :: de,da,ta', 'de :: de,da,te']),
    C('case_selection', 'Kedi ___ . (bahçe – in the garden) // im Garten // u bašti', ['bahçede', 'bahçeye', 'bahçenin'], 0),
    I('translate_sentence', 'Translate: I am not at home. // Übersetze: Ich bin nicht zu Hause. // Prevedi: Nisam kod kuće.', 'Evde değilim.|Ben evde değilim.'),
  ],
  rel: 'consonant-assimilation var-yok dative-case ablative-case apostrophe-proper-nouns',
};
