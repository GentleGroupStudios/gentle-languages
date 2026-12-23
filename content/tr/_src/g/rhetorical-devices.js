const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-rhetorical-devices', level: 'C1', cat: 'style',
  t: 'Rhetorical devices in speeches and columns // Rhetorische Mittel in Reden und Kolumnen // Retorička sredstva u govorima i kolumnama', tr: 'Hitabette söz sanatları',
  e: {
    en: `## The speaker's toolbox
| device | Turkish term | example |
|---|---|---|
| direct address | nida / hitap | *Ey gençler! Sevgili arkadaşlar!* |
| repetition / anaphora | tekrir | *Bu şehir bizim. Bu sokaklar bizim. Bu gelecek bizim.* |
| rhetorical question | istifham | *Bunu hak ediyor muyuz? Elbette hayır!* |
| rule of three | üçleme | *bilgiyle, emekle ve sabırla* |
| antithesis | tezat | *Dün umutsuzduk, bugün umutluyuz.* |
| climax / gradation | derecelendirme (tedric) | *Önce bir mahalle, sonra bir şehir, sonra bütün bir ülke.* |
| inclusive "we" | – | *Hep birlikte başaracağız.* |

## Grammar that carries rhetoric
- **-AlIm / -sIn** (let us / let it): *Elele verelim! Bu karanlık son bulsun!*
- **-DIr** for solemn certainty: *Gelecek gençlerindir.*
- **parallel structures** with the same suffix: *okuyan, düşünen, sorgulayan bir gençlik*
- **ki** for dramatic continuation: *Öyle bir gün gelecek ki…*
- **inverted order** for emotional punch: *Unutmayacağız bu günü!*

## Restraint
In formal reports these devices sound manipulative. Use them in speeches, opinion columns, campaign texts – and recognise them when you are being persuaded.`,
    de: `## Werkzeugkasten
- **Anrede (nida/hitap):** *Ey gençler! Sevgili arkadaşlar!*
- **Wiederholung/Anapher (tekrir):** *Bu şehir bizim. Bu sokaklar bizim.*
- **rhetorische Frage (istifham):** *Bunu hak ediyor muyuz? Elbette hayır!*
- **Dreierfigur (üçleme):** *bilgiyle, emekle ve sabırla*
- **Antithese (tezat):** *Dün umutsuzduk, bugün umutluyuz.*
- **Klimax (derecelendirme):** *Önce bir mahalle, sonra bir şehir…*
- **inklusives „wir“**

## Grammatik der Rhetorik
-AlIm / -sIn (*Elele verelim!*), feierliches -DIr (*Gelecek gençlerindir*), Parallelismen mit gleichen Suffixen, *ki* (*Öyle bir gün gelecek ki…*), Inversion (*Unutmayacağız bu günü!*).

## Maß halten
In Berichten wirkt das manipulativ; in Reden, Kolumnen und Kampagnen passend – und man sollte es erkennen, wenn man überzeugt werden soll.`,
    bs: `## Govornikov alat
- **obraćanje (nida/hitap):** *Ey gençler! Sevgili arkadaşlar!*
- **ponavljanje/anafora (tekrir):** *Bu şehir bizim. Bu sokaklar bizim.*
- **retoričko pitanje (istifham):** *Bunu hak ediyor muyuz? Elbette hayır!*
- **pravilo trojke (üçleme):** *bilgiyle, emekle ve sabırla*
- **antiteza (tezat):** *Dün umutsuzduk, bugün umutluyuz.*
- **gradacija (derecelendirme):** *Önce bir mahalle, sonra bir şehir…*
- **inkluzivno „mi“**

## Gramatika retorike
-AlIm / -sIn (*Elele verelim!*), svečano -DIr (*Gelecek gençlerindir*), paralelizmi s istim nastavcima, *ki* (*Öyle bir gün gelecek ki…*), inverzija (*Unutmayacağız bu günü!*).

## Umjerenost
U izvještajima to djeluje manipulativno; u govorima, kolumnama i kampanjama primjereno – i treba ga prepoznati kad vas neko uvjerava.`,
  },
  rules: [
    ['Anaphora + tricolon // Anapher + Dreierfigur // Anafora + trojka', 'X … . X … . X … .', [
      ['Bu okul sizin evinizdi, sizin okulunuzdu, sizin hikâyenizdi.', 'This school was your home, your school, your story. // Diese Schule war euer Zuhause, eure Schule, eure Geschichte. // Ova škola bila je vaš dom, vaša škola, vaša priča.'],
    ]],
    ['Rhetorical question // Rhetorische Frage // Retoričko pitanje', 'Soru + cevap', [
      ['Bu yolu tek başımıza yürüyebilir miydik? Asla!', 'Could we have walked this road alone? Never! // Hätten wir das allein geschafft? Niemals! // Jesmo li mogli sami proći ovaj put? Nikada!'],
    ]],
    ['Appeal // Appell // Poziv', 'V-AlIm / V-sIn', [
      ['Gelin, bu parkı birlikte yeniden yeşertelim!', 'Come, let\'s make this park green again together! // Lasst uns den Park wieder begrünen! // Hajde da zajedno ponovo ozelenimo ovaj park!'],
    ]],
  ],
  mist: [
    ['(project report) Ey değerli yöneticiler! Bütçeyi hak etmiyor muyuz?', 'Projenin ek bütçeye ihtiyaç duyduğu değerlendirilmektedir.', 'Rhetorical devices are out of place in reports. // In Berichten unpassend. // U izvještajima neprimjereno.'],
    ['Bilgiyle, emekle, sabırla, cesaretle, umutla, sevgiyle…', 'Bilgiyle, emekle ve sabırla…', 'Three items are memorable; six are a list. // Drei statt sechs. // Tri umjesto šest.'],
  ],
  x: [
    M('word_matching', [['tekrir', 'repetition // Wiederholung // ponavljanje'], ['istifham', 'rhetorical question // rhetorische Frage // retoričko pitanje'], ['üçleme', 'rule of three // Dreierfigur // trojka'], ['tezat', 'antithesis // Antithese // antiteza'], ['nida', 'exclamation / address // Ausruf // uzvik']]),
    K('word_categorization', [['istifham', ['Bunu kim isterdi?', 'Susacak mıyız?']], ['tekrir', ['Bu şehir bizim, bu sokaklar bizim.', 'Okuyacağız, okuyacağız, yine okuyacağız.']], ['tezat', ['Dün karanlık, bugün aydınlık.', 'Az söz, çok iş.']]]),
    I('sentence_transformation', 'Turn into an appeal (-AlIm): Bu sorunu birlikte çözmeliyiz. → Bu sorunu birlikte … // Appell. // Poziv.', 'Bu sorunu birlikte çözelim!|Bu sorunu birlikte çözelim.'),
    Z('fill_blank', 'Öyle bir gün gelecek ___, bu parkta çocuklarımız yeniden oynayacak.', ['ki :: ki,de,mi']),
    C('correct_sentence_selection', 'Which sentence uses a tricolon? // Welcher Satz hat eine Dreierfigur? // Koja rečenica ima trojku?', ['Bu başarıyı bilgiyle, emekle ve sabırla kazandık.', 'Bu başarıyı kazandık.', 'Bu başarıyı çok çalışarak kazandık.'], 0),
  ],
  rel: 'casina-cesine stylistic-word-order emphasis-particles imperative third-person-imperative-sin optative',
};
