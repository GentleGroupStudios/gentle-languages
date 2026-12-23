const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-emphasis-focus', level: 'C1', cat: 'syntax',
  t: 'Emphasis and focus: cleft-like -(y)An … -DIr, focus position, ta kendisi, ancak, bile, intensifiers // Betonung und Fokus // Naglasak i fokus', tr: 'Vurgu ve odak: -(y)An … -DIr yapısı, odak konumu, ta kendisi, ancak, bile, pekiştirme',
  e: {
    en: `## 1. Focus position
The neutral focus position is **immediately before the verb**: *Kitabı dün **Ali** aldı* (it was Ali who bought it). Moving a constituent there highlights it; moving it after the verb backgrounds it (see stylistic word order).

## 2. Cleft-like structure: -(y)An … -DIr
Turkish builds "It is X who/that …" with a participle as subject and the focused element as predicate:
| neutral | focused |
|---|---|
| *Bu kararı ben verdim.* | ***Bu kararı veren benim.*** (It was me who made this decision.) |
| *Katılmak önemli.* | ***Önemli olan katılmaktır.*** (What matters is taking part.) |
| *Sessizliği beni üzdü.* | ***Beni asıl üzen, sessizliğiydi.*** (What really upset me was his silence.) |
| *Bunu arıyordum.* | ***Aradığım şey buydu.*** (This is what I was looking for.) |
Also contrastive: ***Sorun paranın az olması değil, kötü harcanmasıdır.***

## 3. Focus particles
- ***bile / dahi*** – even: *Çocuklar bile anladı.* (dahi = formal)
- ***ancak*** – only / not until: *Ancak yarın gelebilirim.* (I can only come tomorrow.) ≠ *ancak* "however" at the start of a sentence.
- ***sadece / yalnızca / sırf*** – only, merely; *sırf* = just for, purely: *Sırf seni görmek için geldim.*
- ***hele (hele)*** – especially, above all: *Hele bu sıcakta!*
- ***ta kendisi*** – the very same, in person: *Kapıyı açan, ünlü yazarın ta kendisiydi.* ***ta*** + place/time = all the way: *ta sabahtan beri, ta Kars'tan*.
- ***bizzat*** – personally, in person: *Bakan bizzat katıldı.*
- ***işte*** – there you are, precisely: *İşte bunu demek istiyorum!*

## 4. Intensifiers
Emphatic prefixes (*apaçık, bembeyaz, kesinkes, tamı tamına*), repetition (*hiç mi hiç, asla ve asla*), *başlı başına* (in itself), *üstüne üstlük* (on top of it all), *yüzde yüz*.
In formal writing prefer clefts and *özellikle, bilhassa*; in speech use particles and intonation.`,
    de: `## 1. Fokusposition
Direkt vor dem Verb: *Kitabı dün **Ali** aldı*.
## 2. Spaltsatz-ähnlich: -(y)An … -DIr
*Bu kararı veren benim. Önemli olan katılmaktır. Beni asıl üzen, sessizliğiydi. Aradığım şey buydu. Sorun … değil, …dır.*
## 3. Fokuspartikeln
*bile/dahi* (sogar), *ancak* (erst/nur), *sadece/yalnızca/sırf* (nur, bloß), *hele* (besonders), *ta kendisi* (höchstpersönlich), *ta* + Ort/Zeit (den ganzen Weg), *bizzat* (persönlich), *işte*.
## 4. Verstärkung
*apaçık, kesinkes, tamı tamına, hiç mi hiç, asla ve asla, başlı başına, üstüne üstlük, yüzde yüz*.`,
    bs: `## 1. Položaj fokusa
Neposredno ispred glagola: *Kitabı dün **Ali** aldı*.
## 2. Rascijepljena rečenica: -(y)An … -DIr
*Bu kararı veren benim. Önemli olan katılmaktır. Beni asıl üzen, sessizliğiydi. Aradığım şey buydu. Sorun … değil, …dır.*
## 3. Partikule fokusa
*bile/dahi* (čak), *ancak* (tek/samo), *sadece/yalnızca/sırf* (samo, puko), *hele* (naročito), *ta kendisi* (glavom i bradom), *ta* + mjesto/vrijeme (čak od), *bizzat* (lično), *işte*.
## 4. Pojačivači
*apaçık, kesinkes, tamı tamına, hiç mi hiç, asla ve asla, başlı başına, üstüne üstlük, yüzde yüz*.`,
  },
  rules: [
    ['Cleft-like focus // Spaltsatz // Rascijepljena rečenica', 'V-(y)An + X-DIr', [
      ['Bu projeyi başlatan, bir grup öğrenciydi.', 'It was a group of students who started this project. // Eine Gruppe Studenten war es. // Ovaj projekat je pokrenula grupa studenata.'],
      ['Önemli olan kazanmak değil, adil oynamaktır.', 'What matters is not winning but playing fair. // Wichtig ist nicht zu gewinnen … // Nije važno pobijediti, nego igrati pošteno.'],
    ]],
    ['"Only / not until" // „erst“ // „tek“', 'ancak + time', [
      ['Sonuçları ancak gelecek hafta öğrenebileceğiz.', 'We will only find out the results next week. // Erst nächste Woche. // Rezultate ćemo saznati tek sljedeće sedmice.'],
    ]],
    ['The very same // Höchstpersönlich // Glavom i bradom', 'ta kendisi / bizzat', [
      ['Telefonu açan, aradığımız kişinin ta kendisiydi.', 'The person who answered was the very person we were looking for. // Es war er höchstpersönlich. // Na telefon se javila upravo osoba koju smo tražili.'],
    ]],
  ],
  mist: [
    ['Bu kararı veren ben.', 'Bu kararı veren benim.', 'The focused predicate needs the copula/personal ending. // Kopula nötig. // Potreban je kopulativni nastavak.'],
    ['Ancak yarın gelebilirim = However, I can come tomorrow.', '= I can only come tomorrow (not before).', 'Before a time word, ancak means "only/not until". // ancak vor Zeit = erst. // ancak ispred vremena = tek.'],
    ['Ali bile geldi (meaning "Ali also came").', 'Ali de geldi.', 'bile = even (surprise); de = also. // bile = sogar. // bile = čak.'],
  ],
  x: [
    I('sentence_transformation', 'Make a cleft: "Bu resmi Ayşe yaptı." → Bu resmi … // Spaltsatz. // Rascijepljena rečenica.', 'yapan Ayşe\'dir|yapan Ayşe|yapan Ayşe\'ydi|Bu resmi yapan Ayşe\'dir.'),
    Z('fill_blank', 'Beni asıl şaşırtan, onun sakinliği___. · Sonucu ___ yarın öğrenebiliriz (not before).', ['ydi :: ydi,dı,miş', 'ancak :: ancak,bile,hatta']),
    C('mc_comprehension', '"Çocuklar bile bu soruyu yanıtladı." implies… // impliziert … // implicira…', ['the question was easy (even children could answer) // die Frage war leicht // pitanje je bilo lako', 'only children answered // nur Kinder // samo djeca su odgovorila', 'children never answer // Kinder antworten nie // djeca nikad ne odgovaraju'], 0),
    M('word_matching', [['bizzat', 'in person // persönlich // lično'], ['ta kendisi', 'the very same // höchstpersönlich // glavom i bradom'], ['sırf', 'purely, just for // bloß // samo, isključivo'], ['üstüne üstlük', 'on top of it all // obendrein // povrh svega']]),
    K('word_categorization', [['cleft focus // Spaltsatz // rascijepljena rečenica', ['Önemli olan katılmaktır.', 'Bunu yapan benim.']], ['particle focus // Partikel // partikula', ['Annem bile güldü.', 'Ancak yarın gelirim.', 'Bakan bizzat geldi.']]]),
  ],
  rel: 'emphasis-particles emphatic-reduplication stylistic-word-order word-order-sov sentence-final-dir rhetorical-devices',
};
