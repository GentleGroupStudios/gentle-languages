const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-emphasis-particles', level: 'B2', cat: 'particles',
  t: 'Emphasis and attitude particles // Betonungs- und Haltungspartikeln // Naglasne i stavske riječce', tr: 'pekiştirme edatları',
  e: {
    en: `## Emphasis
| particle | meaning | example |
|---|---|---|
| bile | even / already | Teşekkür **bile** etmedi. · Bitirdim **bile**! |
| de/da (separate) | also, even, stressing | Sen **de** mi? · Çok **da** güzel oldu! |
| işte | exactly, there you go | **İşte** bu yüzden geç kaldım. |
| hele | especially; (just) first | **Hele** kışın çok zor. · **Hele** bir otur. |
| öyle/o kadar … ki | so … that | **Öyle** yorgunum **ki**… |

Position matters: *Ali **bile** geldi* (even Ali) vs *Ali geldi **bile*** (already).

## Attitude
| particle | attitude | example |
|---|---|---|
| mI ki | I wonder if… | Gelir **mi ki**? |
| … ki (end) | doubt, irony | Ne yapabilirim **ki**? |
| … ya | reminder, protest | Söylemiştim **ya**! |
| ya … (start) | surprise | **Ya**, ne güzel! |
| hani | remember? / weren't you…? | **Hani** yardım edecektin? |
| sanki | as if | **Sanki** beni tanımıyor. |

Mostly spoken; intonation matters and some can sound reproachful.`,
    de: `**Betonung:** bile (sogar/schon), de/da (auch, sogar; getrennt!), işte (genau, da), hele (besonders; erst mal), öyle … ki (so … dass). Stellung: *Ali bile geldi* (sogar Ali) vs. *Ali geldi bile* (schon).

**Haltung:** mI ki (ob wohl…?), … ki (Zweifel, Ironie), … ya (Erinnerung, Protest), ya … (Überraschung), hani (weißt du noch? / wolltest du nicht…?), sanki (als ob). Meist gesprochen; Intonation entscheidet, manches klingt vorwurfsvoll.`,
    bs: `**Naglasak:** bile (čak/već), de/da (i, čak; odvojeno!), işte (eto, upravo), hele (naročito; de prvo), öyle … ki (toliko … da). Položaj: *Ali bile geldi* (čak Ali) vs. *Ali geldi bile* (već).

**Stav:** mI ki (da li uopšte…?), … ki (sumnja, ironija), … ya (podsjećanje, protest), ya … (iznenađenje), hani (sjećaš se? / zar nisi…?), sanki (kao da). Uglavnom govorno; intonacija je presudna, neke zvuče prijekorno.`,
  },
  rules: [
    ['bile', 'X bile · V bile', [
      ['Kahvaltı bile yapmadan çıktı.', 'He left without even having breakfast. // Er ging, ohne auch nur zu frühstücken. // Izašao je, a da nije ni doručkovao.'],
    ]],
    ['öyle … ki', 'öyle/o kadar … ki', [
      ['Film o kadar uzundu ki ortasında uyudum.', 'The film was so long that I fell asleep in the middle. // Der Film war so lang, dass ich einschlief. // Film je bio toliko dug da sam zaspao na pola.'],
    ]],
    ['mI ki · hani · sanki', 'attitude // Haltung // stav', [
      ['Sanki hiçbir şey olmamış gibi davranıyor.', 'He acts as if nothing had happened. // Er tut, als wäre nichts passiert. // Ponaša se kao da se ništa nije desilo.'],
    ]],
  ],
  mist: [
    ['Bende geliyorum.', 'Ben de geliyorum.', 'Emphatic/additive de is written separately. // de getrennt. // de odvojeno.'],
    ['Öyle yorgunum, ki uyuyamıyorum.', 'Öyle yorgunum ki uyuyamıyorum.', 'No comma before this ki. // Kein Komma vor ki. // Bez zareza ispred ki.'],
    ['Gelir mi kı?', 'Gelir mi ki?', 'ki never changes its vowel. // ki ändert den Vokal nie. // ki ne mijenja samoglasnik.'],
  ],
  x: [
    M('word_matching', [['bile', 'even // sogar // čak'], ['işte', 'there you go // genau // eto'], ['sanki', 'as if // als ob // kao da'], ['mI ki', 'I wonder if // ob wohl // da li uopšte']]),
    Z('fill_blank', 'Öyle güzel konuştu ___ herkes ağladı. · Bunu çocuklar ___ biliyor!', ['ki :: ki,ya,de', 'bile :: bile,hani,işte']),
    I('grammar_correction', 'Correct: Sende gelecek misin?', 'Sen de gelecek misin?'),
    C('mc_comprehension', '"Hani tatile gidecektik?" expresses… // drückt aus … // izražava…', ['disappointed reminder of a plan // enttäuschte Erinnerung // razočarano podsjećanje na plan', 'a new suggestion // neuer Vorschlag // novi prijedlog', 'joy // Freude // radost'], 0),
  ],
  rel: 'conjunction-de-da ki-conjunction ki-clauses question-particle-mi colloquial-forms',
};
