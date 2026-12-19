const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-complex-relative-clauses', level: 'B2', cat: 'participles',
  t: 'Complex relative clauses: postpositions, possessors ("whose"), headless and stacked participles // Komplexe Relativsätze // Složene relativne rečenice', tr: 'karmaşık sıfat-fiil yapıları',
  e: {
    en: `## Beyond "the man who came"

You know **-An** (subject: *gelen adam*) and **-DIK / -AcAK + possessive** (non-subject: *okuduğum kitap*). At B2 you relativise more complex positions.

### 1. Object of a postposition
The postposition stays **inside** the clause, in its possessive form:
| sentence | relative clause |
|---|---|
| Kitap **hakkında** konuştuk. | **hakkında** konuştuğumuz kitap |
| Proje **üzerinde** çalışıyorum. | **üzerinde** çalıştığım proje |
| Arkadaşım**la birlikte** büyüdüm. | **birlikte** büyüdüğüm arkadaşım |
| Bu ev**de** doğdum. | doğduğum ev |

### 2. The possessor – "whose"
Use **-An**, and the possessed noun keeps its possessive:
- *Arkadaşımın babası doktor.* → **babası doktor olan** arkadaşım
- *Yazarın kitapları çevrildi.* → **kitapları çevrilen** yazar
- *Evin kapısı kırık.* → **kapısı kırık (olan)** ev
- with a non-subject verb: *Romanını okuduğum yazar* (the writer whose novel I read).

### 3. Headless participles
*okuduklarım* (what I read), *gelenler* (those who came), *bildiğim kadarıyla* (as far as I know), *söyledikleriniz* (what you said).

### 4. Stacked participles (formal / literary)
*[[Annesinin ona hediye ettiği] kitabı okuyan] çocuk* – the child reading the book his mother gave him.
Read from the noun backwards; in speech split into two sentences.

### -mIş olan / -AcAk olan
Make the time clear: *daha önce okumuş olan öğrenciler* (students who have already read it), *yarın gelecek olan misafirler*.`,
    de: `## Komplexe Relativsätze

1. **Postposition** bleibt im Satz, mit Possessiv: *hakkında konuştuğumuz kitap* (das Buch, über das wir sprachen), *üzerinde çalıştığım proje*, *birlikte büyüdüğüm arkadaşım*.
2. **„dessen/deren“**: -An + Possessiv am Besitz: *babası doktor olan arkadaşım*, *kitapları çevrilen yazar*, *kapısı kırık ev*; mit Objektverb: *romanını okuduğum yazar*.
3. **Ohne Bezugswort**: *okuduklarım, gelenler, bildiğim kadarıyla*.
4. **Gestapelt** (Schriftsprache): *[[annesinin ona hediye ettiği] kitabı okuyan] çocuk*. Vom Nomen rückwärts lesen.
5. **-mIş olan / -AcAk olan** machen die Zeit klar: *daha önce okumuş olan öğrenciler*.`,
    bs: `## Složene relativne rečenice

1. **Postpozicija** ostaje u rečenici, s posvojnim nastavkom: *hakkında konuştuğumuz kitap* (knjiga o kojoj smo pričali), *üzerinde çalıştığım proje*, *birlikte büyüdüğüm arkadaşım*.
2. **„čiji“**: -An + posvojni na posjedovanom: *babası doktor olan arkadaşım*, *kitapları çevrilen yazar*, *kapısı kırık ev*; s objektnim glagolom: *romanını okuduğum yazar*.
3. **Bez imenice**: *okuduklarım, gelenler, bildiğim kadarıyla*.
4. **Nagomilani** (pisani jezik): *[[annesinin ona hediye ettiği] kitabı okuyan] çocuk*. Čitaj unazad od imenice.
5. **-mIş olan / -AcAk olan** pojašnjavaju vrijeme: *daha önce okumuş olan öğrenciler*.`,
  },
  rules: [
    ['Postposition inside the clause // Postposition im Satz // Postpozicija u rečenici', 'hakkında konuştuğumuz · üzerinde çalıştığım', [
      ['Uğruna her şeyi bıraktığı hayal, sonunda gerçek oldu.', 'The dream for which she gave up everything finally came true. // Der Traum, für den sie alles aufgab, wurde wahr. // San zbog kojeg je sve ostavila konačno se ostvario.'],
    ]],
    ['"Whose": -An + possessive // „dessen“ // „čiji“', 'babası doktor olan · kitapları çevrilen', [
      ['Bahçesi denize bakan bir ev kiraladık.', 'We rented a house whose garden looks onto the sea. // Wir mieteten ein Haus, dessen Garten zum Meer schaut. // Iznajmili smo kuću čija bašta gleda na more.'],
    ]],
    ['Headless and stacked // Ohne Bezugswort, gestapelt // Bez imenice, nagomilani', 'söyledikleriniz · [[…] … -An] N', [
      ['Söylediklerinizi not aldım.', 'I noted down what you said. // Ich habe notiert, was Sie sagten. // Zabilježio sam ono što ste rekli.'],
    ]],
  ],
  mist: [
    ['hakkında konuştuğumuz kitap hakkında', 'hakkında konuştuğumuz kitap', 'Don\'t repeat the postposition after the noun. // Postposition nicht wiederholen. // Ne ponavljaj postpoziciju.'],
    ['babasının doktor olan arkadaşım', 'babası doktor olan arkadaşım', 'No genitive on the possessed noun in a "whose" clause. // Kein Genitiv. // Bez genitiva.'],
    ['kitapları çevrildiği yazar', 'kitapları çevrilen yazar', 'If the possessed noun is the subject, use -An. // Subjekt → -An. // Subjekat → -An.'],
  ],
  x: [
    Z('affix_exercise', 'Hakkında yaz___ makale yayımlandı. · Annesi pilot ol___ çocuk çok gururlu.', ['dığım :: dığım,an,acak', 'an :: an,duğu,du']),
    C('correct_sentence_selection', '"the writer whose novel I read" // „der Autor, dessen Roman ich las“ // „pisac čiji sam roman čitao“', ['romanını okuduğum yazar', 'romanı okuyan yazar', 'okuduğum yazarın romanı'], 0),
    I('sentence_transformation', 'Join: Bir ev aldık. Evin bahçesi büyük. → … bir ev aldık. // Verbinde. // Spoji.', 'Bahçesi büyük bir ev aldık.|Bahçesi büyük olan bir ev aldık.'),
    M('word_matching', [['söyledikleriniz', 'what you said // was Sie sagten // ono što ste rekli'], ['gelenler', 'those who came // die Gekommenen // oni koji su došli'], ['bildiğim kadarıyla', 'as far as I know // soweit ich weiß // koliko ja znam'], ['okuduklarım', 'what I read // was ich lese // ono što čitam']]),
  ],
  rel: 'participle-en participle-dik participle-ecek nominalization-advanced',
};
