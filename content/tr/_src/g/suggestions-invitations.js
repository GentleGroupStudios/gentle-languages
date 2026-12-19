const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-suggestions-invitations', level: 'A2', cat: 'communication',
  t: 'Suggestions and invitations: -AlIm mI?, ister misin?, -sAnA, Hadi …-AlIm! // Vorschläge und Einladungen: -AlIm mI?, ister misin?, -sAnA, Hadi …-AlIm! // Prijedlozi i pozivi: -AlIm mI?, ister misin?, -sAnA, Hadi …-AlIm!', tr: 'Öneri ve davet kalıpları',
  e: {
    en: `## Let's…? Would you like to…?

### 1. Shall we…? – -(y)AlIm mI?
The 1st-person plural optative (*gidelim* – let's go) plus the question particle **mI**:
> Sinemaya **gidelim mi?** – Shall we go to the cinema?
> Bir kahve **içelim mi?** – Shall we have a coffee?

Without a question it is a direct proposal: **Hadi** dışarı çık**alım**! – Come on, let's go out!

### 2. Would you like to…? – -mAk ister misin/misiniz?
> Bizimle yemeğe **gelmek ister misin?** – Would you like to come to dinner with us?
> Çay **ister misiniz?** – Would you like some tea?

### 3. Why don't you…? – -sAnA / -sAnIzA (informal, friendly)
> Bize gel**sene**! – Why don't you come over!
> Otur**sanıza**! – Do sit down!

### 4. Other polite formulas
- **…-mAyA ne dersin?** – What do you say to…? *Pazar günü pikniğe gitmeye ne dersin?*
- **Neden olmasın?** – Why not?
- **…-sAk nasıl olur?** – How about if we…? *Cumartesi buluşsak nasıl olur?*

### Answering
| accept | decline |
|---|---|
| Memnuniyetle! – With pleasure! | Çok isterdim ama… – I'd love to, but… |
| Olur, neden olmasın? | Maalesef müsait değilim. |
| Harika fikir! | Başka zaman olur mu? – Another time? |

When declining, Turks usually give a reason and thank the person: *Davetin için çok teşekkürler, ama o gün işim var.*`,
    de: `## Wollen wir …? Möchtest du …?

### 1. Sollen wir …? – -(y)AlIm mI?
> Sinemaya **gidelim mi?** – Sollen wir ins Kino gehen?
Ohne Frage: **Hadi** dışarı çık**alım**! – Komm, lass uns rausgehen!

### 2. Möchtest du …? – -mAk ister misin/misiniz?
> Bizimle yemeğe **gelmek ister misin?** – Möchtest du mit uns essen kommen?

### 3. Komm doch …! – -sAnA / -sAnIzA (umgangssprachlich)
> Bize gel**sene**! – Komm doch zu uns! · Otur**sanıza**! – Setzen Sie sich doch!

### 4. Weitere Formeln
**…-mAyA ne dersin?** – Was hältst du davon, …? · **…-sAk nasıl olur?** – Wie wäre es, wenn wir …? · **Neden olmasın?** – Warum nicht?

### Antworten
Zusagen: *Memnuniyetle! · Olur! · Harika fikir!*
Absagen: *Çok isterdim ama… · Maalesef müsait değilim. · Başka zaman olur mu?*`,
    bs: `## Hoćemo li…? Želiš li…?

### 1. Hoćemo li…? – -(y)AlIm mI?
> Sinemaya **gidelim mi?** – Hoćemo li u kino?
Bez pitanja: **Hadi** dışarı çık**alım**! – Hajde da izađemo!

### 2. Želiš li…? – -mAk ister misin/misiniz?
> Bizimle yemeğe **gelmek ister misin?** – Želiš li doći s nama na večeru?

### 3. Ma dođi…! – -sAnA / -sAnIzA (razgovorno)
> Bize gel**sene**! – Ma dođi kod nas! · Otur**sanıza**! – Ma sjedite!

### 4. Druge formule
**…-mAyA ne dersin?** – Šta kažeš na…? · **…-sAk nasıl olur?** – Kako bi bilo da…? · **Neden olmasın?** – Zašto da ne?

### Odgovori
Prihvatanje: *Memnuniyetle! · Olur! · Harika fikir!*
Odbijanje: *Çok isterdim ama… · Maalesef müsait değilim. · Başka zaman olur mu?*`,
  },
  rules: [
    ['-(y)AlIm mI? // -(y)AlIm mI? // -(y)AlIm mI?', 'Optative 1st plural + mI = "shall we?". // Optativ 1. Pl. + mI. // Optativ 1. l. mn. + mI.', [
      ['Yarın denize gidelim mi?', 'Shall we go to the sea tomorrow? // Sollen wir morgen ans Meer fahren? // Hoćemo li sutra na more?'],
      ['Hadi, bir şeyler yiyelim!', 'Come on, let\'s eat something! // Komm, lass uns was essen! // Hajde, da nešto pojedemo!'],
    ]],
    ['ister misin? / -sAnA // ister misin? / -sAnA // ister misin? / -sAnA', 'Polite offer vs. friendly push. // Höfliches Angebot vs. freundliche Aufforderung. // Pristojna ponuda i prijateljski poticaj.', [
      ['Bu akşam bize gelmek ister misiniz?', 'Would you like to come to us tonight? // Möchten Sie heute Abend zu uns kommen? // Želite li večeras doći kod nas?'],
      ['Biraz daha kalsana!', 'Why don\'t you stay a bit longer! // Bleib doch noch ein bisschen! // Ma ostani još malo!'],
    ]],
  ],
  mist: [
    ['Sinemaya gidiyor muyuz? (as a suggestion)', 'Sinemaya gidelim mi?', 'Use the optative for suggestions. // Optativ für Vorschläge. // Optativ za prijedloge.'],
    ['Gelmeyi ister misin?', 'Gelmek ister misin?', 'istemek takes the plain infinitive. // istemek + Infinitiv. // istemek + infinitiv.'],
    ['Otursana! (to a stranger)', 'Oturun lütfen. / Buyurun, oturun.', '-sAnA is very informal. // sehr umgangssprachlich. // vrlo razgovorno.'],
  ],
  x: [
    Z('affix_exercise', 'Bu akşam pizza ye___ mi? · Hafta sonu bize gel___! (friendly)', ['yelim :: yelim,yalım,yeceğiz', 'sene :: sene,sana,sin']),
    C('appropriate_response', 'Cumartesi kahvaltıya gelmek ister misin?', ['Memnuniyetle! Saat kaçta?', 'Afiyet olsun!', 'Geçmiş olsun!'], 0),
    I('sentence_transformation', 'Make it a suggestion with -AlIm mI: Parka gidiyoruz. → … // Als Vorschlag. // Kao prijedlog.', 'Parka gidelim mi?'),
  ],
  rel: 'optative imperative-polite polite-requests',
};
