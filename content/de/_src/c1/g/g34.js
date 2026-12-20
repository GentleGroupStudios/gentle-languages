const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-verb-prefixes-advanced', cat: 'verbs',
  title: 'Advanced inseparable prefixes: be-, ver-, er-, ent-, zer-, miss- // İleri düzey ayrılmayan önekler // Napredni neodvojivi prefiksi',
  exp: {
    en: `Inseparable prefixes change not only the meaning of a verb but often its **grammar** and its **nuance**. At C1 they are a key tool for precise style.

**1. be- : makes verbs transitive (accusative object)**
- *antworten **auf** die Frage* → *die Frage **be**antworten*
- *Bäume **in** den Garten pflanzen* → *den Garten **be**pflanzen* (the whole garden is affected)
- *über ein Thema sprechen* → *ein Thema **be**sprechen*; *in einem Haus wohnen* → *ein Haus **be**wohnen*
- Often the object is "covered" completely: *die Wand **be**malen, die Kunden **be**liefern*.

**2. er- : result, achieving (often with effort)**
*kämpfen → **er**kämpfen* (win by fighting), *arbeiten → sich etwas **er**arbeiten*, *finden → **er**finden*, *frieren → **er**frieren* (die from cold), *trinken → **er**trinken*.

**3. ent- : removal, separation, beginning**
*decken → **ent**decken* (uncover → discover), *kommen → **ent**kommen* (escape), *laden → **ent**laden*, *spannen → sich **ent**spannen*, *flammen → **ent**flammen* (start burning).

**4. ver- : many meanings**
- wrong: *sich **ver**schreiben, sich **ver**rechnen, sich **ver**laufen*
- change/transform: *ver**bessern**, **ver**einfachen, **ver**deutlichen*
- using up / away: ***ver**brauchen, **ver**schwenden, **ver**reisen*

**5. zer- : destruction into pieces**
*brechen → **zer**brechen, reißen → **zer**reißen, stören → **zer**stören*; figuratively: *ein Thema **zer**reden* (talk something to death).

**6. miss- : wrong, failed, negative**
***miss**verstehen, **miss**achten, **miss**lingen, **miss**trauen, **miss**brauchen*.
Note: *missverstehen* – Partizip *missverstanden* (no ge-).

**Grammar reminder**: inseparable prefixes are **unstressed**, never split off, and form the Partizip II **without ge-**: *beantwortet, erkämpft, entdeckt, zerstört, missachtet*.`,
    tr: `Ayrılmayan önekler fiilin yalnızca anlamını değil, çoğu zaman **dilbilgisini** ve **nüansını** da değiştirir.

**1. be-**: fiili geçişli yapar (akuzatif nesne): *auf die Frage antworten* → *die Frage beantworten*; *Bäume in den Garten pflanzen* → *den Garten bepflanzen* (bahçenin tamamı).
**2. er-**: sonuç, çabayla elde etme: *erkämpfen* (savaşarak kazanmak), *erfrieren* (donarak ölmek), *ertrinken*.
**3. ent-**: uzaklaştırma, ayrılma, başlama: *entdecken* (keşfetmek), *entkommen* (kaçmak), *sich entspannen*.
**4. ver-**: yanlış (*sich verschreiben, sich verrechnen*), dönüşüm (*verbessern, vereinfachen*), tüketme (*verbrauchen, verschwenden*).
**5. zer-**: parçalara ayırma: *zerbrechen, zerreißen, zerstören*; mecazi: *ein Thema zerreden* (bir konuyu konuşa konuşa tüketmek).
**6. miss-**: yanlış, başarısız: *missverstehen, missachten, misslingen, misstrauen*.

**Dilbilgisi**: ayrılmayan önekler vurgusuzdur, ayrılmaz ve Partizip II'yi **ge- olmadan** kurar: *beantwortet, entdeckt, zerstört, missverstanden*.`,
    bs: `Neodvojivi prefiksi mijenjaju ne samo značenje glagola nego često i njegovu **gramatiku** i **nijansu**.

**1. be-**: čini glagol prelaznim (akuzativni objekat): *auf die Frage antworten* → *die Frage beantworten*; *Bäume in den Garten pflanzen* → *den Garten bepflanzen* (cijela bašta).
**2. er-**: rezultat, postizanje trudom: *erkämpfen* (izboriti), *erfrieren* (smrznuti se do smrti), *ertrinken*.
**3. ent-**: uklanjanje, odvajanje, početak: *entdecken* (otkriti), *entkommen* (pobjeći), *sich entspannen*.
**4. ver-**: pogrešno (*sich verschreiben, sich verrechnen*), promjena (*verbessern, vereinfachen*), trošenje (*verbrauchen, verschwenden*).
**5. zer-**: razbijanje na komade: *zerbrechen, zerreißen, zerstören*; preneseno: *ein Thema zerreden* (raspričati temu do besmisla).
**6. miss-**: pogrešno, neuspješno: *missverstehen, missachten, misslingen, misstrauen*.

**Gramatika**: neodvojivi prefiksi su nenaglašeni, ne odvajaju se i grade Partizip II **bez ge-**: *beantwortet, entdeckt, zerstört, missverstanden*.`,
  },
  rules: [
    ['be- + accusative replaces a prepositional object // be- + akuzatif edatlı nesnenin yerini alır // be- + akuzativ zamjenjuje prijedložni objekat',
     'antworten auf → beantworten, sprechen über → besprechen, wohnen in → bewohnen. // … // …',
     [['Bitte beantworten Sie alle Fragen bis Freitag.', 'Please answer all questions by Friday. // Lütfen tüm soruları cumaya kadar yanıtlayın. // Molimo odgovorite na sva pitanja do petka.']]],
    ['No ge- in the participle // Partizipte ge- yok // Bez ge- u participu',
     'entdeckt, erkämpft, zerrissen, missverstanden, verbessert. // … // …',
     [['Die Rechte der Arbeiter wurden mühsam erkämpft.', "Workers' rights were won through hard struggle. // İşçi hakları zorlukla mücadele edilerek kazanıldı. // Radnička prava su mukotrpno izborena."]]],
  ],
  mist: [
    ['Ich beantworte auf deine Frage.', 'Ich beantworte deine Frage. / Ich antworte auf deine Frage.', 'be- verbs take a direct object, no preposition. // be- fiilleri edatsız doğrudan nesne alır. // be- glagoli imaju direktni objekat bez prijedloga.'],
    ['Er hat mich gemissverstanden.', 'Er hat mich missverstanden.', 'No ge- with miss-. // miss- ile ge- yok. // Uz miss- nema ge-.'],
  ],
  x: [
    I('sentence_transformation', 'Mit be-Verb: Wir sprechen morgen über den Vertrag.', ['Wir besprechen morgen den Vertrag.']),
    I('sentence_transformation', 'Mit be-Verb: Sie hat Blumen auf den ganzen Balkon gepflanzt.', ['Sie hat den ganzen Balkon bepflanzt.']),
    K('word_categorization', [['Zerstörung', ['zerbrechen', 'zerreißen', 'zerstören']], ['Fehler / Misslingen', ['missverstehen', 'sich verrechnen', 'misslingen']], ['Erfolg / Ergebnis', ['erkämpfen', 'erarbeiten', 'erreichen']], ['Entfernung / Befreiung', ['entkommen', 'entladen', 'entlasten']]]),
    Z('fill_blank', 'Das Experiment ist leider völlig miss___.', [['lungen', ['lungen', 'gelungen', 'lingt']]]),
  ],
  rel: ['de-g-verb-prefixes', 'de-g-word-formation'],
},
];
