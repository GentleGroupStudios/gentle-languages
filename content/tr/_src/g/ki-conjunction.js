const { C, Z, I, O } = require('../h');
module.exports = {
  id: 'tr-g-ki-conjunction', level: 'B1', cat: 'conjunctions',
  t: 'The conjunction ki: öyle … ki, sanki, diyor ki // Die Konjunktion ki // Veznik ki', tr: 'ki bağlacı',
  e: {
    en: `## The conjunction ki (written separately!)

Turkish took the conjunction **ki** ("that") from Persian. Unlike the native nominal clauses (*-DIğI*, *-mAsI*), ki-sentences keep **European word order**: main clause first, then **ki**, then a normal finite sentence.

Do not confuse it with the suffix **-ki** (*evdeki, benimki, yarınki*), which is attached to the word.

### 1. Result: öyle / o kadar / öylesine … ki – "so … that"
*O kadar yorgundum **ki** hemen uyudum.* – I was so tired that I fell asleep at once.
*Film öyle komikti **ki** gülmekten öldük.* – The film was so funny that we died laughing.

### 2. Reported speech: diyor ki / dedi ki
*Annem dedi **ki**: "Geç kalma."* – My mother said: "Don't be late."
*Doktor diyor **ki** dinlenmen lazım.* – The doctor says you need to rest.
(Equivalent to *… diye söyledi* or *-DIğInI söyledi*, but more colloquial.)

### 3. Fixed words containing ki
- **sanki** – as if: *Sanki yüz yıl geçmiş.* – It's as if a hundred years had passed.
- **halbuki** – whereas, yet: *Gelmedi, halbuki söz vermişti.*
- **çünkü** – because (c-ünkü < ki!)
- **meğer(se)** – it turned out
- **belki** – maybe

### 4. Emphasis and purpose
- *Bilmem **ki**!* – How should I know! (end of sentence, shrug)
- *Acele et **ki** treni kaçırmayalım.* – Hurry so that we don't miss the train (purpose, with optative / imperative).
- *Öyle mi? Ne güzel **ki**!*

Comma use: in writing, a comma is often **not** used before ki in result sentences; a colon or comma after *dedi ki* is common.`,
    de: `## Die Konjunktion ki (getrennt geschrieben!)

**ki** („dass“) kommt aus dem Persischen. Satzbau wie im Deutschen: Hauptsatz – **ki** – vollständiger Nebensatz. Nicht verwechseln mit dem Suffix **-ki** (*evdeki, benimki*).

1. **Folge:** *O kadar yorgundum ki hemen uyudum.* – Ich war so müde, dass ich sofort einschlief. *Öyle komikti ki …*
2. **Rede:** *Annem dedi ki: „Geç kalma.“* – *Doktor diyor ki dinlenmen lazım.*
3. **Feste Wörter:** *sanki* (als ob), *halbuki* (obwohl doch), *çünkü* (weil), *meğer* (wie sich zeigte), *belki* (vielleicht).
4. **Betonung / Zweck:** *Bilmem ki!* – Woher soll ich das wissen! *Acele et ki treni kaçırmayalım.* – Beeil dich, damit wir den Zug nicht verpassen.`,
    bs: `## Veznik ki (piše se odvojeno!)

**ki** („da“) je došao iz perzijskog. Red riječi kao u bosanskom: glavna rečenica – **ki** – potpuna zavisna rečenica. Ne miješati sa sufiksom **-ki** (*evdeki, benimki*).

1. **Posljedica:** *O kadar yorgundum ki hemen uyudum.* – Bio sam toliko umoran da sam odmah zaspao. *Öyle komikti ki …*
2. **Govor:** *Annem dedi ki: „Geç kalma.“* – *Doktor diyor ki dinlenmen lazım.*
3. **Ustaljene riječi:** *sanki* (kao da), *halbuki* (a ipak), *çünkü* (jer), *meğer* (kad ono), *belki* (možda).
4. **Naglasak / namjera:** *Bilmem ki!* – Otkud ja znam! *Acele et ki treni kaçırmayalım.* – Požuri da ne propustimo voz.`,
  },
  rules: [
    ['öyle / o kadar … ki = so … that // so … dass // toliko … da', 'o kadar … ki, öyle … ki', [
      ['Hava o kadar sıcaktı ki dışarı çıkamadık.', 'It was so hot that we couldn\'t go out. // Es war so heiß, dass wir nicht rausgehen konnten. // Bilo je toliko vruće da nismo mogli izaći.'],
      ['Öyle güzel konuşuyor ki herkes onu dinliyor.', 'She speaks so well that everyone listens to her. // Sie spricht so schön, dass alle ihr zuhören. // Toliko lijepo govori da je svi slušaju.'],
    ]],
    ['dedi ki / diyor ki = said / says that // sagte / sagt, dass // rekao je / kaže da', 'dedi ki, diyor ki', [
      ['Öğretmen dedi ki yarın sınav yok.', 'The teacher said there\'s no exam tomorrow. // Der Lehrer sagte, dass morgen keine Prüfung ist. // Učitelj je rekao da sutra nema ispita.'],
    ]],
    ['sanki = as if // als ob // kao da', 'sanki', [
      ['Sanki beni hiç tanımıyormuş gibi davrandı.', 'He behaved as if he didn\'t know me at all. // Er tat so, als ob er mich gar nicht kennen würde. // Ponašao se kao da me uopšte ne poznaje.'],
    ]],
  ],
  mist: [
    ['O kadar yorgundumki uyudum.', 'O kadar yorgundum ki uyudum.', 'The conjunction ki is written separately. // ki wird getrennt geschrieben. // Veznik ki se piše odvojeno.'],
    ['Evde ki kitap', 'Evdeki kitap', 'The suffix -ki (in the house) is attached. // Das Suffix -ki wird angehängt. // Sufiks -ki se piše spojeno.'],
    ['O kadar yorgundum ki hemen uyuduğumu.', 'O kadar yorgundum ki hemen uyudum.', 'After ki comes a normal finite verb. // Nach ki ein normales Verb. // Iza ki dolazi obični lični glagol.'],
  ],
  x: [
    C('correct_sentence_selection', 'Which is written correctly? // Was ist richtig geschrieben? // Šta je pravilno napisano?', ['Öyle mutluydum ki ağladım.', 'Öyle mutluydumki ağladım.', 'Öyle mutluydum ki ağladığım.'], 0),
    I('sentence_transformation', 'Use o kadar … ki: Çok acıkmıştım. Bütün pastayı yedim. → … // Mit o kadar … ki. // S o kadar … ki.', 'O kadar acıkmıştım ki bütün pastayı yedim.'),
    Z('fill_blank', 'Babam dedi ___ "Erken gel." · ___ yıllardır tanışıyormuşuz gibi konuştuk.', ['ki :: ki,de,mi', 'Sanki :: Sanki,Çünkü,Belki']),
    O('word_ordering', 'Order: The room was so dark that I saw nothing. // Ordne. // Poredaj.', 'Oda o kadar karanlıktı ki hiçbir şey görmedim'),
  ],
  rel: 'similarity-comparison causal-clauses mis-reporting',
};
