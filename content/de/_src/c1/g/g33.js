const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-spoken-vs-written', cat: 'style',
  title: 'Spoken vs. written German: weil + V2, Perfekt vs. Präteritum, tun-periphrasis, dative for genitive // Konuşma ve yazı dili // Govorni i pisani njemački',
  exp: {
    en: `Spoken German follows its own grammar – not "wrong", but suited to a different medium. At C1 you should **recognise** these patterns and **choose** consciously.

| Feature | Spoken (informal) | Written (standard) |
|---|---|---|
| **weil / obwohl + verb second** | *Ich komm nicht, **weil** – ich **hab** keine Zeit.* | *…, weil ich keine Zeit habe.* |
| **Perfekt** for past (esp. in the south) | *Gestern **bin** ich ins Kino **gegangen**.* | Narrative texts: *Gestern **ging** ich ins Kino.* |
| **tun-periphrasis** | *Ich **tu** grad **kochen**.* (regional, very informal) | *Ich koche gerade.* |
| **Dative instead of genitive** | ***wegen dem** Wetter, **trotz dem** Regen* | ***wegen des** Wetters, **trotz des** Regens* |
| **Possessive dative** | ***dem** Peter **sein** Auto* (regional) | *Peters Auto* |
| **Elision, contraction** | *ich hab, haste, gibt's, 'n Kaffee* | *ich habe, hast du, gibt es, einen Kaffee* |
| **Ellipsis** | *– Kaffee? – Gern.* | full sentences |
| **Fillers & repairs** | *äh, also, sozusagen, halt, ne?* / self-corrections | removed |
| **Right dislocation, afterthoughts** | *Der war gut, der Film.* | *Der Film war gut.* |

**Notes**
- *weil + V2* has a special function: it often gives an **additional justification** after a pause (*weil – …*). In writing use verb-final.
- *Präteritum* is standard in writing for most verbs; in speech it's common mainly for *sein, haben*, modal verbs and some frequent verbs (*ging, kam, sagte* in the north).
- *wegen + dative* is accepted in colloquial speech and increasingly in neutral writing (Duden lists it as colloquial); in formal writing prefer the genitive.

**Chat language** mixes both: written medium, spoken style (*hab grad keine zeit, meld mich später 😊*). It is "conceptually oral".`,
    tr: `Konuşma dili kendi dilbilgisini izler – "yanlış" değil, farklı bir ortama uygun.

- **weil / obwohl + fiil ikinci sırada**: konuşmada *Ich komm nicht, weil – ich hab keine Zeit.*; yazıda *…, weil ich keine Zeit habe.*
- **Perfekt** konuşmada geçmiş için (özellikle güneyde); anlatı yazısında *Präteritum*.
- **tun + mastar**: *Ich tu grad kochen.* (bölgesel, çok gündelik)
- **Genitif yerine datif**: konuşmada *wegen dem Wetter*; resmî yazıda *wegen des Wetters*.
- **Kaynaşma**: *ich hab, haste, gibt's* ↔ *ich habe, hast du, gibt es*.
- **Eksiltili yapılar, dolgu sözcükleri** (*äh, also, halt*), **sonradan eklemeler** (*Der war gut, der Film.*).

**Not**: *weil + V2* çoğu zaman bir duraklamadan sonra **ek gerekçe** verir. *wegen + datif* gündelik dilde kabul görür; resmî yazıda genitif tercih edin.

**Sohbet dili** (chat) ikisini karıştırır: yazılı ortam, sözlü üslup.`,
    bs: `Govorni njemački slijedi vlastitu gramatiku – nije "pogrešan", nego prilagođen drugom mediju.

- **weil / obwohl + glagol na drugom mjestu**: u govoru *Ich komm nicht, weil – ich hab keine Zeit.*; u pisanju *…, weil ich keine Zeit habe.*
- **Perfekt** u govoru za prošlost (posebno na jugu); u narativnom pisanju *Präteritum*.
- **tun + infinitiv**: *Ich tu grad kochen.* (regionalno, vrlo neformalno)
- **Dativ umjesto genitiva**: u govoru *wegen dem Wetter*; u formalnom pisanju *wegen des Wetters*.
- **Sažimanje**: *ich hab, haste, gibt's* ↔ *ich habe, hast du, gibt es*.
- **Elipse, poštapalice** (*äh, also, halt*), **naknadni dodaci** (*Der war gut, der Film.*).

**Napomena**: *weil + V2* često nakon pauze daje **dodatno obrazloženje**. *wegen + dativ* prihvaćen je u govoru; u formalnom pisanju birajte genitiv.

**Jezik četa** miješa oboje: pisani medij, govorni stil.`,
  },
  rules: [
    ['In formal writing: weil + verb last, genitive after wegen/trotz // Resmî yazıda: weil + fiil sonda, wegen/trotz + genitif // U formalnom pisanju: weil + glagol na kraju, genitiv uz wegen/trotz',
     'Spoken forms are fine in chats and speech, not in reports or applications. // … // …',
     [['Wegen des Streiks fiel der Unterricht aus, weil die Lehrkräfte nicht kommen konnten.', "Because of the strike, lessons were cancelled because the teachers couldn't come. // Grev nedeniyle öğretmenler gelemediği için ders iptal edildi. // Zbog štrajka nastava je otkazana jer nastavnici nisu mogli doći."]]],
    ['Narrative writing: Präteritum // Anlatı yazısı: Präteritum // Narativno pisanje: Präteritum',
     'Stories and reports in writing use Präteritum; conversation uses Perfekt. // … // …',
     [['Sie öffnete die Tür und sah, dass niemand da war.', 'She opened the door and saw that nobody was there. // Kapıyı açtı ve kimsenin olmadığını gördü. // Otvorila je vrata i vidjela da nikoga nema.']]],
  ],
  mist: [
    ['Wir konnten nicht kommen, weil wir hatten keine Zeit. (in a formal letter)', 'Wir konnten nicht kommen, weil wir keine Zeit hatten.', 'In writing, weil sends the verb to the end. // Yazıda weil fiili sona gönderir. // U pisanju weil šalje glagol na kraj.'],
    ['Trotz dem schlechten Wetter fand das Fest statt. (formal)', 'Trotz des schlechten Wetters fand das Fest statt.', 'Formal: genitive. // Resmî: genitif. // Formalno: genitiv.'],
  ],
  x: [
    K('word_categorization', [['typisch gesprochen', ['weil – ich hab keine Zeit', 'wegen dem Regen', 'Der war gut, der Film.']], ['typisch geschrieben', ['weil ich keine Zeit habe', 'wegen des Regens', 'Der Film war gut.']]]),
    I('sentence_transformation', 'Schriftsprachlich: Ich hab gestern nicht angerufen, weil – mein Handy war kaputt.', ['Ich habe gestern nicht angerufen, weil mein Handy kaputt war.']),
    C('correct_sentence_selection', 'Welche Form passt in einen formellen Bericht?', ['Aufgrund des hohen Krankenstands verzögerte sich die Lieferung.', 'Wegen dem hohen Krankenstand hat sich die Lieferung verzögert.', 'Die Lieferung tat sich verzögern wegen Krankheit.'], 0),
    Z('fill_blank', 'Trotz ___ Warnungen fuhren viele Autofahrer zu schnell.', [['der', ['der', 'den', 'dem']]]),
  ],
  rel: ['de-g-stylistic-registers', 'de-g-praeteritum', 'de-g-genitive-prepositions'],
},
];
