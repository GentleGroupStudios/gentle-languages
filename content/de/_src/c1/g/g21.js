const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-modal-passive-sein-zu', cat: 'passive',
  title: 'Modal passive with sein + zu: Der Antrag ist schriftlich einzureichen. // sein + zu ile kiplik edilgen // Modalni pasiv sa sein + zu',
  exp: {
    en: `**sein + zu + infinitive** combines passive meaning with a modal meaning. It is typical of legal texts, regulations, instructions and academic writing.

**1. Obligation (= muss … werden)**
*Der Antrag **ist** schriftlich **einzureichen**.* = *Der Antrag muss schriftlich eingereicht werden.*
*Die Fristen **sind einzuhalten**.* = *müssen eingehalten werden.*
*Rauchen **ist** in allen Räumen **zu unterlassen**.*

**2. Possibility (= kann … werden)** – often with *kaum, nicht, leicht, nur schwer*
*Das Problem **ist** kaum **zu lösen**.* = *kann kaum gelöst werden.*
*Die Folgen **sind** noch nicht **abzusehen**.* = *können noch nicht abgesehen werden.*
Context decides whether *must* or *can* is meant; negation and adverbs like *kaum, leicht* usually indicate possibility.

**3. Form**
- *zu* + infinitive; with separable verbs *zu* goes in the middle: *ein**zu**reichen, ab**zu**sehen, ein**zu**halten*.
- Tense via *sein*: *Der Antrag **war** bis Montag einzureichen.*
- With modal verbs it is avoided; use *müssen + Passiv* instead.

**4. Attributive form** (zu + participle I, see attribute transformation): *die **einzureichenden** Unterlagen* (= the documents that must be submitted), *ein **nicht zu unterschätzendes** Risiko*.

**5. Related: haben + zu (active obligation)**: *Sie **haben** die Unterlagen bis Freitag **einzureichen**.* – sounds very authoritative.`,
    tr: `**sein + zu + mastar**, edilgen anlamla kiplik anlamını birleştirir. Hukuk metinleri, yönetmelikler, talimatlar ve akademik yazıların tipik yapısıdır.

**1. Zorunluluk (= muss … werden)**
*Der Antrag ist schriftlich einzureichen.* – Dilekçe yazılı olarak verilmelidir.
*Die Fristen sind einzuhalten.* – Sürelere uyulmalıdır.

**2. Olasılık (= kann … werden)** – genellikle *kaum, nicht, leicht* ile
*Das Problem ist kaum zu lösen.* – Sorun neredeyse çözülemez.
*Die Folgen sind noch nicht abzusehen.* – Sonuçlar henüz öngörülemez.
Anlamı bağlam belirler; olumsuzluk ve *kaum, leicht* genellikle olasılık bildirir.

**3. Biçim**: Ayrılabilen fiillerde *zu* ortaya girer: *einzureichen, abzusehen*. Zaman *sein* ile: *war … einzureichen*.

**4. Niteleyici biçim**: *die einzureichenden Unterlagen* – verilmesi gereken belgeler; *ein nicht zu unterschätzendes Risiko* – küçümsenmemesi gereken bir risk.

**5. haben + zu (etken zorunluluk)**: *Sie haben die Unterlagen bis Freitag einzureichen.* – çok otoriter duyulur.`,
    bs: `**sein + zu + infinitiv** spaja pasivno značenje s modalnim. Tipičan je za pravne tekstove, propise, uputstva i akademsko pisanje.

**1. Obaveza (= muss … werden)**
*Der Antrag ist schriftlich einzureichen.* – Zahtjev se mora podnijeti pismeno.
*Die Fristen sind einzuhalten.* – Rokovi se moraju poštovati.

**2. Mogućnost (= kann … werden)** – često s *kaum, nicht, leicht*
*Das Problem ist kaum zu lösen.* – Problem se teško može riješiti.
*Die Folgen sind noch nicht abzusehen.* – Posljedice se još ne mogu sagledati.
Značenje određuje kontekst; negacija i *kaum, leicht* obično označavaju mogućnost.

**3. Oblik**: kod odvojivih glagola *zu* ide u sredinu: *einzureichen, abzusehen*. Vrijeme preko *sein*: *war … einzureichen*.

**4. Atributivni oblik**: *die einzureichenden Unterlagen* – dokumenti koje treba podnijeti; *ein nicht zu unterschätzendes Risiko* – rizik koji se ne smije potcijeniti.

**5. haben + zu (aktivna obaveza)**: *Sie haben die Unterlagen bis Freitag einzureichen.* – zvuči vrlo autoritativno.`,
  },
  rules: [
    ['sein + zu = muss/kann … werden // = muss/kann … werden // = mora/može se',
     'Rules and laws → obligation; kaum/nicht/leicht → possibility. // Kurallar → zorunluluk; kaum/leicht → olasılık. // Propisi → obaveza; kaum/leicht → mogućnost.',
     [['Fundsachen sind beim Fundbüro abzugeben.', 'Lost property must be handed in at the lost property office. // Bulunan eşyalar kayıp eşya bürosuna teslim edilmelidir. // Pronađene stvari moraju se predati uredu za izgubljene stvari.']]],
    ['Separable verbs: zu in the middle // Ayrılabilen fiillerde zu ortada // Odvojivi glagoli: zu u sredini',
     'einreichen → einzureichen; anmelden → anzumelden. // örnekler // primjeri',
     [['Der Umzug ist innerhalb von zwei Wochen anzumelden.', 'The move must be registered within two weeks. // Taşınma iki hafta içinde bildirilmelidir. // Selidba se mora prijaviti u roku od dvije sedmice.']]],
  ],
  mist: [
    ['Der Antrag ist schriftlich zu einreichen.', 'Der Antrag ist schriftlich einzureichen.', 'zu goes between prefix and stem. // zu önek ile kök arasına girer. // zu ide između prefiksa i osnove.'],
    ['Die Regeln sind zu eingehalten.', 'Die Regeln sind einzuhalten.', 'Infinitive, not participle. // Mastar, ortaç değil. // Infinitiv, ne particip.'],
  ],
  x: [
    I('sentence_transformation', 'Mit „sein + zu“: Die Gebühr muss im Voraus bezahlt werden.', ['Die Gebühr ist im Voraus zu bezahlen.', 'Die Gebühr ist im Voraus zu zahlen.']),
    I('sentence_transformation', 'Mit „sein + zu“: Der Schaden kann kaum ersetzt werden.', ['Der Schaden ist kaum zu ersetzen.']),
    Z('fill_blank', 'Die Wohnung ist beim Auszug besenrein ___ (übergeben).', [['zu übergeben', ['zu übergeben', 'übergeben', 'zu übergegeben']]]),
    K('word_categorization', [['= muss … werden', ['Der Ausweis ist mitzubringen.', 'Die Frist ist einzuhalten.']], ['= kann … werden', ['Das ist kaum zu glauben.', 'Die Folgen sind nicht abzusehen.']]]),
  ],
  rel: ['de-g-passive-alternatives', 'de-g-sich-lassen-reflexive', 'de-g-attribute-transformation'],
},
];
