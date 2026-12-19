const { C, Z, I, O, M, K } = require('../../h');

const t3 = (s) => `${s} // ${s} // ${s}`;

module.exports = [
{
  id: 'de-g-es-functions', cat: 'word-order',
  title: 'The functions of es // es sözcüğünün işlevleri // Funkcije riječi es',
  exp: {
    en: `The little word **es** has several jobs. Knowing which one tells you whether it can be left out.

**1. es as a real pronoun** (refers to a neuter noun) – *Das Haus ist alt. **Es** wurde 1910 gebaut.*

**2. Impersonal es (obligatory)** – the verb needs a formal subject:
- weather/time: *Es regnet. Es ist spät. Es wird dunkel.*
- fixed expressions: ***Es gibt** zu wenig Wohnungen. **Es geht** um die Zukunft. **Es handelt sich** um ein Missverständnis. **Es kommt** darauf **an**.*
- feelings/senses: *Es riecht nach Regen. Wie geht es dir?*
→ This es **stays** in every position: *Heute regnet **es**. In der Stadt gibt **es** zu wenig Wohnungen.*

**3. Correlate es** (points forward to a dass-clause or infinitive clause)
- *Es freut mich, **dass** du kommst.* / *Es ist wichtig, mehr Grünflächen **zu schaffen**.*
→ If the clause comes **first**, es disappears: ***Dass du kommst**, freut mich.*
→ In the midfield, es is often optional: *Mich freut (es), dass du kommst.*

**4. Placeholder es (Vorfeld-es)** – only fills position 1 so that the real subject can come later (stylistic, new information at the end):
- *Es wurden viele neue Wohnungen gebaut.* (= Viele neue Wohnungen wurden gebaut.)
- *Es kamen über 300 Menschen zur Versammlung.*
→ The verb agrees with the **real subject** (*wurden … Wohnungen*), and es **disappears** as soon as something else is in position 1: *Im letzten Jahr wurden viele Wohnungen gebaut.*
- Impersonal passive: *Es wird hier viel diskutiert.* → *Hier wird viel diskutiert.*`,
    tr: `Küçük **es** sözcüğünün birkaç görevi vardır. Hangisi olduğunu bilmek, atılıp atılamayacağını gösterir.

**1. Gerçek zamir** (nötr bir ismi karşılar): *Das Haus ist alt. **Es** wurde 1910 gebaut.*

**2. Kişisiz es (zorunlu)** – fiilin biçimsel bir özneye ihtiyacı var:
- hava/zaman: *Es regnet. Es ist spät.*
- kalıplar: ***Es gibt** zu wenig Wohnungen.* (Çok az konut var.) ***Es geht** um … ***Es handelt sich** um … ***Es kommt** darauf **an**.*
→ Bu es her konumda **kalır**: *Heute regnet **es**.*

**3. İlişki es'i (korelat)** – dass-cümlesini veya mastar cümlesini önceden haber verir:
- *Es freut mich, dass du kommst.* / *Es ist wichtig, mehr Grünflächen zu schaffen.*
→ Yan cümle **başa** gelirse es kaybolur: *Dass du kommst, freut mich.*

**4. Yer tutucu es (Vorfeld-es)** – sadece 1. konumu doldurur, gerçek özne sonra gelir:
- *Es wurden viele neue Wohnungen gebaut.* (Çok sayıda yeni konut inşa edildi.)
→ Fiil **gerçek özneye** uyar (*wurden … Wohnungen*); 1. konumda başka bir öğe olunca es **kaybolur**: *Im letzten Jahr wurden viele Wohnungen gebaut.*
- Kişisiz edilgen: *Es wird hier viel diskutiert.* → *Hier wird viel diskutiert.*`,
    bs: `Mala riječ **es** ima više zadataka. Kad znate koji je, znate i da li se može izostaviti.

**1. Prava zamjenica** (zamjenjuje imenicu srednjeg roda): *Das Haus ist alt. **Es** wurde 1910 gebaut.*

**2. Bezlično es (obavezno)** – glagol treba formalni subjekat (u bosanskom ga nema: *kiša pada, ima premalo stanova*):
- vrijeme/čas: *Es regnet. Es ist spät.*
- izrazi: ***Es gibt** zu wenig Wohnungen.* (Ima premalo stanova.) ***Es geht** um … ***Es handelt sich** um … ***Es kommt** darauf **an**.*
→ Ovo es **ostaje** na svakom mjestu: *Heute regnet **es**.*

**3. Korelat es** – najavljuje dass-rečenicu ili infinitivnu rečenicu:
- *Es freut mich, dass du kommst.* / *Es ist wichtig, mehr Grünflächen zu schaffen.*
→ Ako zavisna rečenica dođe **prva**, es nestaje: *Dass du kommst, freut mich.*

**4. Es kao čuvar mjesta (Vorfeld-es)** – samo popunjava prvo mjesto, pravi subjekat dolazi kasnije:
- *Es wurden viele neue Wohnungen gebaut.* (Izgrađeno je mnogo novih stanova.)
→ Glagol se slaže s **pravim subjektom** (*wurden … Wohnungen*); čim je nešto drugo na prvom mjestu, es **nestaje**: *Im letzten Jahr wurden viele Wohnungen gebaut.*
- Bezlični pasiv: *Es wird hier viel diskutiert.* → *Hier wird viel diskutiert.*`,
  },
  rules: [
    [t3('Es gibt / Es geht um / Es handelt sich um'), 'impersonal es – always stays // kişisiz es – her zaman kalır // bezlično es – uvijek ostaje',
     [['In vielen Großstädten gibt es zu wenig bezahlbare Wohnungen.', "In many big cities there are too few affordable flats. // Birçok büyük şehirde yeterince uygun fiyatlı konut yok. // U mnogim velikim gradovima ima premalo pristupačnih stanova."]]],
    [t3('Es freut mich, dass … / Dass …, freut mich.'), 'correlate es – disappears when the clause comes first // korelat es – yan cümle başa gelince kaybolur // korelat es – nestaje kad rečenica dođe prva',
     [['Es ist erfreulich, dass die Stadt mehr Radwege plant.', "It is pleasing that the city is planning more cycle paths. // Şehrin daha fazla bisiklet yolu planlaması sevindirici. // Drago je što grad planira više biciklističkih staza."]]],
    [t3('Es wurden … gebaut. / Es kamen …'), 'placeholder es – verb agrees with the real subject // yer tutucu es – fiil gerçek özneye uyar // es kao čuvar mjesta – glagol se slaže s pravim subjektom',
     [['Es wurden im letzten Jahr über hundert Bäume gepflanzt.', "Over a hundred trees were planted last year. // Geçen yıl yüzden fazla ağaç dikildi. // Prošle godine je posađeno preko sto stabala."]]],
  ],
  mist: [
    ['Im letzten Jahr wurden es viele Wohnungen gebaut.', 'Im letzten Jahr wurden viele Wohnungen gebaut.', 'Placeholder es only in position 1. // Yer tutucu es yalnızca 1. konumda. // Es kao čuvar mjesta samo na prvom mjestu.'],
    ['Heute regnet.', 'Heute regnet es.', 'Impersonal es is obligatory. // Kişisiz es zorunludur. // Bezlično es je obavezno.'],
    ['Es wurde viele Wohnungen gebaut.', 'Es wurden viele Wohnungen gebaut.', 'Verb agrees with Wohnungen (plural). // Fiil Wohnungen\'a (çoğul) uyar. // Glagol se slaže s Wohnungen (množina).'],
  ],
  x: [
    K('word_categorization', [['es bleibt', ['Heute regnet es.', 'In der Stadt gibt es viele Parks.', 'Jetzt geht es um die Kosten.']], ['es fällt weg', ['Dass du kommst, freut mich.', 'Gestern wurden viele Bäume gepflanzt.']]]),
    Z('fill_blank', '___ wurden viele neue Radwege gebaut.', [['Es', ['Es', 'Sie', 'Das']]]),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['In der Altstadt gibt es keine Parkplätze.', 'In der Altstadt gibt keine Parkplätze.', 'In der Altstadt es gibt keine Parkplätze.'], 0),
    I('sentence_transformation', 'Beginnen Sie mit „Gestern“: Es kamen viele Bürger zur Versammlung.', ['Gestern kamen viele Bürger zur Versammlung.']),
  ],
  rel: ['de-g-es-gibt', 'de-g-correlates-darauf-dass', 'de-g-word-order-midfield', 'de-g-vorfeld-emphasis'],
},
];
