const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-phraseology', cat: 'vocabulary',
  title: 'Phraseology: idioms, twin formulas, proverbs and how fixed they are // Deyimbilim: deyimler, ikilemeler, atasözleri // Frazeologija: idiomi, parni izrazi, poslovice',
  exp: {
    en: `**Phraseologisms** (*Phraseologismen, Redewendungen*) are multi-word units whose meaning is often not the sum of their parts: *jemandem einen Bären aufbinden* = to tell someone a tall tale.

**1. How fixed are they?**
- **Fixed words**: you cannot swap synonyms. *einen Bären aufbinden*, NOT *einen Braunbären aufbinden*; *ins Fettnäpfchen treten*, not *in die Fettschüssel*.
- **Fixed grammar**: the form is often frozen, even if unusual: *jemandem **einen Bären** aufbinden* (weak declension *Bären*, not *Bär*); *auf **gut Glück*** (no ending); *zu **Hause***.
- **Variable parts**: the person and tense change normally: *Er **hat** mir einen Bären **aufgebunden**. / Lass dir **keinen** Bären aufbinden!* Some idioms allow negation or adjectives, others don't (*Schwein haben* – *großes Schwein haben* is possible colloquially, but *ein Schwein haben* means something else!).
- **Article and number**: *die Katze im Sack kaufen* – not *eine Katze*; *Tomaten auf den Augen haben* – always plural.

**2. Twin formulas (Paarformeln / Zwillingsformeln)**
Two words joined by *und/oder*, fixed order, often alliteration or rhyme: *mit Kind und Kegel* (with the whole family), *kurz und bündig* (brief and to the point), *ab und zu*, *nach und nach*, *hin und wieder*, *Hab und Gut*, *klipp und klar*, *Schritt für Schritt*, *gang und gäbe*. **The order cannot be reversed**: *~~bündig und kurz~~*.

**3. Proverbs (Sprichwörter)** are complete sentences with a general message: *Wer A sagt, muss auch B sagen. Aller Anfang ist schwer.* In conversation they are often shortened: *Na ja, wer A sagt …*

**4. Register**: Many idioms are colloquial (*auf den Keks gehen*, *blaumachen*) and out of place in formal writing; others are neutral or even formal (*in Betracht ziehen*, *zur Sprache bringen*). In a column or a speech, idioms add colour – but overusing them sounds forced.

**5. Playing with idioms**: Journalists and cabaret artists often modify idioms deliberately (*Da liegt der Hase im Pfeffer – oder im Homeoffice*). This only works if the reader knows the original.`,
    tr: `**Deyimler** (*Redewendungen*), anlamı çoğu zaman parçalarının toplamı olmayan çok sözcüklü birimlerdir: *jemandem einen Bären aufbinden* = birine masal anlatmak, kandırmak.

**1. Ne kadar sabitler?**
- **Sabit sözcükler**: eşanlamlı ile değiştirilemez (*einen Braunbären aufbinden* olmaz).
- **Sabit dilbilgisi**: *einen Bären* (zayıf çekim), *auf gut Glück* (eksiz).
- **Değişen kısımlar**: kişi ve zaman normal değişir: *Er hat mir einen Bären aufgebunden.*
- **Artikel ve sayı**: *die Katze im Sack kaufen*, *Tomaten auf den Augen haben* – hep çoğul.

**2. İkilemeler (Paarformeln)**: *mit Kind und Kegel* (bütün aileyle), *kurz und bündig* (kısa ve öz), *ab und zu*, *nach und nach*, *klipp und klar*, *gang und gäbe*. **Sıra değiştirilemez.**

**3. Atasözleri** tam cümlelerdir: *Wer A sagt, muss auch B sagen.* Konuşmada kısaltılır: *Na ja, wer A sagt …*

**4. Üslup**: Pek çok deyim gündelik dildir (*auf den Keks gehen*) ve resmî yazıya uymaz.

**5. Deyimlerle oynamak**: Gazeteciler ve kabare sanatçıları deyimleri bilinçli değiştirir – bu ancak okur aslını biliyorsa işe yarar.`,
    bs: `**Frazeologizmi** (*Redewendungen*) su višečlane jedinice čije značenje često nije zbir dijelova: *jemandem einen Bären aufbinden* = nekome prodavati maglu, slagati.

**1. Koliko su fiksni?**
- **Fiksne riječi**: ne mogu se zamijeniti sinonimima (*einen Braunbären aufbinden* – ne).
- **Fiksna gramatika**: *einen Bären* (slaba deklinacija), *auf gut Glück* (bez nastavka).
- **Promjenjivi dijelovi**: lice i vrijeme se mijenjaju normalno: *Er hat mir einen Bären aufgebunden.*
- **Član i broj**: *die Katze im Sack kaufen*, *Tomaten auf den Augen haben* – uvijek množina.

**2. Parni izrazi (Paarformeln)**: *mit Kind und Kegel* (sa cijelom porodicom), *kurz und bündig* (kratko i jasno), *ab und zu*, *nach und nach*, *klipp und klar*, *gang und gäbe*. **Redoslijed se ne mijenja.**

**3. Poslovice** su cijele rečenice: *Wer A sagt, muss auch B sagen.* U govoru se skraćuju: *Na ja, wer A sagt …*

**4. Registar**: Mnogi idiomi su kolokvijalni (*auf den Keks gehen*) i ne pašu u formalno pisanje.

**5. Igra s idiomima**: Novinari i kabaretisti namjerno mijenjaju idiome – to funkcioniše samo ako čitalac zna original.`,
  },
  rules: [
    ['Do not swap words inside an idiom // Deyimin içindeki sözcükler değiştirilmez // Ne mijenjajte riječi unutar idioma',
     'ins Fettnäpfchen treten, not *in den Fetttopf treten. // ins Fettnäpfchen treten, *in den Fetttopf değil. // ins Fettnäpfchen treten, a ne *in den Fetttopf.',
     [['Mit seiner Bemerkung über das Alter der Chefin ist er voll ins Fettnäpfchen getreten.', "With his remark about the boss's age he really put his foot in it. // Patronun yaşıyla ilgili sözüyle tam bir pot kırdı. // Primjedbom o šefičinim godinama baš je napravio gaf."]]],
    ['Twin formulas have a fixed order // İkilemelerin sırası sabittir // Parni izrazi imaju fiksan redoslijed',
     'kurz und bündig, klipp und klar, nach und nach – never reversed. // Asla ters çevrilmez. // Nikad obrnuto.',
     [['Sag es ihm klipp und klar: So geht es nicht weiter.', "Tell him plainly: it can't go on like this. // Ona açık açık söyle: Böyle devam edemez. // Reci mu jasno i glasno: ovako ne može dalje."]]],
  ],
  mist: [
    ['Er hat mir einen Bär aufgebunden.', 'Er hat mir einen Bären aufgebunden.', 'The idiom keeps the weak form Bären. // Deyim zayıf çekimli Bären biçimini korur. // Idiom zadržava slabi oblik Bären.'],
    ['Wir kommen mit Kegel und Kind.', 'Wir kommen mit Kind und Kegel.', 'Fixed order. // Sabit sıra. // Fiksan redoslijed.'],
  ],
  x: [
    C('correct_sentence_selection', 'Welche Form ist korrekt?', ['Lass dir keinen Bären aufbinden!', 'Lass dir keinen Bär aufbinden!', 'Lass dir keine Bären aufbinden!'], 0),
    O('word_ordering', 'Bilden Sie den Satz.', 'Ich || habe || ihm || meine Meinung || klipp und klar || gesagt.'),
    Z('fill_blank', 'Die Nachbarn sind mit Kind und ___ in den Urlaub gefahren.', [['Kegel', ['Kegel', 'Kugel', 'Keller']]]),
    M('word_matching', [['kurz und bündig', 'knapp und präzise'], ['gang und gäbe', 'üblich, normal'], ['nach und nach', 'allmählich'], ['Hab und Gut', 'der ganze Besitz']]),
  ],
  rel: ['de-g-verb-prefixes', 'de-g-funktionsverbgefuege'],
},
];
