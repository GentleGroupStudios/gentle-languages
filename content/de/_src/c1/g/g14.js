const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-ellipsis-headlines', cat: 'syntax',
  title: 'Ellipsis in headlines and spoken language // Başlıklarda ve konuşma dilinde eksiltili anlatım // Elipsa u naslovima i govornom jeziku',
  exp: {
    en: `An **ellipsis** (*Ellipse*) leaves out parts of a sentence that the reader or listener can reconstruct. German uses ellipsis systematically in two very different places.

**1. Headlines (Schlagzeilen)**
Headlines drop articles, finite verbs (especially *sein/haben* and auxiliaries) and sometimes the subject:
- *Kanzlerin in Paris* = *Die Kanzlerin **ist** in Paris.*
- *Einigung im Tarifstreit* = *Im Tarifstreit **ist** eine Einigung **erzielt worden**.*
- *Bahn erhöht Preise* = *Die Bahn erhöht die Preise.* (articles gone)
- *Weniger Unfälle auf Autobahnen* – nominal style instead of a verb.
- The colon and dash replace verbs: *Bürgermeister: „Wir haben Fehler gemacht“* (= said); *Hitzewelle – Kliniken am Limit*.
- Participles stand for passive forms: *Täter gefasst* = *Der Täter **ist gefasst worden**.*

**2. Spoken language**
- Answers repeat only the new information: *Kommst du mit? – Klar, gern.* / *Wann? – Morgen.*
- Subject or verb dropped in informal speech: *(Ich) Weiß nicht. (Hast du) Lust auf Kino?* *(Das) Kann sein.*
- Coordinated clauses share elements: *Sie fährt nach Wien, er (fährt) nach Graz.*

**3. Reading strategy**: To understand a headline, ask: Who? Did what? Add the missing article, auxiliary and tense (usually Perfekt/Präsens).

**4. Register**: Headline ellipsis belongs to headlines, notes and slides – not to the body of a formal text. Spoken ellipsis is normal in conversation but sounds curt in formal emails.`,
    tr: `**Eksiltili anlatım** (*Ellipse*), okurun ya da dinleyicinin tamamlayabileceği cümle öğelerini atar. Almanca bunu iki farklı alanda sistemli kullanır.

**1. Başlıklar**
Başlıklarda tanımlıklar, çekimli fiiller (özellikle *sein/haben* ve yardımcı fiiller) ve bazen özne düşer:
- *Kanzlerin in Paris* = *Die Kanzlerin ist in Paris.* – Şansölye Paris'te.
- *Einigung im Tarifstreit* = *Im Tarifstreit ist eine Einigung erzielt worden.*
- *Täter gefasst* = *Der Täter ist gefasst worden.* – Fail yakalandı.
- İki nokta ve tire fiilin yerini alır: *Bürgermeister: „Wir haben Fehler gemacht“*.

Türkçe gazete başlıkları da benzer biçimde kısaltılır (*Bakan Paris'te*), bu yüzden mantık tanıdıktır.

**2. Konuşma dili**
- Yanıtlar yalnızca yeni bilgiyi tekrarlar: *Kommst du mit? – Klar, gern.*
- Gündelik konuşmada özne ya da fiil düşer: *(Ich) Weiß nicht. (Das) Kann sein.*

**3. Okuma stratejisi**: Kim? Ne yaptı? Eksik tanımlık, yardımcı fiil ve zamanı ekleyin.

**4. Üslup**: Başlık eksiltisi başlıklara, notlara ve slaytlara aittir; resmî metnin gövdesinde kullanılmaz.`,
    bs: `**Elipsa** (*Ellipse*) izostavlja dijelove rečenice koje čitalac ili slušalac može rekonstruisati. Njemački je sistematski koristi na dva vrlo različita mjesta.

**1. Naslovi**
U naslovima otpadaju članovi, lični glagolski oblici (posebno *sein/haben* i pomoćni glagoli), a ponekad i subjekat:
- *Kanzlerin in Paris* = *Die Kanzlerin ist in Paris.* – Kancelarka u Parizu.
- *Einigung im Tarifstreit* = *Im Tarifstreit ist eine Einigung erzielt worden.*
- *Täter gefasst* = *Der Täter ist gefasst worden.* – Počinilac uhvaćen.
- Dvotačka i crtica zamjenjuju glagol: *Bürgermeister: „Wir haben Fehler gemacht“*.

I bosanski novinski naslovi rade isto (*Počinilac uhvaćen*), pa vam je logika poznata.

**2. Govorni jezik**
- Odgovori ponavljaju samo novu informaciju: *Kommst du mit? – Klar, gern.*
- U neformalnom govoru otpada subjekat ili glagol: *(Ich) Weiß nicht. (Das) Kann sein.*

**3. Strategija čitanja**: Ko? Šta je uradio? Dodajte član, pomoćni glagol i vrijeme koji nedostaju.

**4. Registar**: Elipsa iz naslova pripada naslovima, bilješkama i slajdovima – ne tijelu formalnog teksta.`,
  },
  rules: [
    ['Headlines: no articles, no auxiliaries // Başlıklar: tanımlık ve yardımcı fiil yok // Naslovi: bez članova i pomoćnih glagola',
     'A participle alone usually means passive Perfekt. // Tek başına ortaç genellikle edilgen Perfekt demektir. // Sam particip obično znači pasivni perfekt.',
     [['Brücke gesperrt', 'Die Brücke ist gesperrt worden. – Bridge closed. // Köprü kapatıldı. // Most zatvoren.']]],
    ['Spoken answers keep only the new information // Konuşmada yanıt yalnızca yeni bilgiyi korur // Govorni odgovori zadržavaju samo novu informaciju',
     'Everything known from the question is left out. // Sorudan bilinen her şey atılır. // Sve poznato iz pitanja se izostavlja.',
     [['Wer hat angerufen? – Deine Chefin.', 'Who called? – Your boss. // Kim aradı? – Patronun. // Ko je zvao? – Tvoja šefica.']]],
  ],
  mist: [
    ['(in a formal report) Projekt gestartet, Kosten gestiegen.', 'Das Projekt wurde gestartet; die Kosten sind gestiegen.', 'Telegram style does not belong in running formal text. // Telgraf üslubu resmî metne uymaz. // Telegrafski stil ne pripada formalnom tekstu.'],
  ],
  x: [
    I('sentence_transformation', 'Vollständiger Satz: Täter gefasst', ['Der Täter ist gefasst worden.', 'Der Täter wurde gefasst.']),
    I('sentence_transformation', 'Vollständiger Satz: Bahn erhöht Preise', ['Die Bahn erhöht die Preise.', 'Die Bahn erhöht ihre Preise.']),
    I('sentence_transformation', 'Schlagzeile: Die Stadt hat das Freibad wegen Personalmangels geschlossen.', ['Freibad wegen Personalmangels geschlossen', 'Stadt schließt Freibad wegen Personalmangels']),
    M('word_matching', [['Kommst du mit?', 'Klar, gern.'], ['Wann denn?', 'Gleich nach der Arbeit.'], ['Wer zahlt?', 'Ich.'], ['Schon gegessen?', 'Noch nicht.']]),
  ],
  rel: ['de-g-nominal-style', 'de-g-stylistic-registers', 'de-g-passive-advanced'],
},
];
