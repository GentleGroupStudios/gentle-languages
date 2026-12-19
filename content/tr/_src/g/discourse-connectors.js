const { C, Z, I, K, O } = require('../h');
module.exports = {
  id: 'tr-g-discourse-connectors', level: 'B1', cat: 'conjunctions',
  t: 'Text connectors: ayrıca, üstelik, öte yandan, buna rağmen, öncelikle, sonuç olarak // Textkonnektoren // Tekstualni veznici', tr: 'metin bağlayıcıları',
  e: {
    en: `## Connecting sentences and paragraphs

Good argumentative texts and presentations need connectors. Most of them stand **at the beginning** of a sentence (often followed by a comma in writing).

### Adding
| connector | meaning |
|---|---|
| **ayrıca** | also, in addition |
| **üstelik / dahası** | moreover, what's more (stronger) |
| **bunun yanında / bunun yanı sıra** | besides this |
| **hatta** | even |
*Ev merkezde. **Üstelik** kirası da uygun.* – The flat is central. What's more, the rent is reasonable.

### Contrasting
| connector | meaning |
|---|---|
| **öte yandan / diğer taraftan** | on the other hand |
| **buna rağmen / yine de** | nevertheless, still |
| **buna karşın** | in contrast |
| **ama, fakat, ancak** | but, however (*ancak* is more formal) |
*Büyükşehirde iş fırsatı çok. **Öte yandan** yaşam maliyeti yüksek.*

### Two sides
**bir yandan … öte yandan / diğer yandan** – on the one hand … on the other hand:
*Bir yandan ucuz, öte yandan şehre çok uzak.*

### Ordering and concluding
| connector | meaning |
|---|---|
| **öncelikle / her şeyden önce** | first of all |
| **ilk olarak … ikinci olarak … son olarak** | firstly … secondly … finally |
| **sonuç olarak / kısacası / özetle** | in conclusion / in short / to sum up |
| **bu yüzden / bu nedenle** | therefore |

### Typical essay structure
1. Introduction: *Günümüzde … Bu yazıda … artılarını ve eksilerini ele alacağım.*
2. Pros: *Öncelikle … Ayrıca … Üstelik …*
3. Cons: *Öte yandan … Buna ek olarak …*
4. Conclusion: *Sonuç olarak … Bana göre …*`,
    de: `## Sätze und Absätze verbinden

- **Hinzufügen:** *ayrıca* (außerdem), *üstelik / dahası* (zudem, noch dazu), *bunun yanında / yanı sıra* (daneben), *hatta* (sogar).
- **Gegensatz:** *öte yandan / diğer taraftan* (andererseits), *buna rağmen / yine de* (trotzdem), *buna karşın* (dagegen), *ancak* (jedoch, förmlich).
- **Zwei Seiten:** *bir yandan … öte yandan* (einerseits … andererseits).
- **Gliedern und Schließen:** *öncelikle / her şeyden önce* (zunächst), *ilk olarak … son olarak* (erstens … schließlich), *sonuç olarak / kısacası / özetle* (zusammenfassend), *bu yüzden / bu nedenle* (deshalb).

Typischer Aufbau: Einleitung – Vorteile (*Öncelikle … Ayrıca … Üstelik*) – Nachteile (*Öte yandan …*) – Schluss (*Sonuç olarak … Bana göre …*).`,
    bs: `## Povezivanje rečenica i pasusa

- **Dodavanje:** *ayrıca* (također), *üstelik / dahası* (štaviše), *bunun yanında / yanı sıra* (pored toga), *hatta* (čak).
- **Suprotnost:** *öte yandan / diğer taraftan* (s druge strane), *buna rağmen / yine de* (ipak), *buna karşın* (nasuprot tome), *ancak* (međutim, formalno).
- **Dvije strane:** *bir yandan … öte yandan* (s jedne strane … s druge strane).
- **Redoslijed i zaključak:** *öncelikle / her şeyden önce* (prije svega), *ilk olarak … son olarak* (prvo … na kraju), *sonuç olarak / kısacası / özetle* (zaključno, ukratko), *bu yüzden / bu nedenle* (zato).

Tipična struktura: uvod – prednosti (*Öncelikle … Ayrıca … Üstelik*) – nedostaci (*Öte yandan …*) – zaključak (*Sonuç olarak … Bana göre …*).`,
  },
  rules: [
    ['Adding: ayrıca, üstelik, bunun yanında, hatta // Hinzufügen // Dodavanje', 'ayrıca, üstelik, dahası, hatta', [
      ['Bu telefon çok hızlı. Üstelik pili iki gün dayanıyor.', 'This phone is very fast. What\'s more, its battery lasts two days. // Dieses Handy ist sehr schnell. Zudem hält der Akku zwei Tage. // Ovaj telefon je vrlo brz. Štaviše, baterija traje dva dana.'],
    ]],
    ['Contrast: öte yandan, buna rağmen, ancak // Gegensatz // Suprotnost', 'öte yandan, diğer taraftan, buna rağmen, ancak', [
      ['Köyde hayat sakin. Öte yandan iş bulmak zor.', 'Life in the village is calm. On the other hand, it\'s hard to find work. // Im Dorf ist das Leben ruhig. Andererseits findet man schwer Arbeit. // Na selu je život miran. S druge strane, teško je naći posao.'],
    ]],
    ['Structure: öncelikle … sonuç olarak // Gliederung // Struktura', 'öncelikle, ilk olarak, son olarak, sonuç olarak, kısacası', [
      ['Öncelikle bütçemizi düşünmeliyiz. Sonuç olarak en ucuz seçenek bu.', 'First of all we must think about our budget. In conclusion, this is the cheapest option. // Zunächst müssen wir an das Budget denken. Fazit: Das ist die günstigste Option. // Prije svega moramo misliti na budžet. Zaključno, ovo je najjeftinija opcija.'],
    ]],
  ],
  mist: [
    ['Ev güzel, üstelik çok pahalı.', 'Ev güzel, ama çok pahalı. / Ev güzel. Öte yandan çok pahalı.', 'üstelik adds in the same direction, not contrast. // üstelik fügt hinzu, kein Gegensatz. // üstelik dodaje, ne suprotstavlja.'],
    ['Bir yandan ucuz, ayrıca uzak.', 'Bir yandan ucuz, öte yandan uzak.', 'bir yandan pairs with öte/diğer yandan. // bir yandan + öte yandan. // bir yandan + öte yandan.'],
    ['Sonuç olarak, öncelikle …', 'Öncelikle … Sonuç olarak …', 'öncelikle opens, sonuç olarak closes. // öncelikle eröffnet, sonuç olarak schließt. // öncelikle otvara, sonuç olarak zatvara.'],
  ],
  x: [
    K('word_categorization', [['adding // hinzufügen // dodavanje', ['ayrıca', 'üstelik', 'bunun yanında', 'hatta']], ['contrast // Gegensatz // suprotnost', ['öte yandan', 'buna rağmen', 'ancak']], ['concluding // Schluss // zaključak', ['sonuç olarak', 'kısacası', 'özetle']]]),
    Z('fill_blank', 'Ev merkezde. ___ kirası da uygun. · Şehirde iş çok. ___ hayat pahalı.', ['Üstelik :: Üstelik,Öte yandan,Sonuç olarak', 'Öte yandan :: Öte yandan,Üstelik,Ayrıca']),
    C('correct_sentence_selection', 'Which sentence uses the connector correctly? // Welcher Satz ist richtig? // Koja rečenica je tačna?', ['Bir yandan ucuz, öte yandan uzak.', 'Bir yandan ucuz, üstelik öte uzak.', 'Ucuz, sonuç olarak öncelikle uzak.'], 0),
    I('sentence_transformation', 'Link with "nevertheless": Hava çok soğuktu. Maç oynandı. → Hava çok soğuktu. … // Verbinde mit „trotzdem“. // Poveži s „ipak“.', 'Hava çok soğuktu. Buna rağmen maç oynandı.|Hava çok soğuktu. Yine de maç oynandı.'),
    O('sentence_ordering', 'Order the paragraph. // Ordne den Absatz. // Poredaj pasus.', 'Öncelikle büyükşehirde iş fırsatı çok. || Ayrıca kültürel etkinlikler her zaman var. || Öte yandan kira ve ulaşım çok pahalı. || Sonuç olarak büyükşehir gençler için daha uygun.'),
  ],
  rel: 'correlative-conjunctions concessive-ragmen causal-clauses',
};
