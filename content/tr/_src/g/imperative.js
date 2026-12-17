const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-imperative', cat: 'verbs',
  t: 'The imperative: Gel! Gelin! Gelme! // Der Imperativ: Gel! Gelin! Gelme! // Imperativ: Gel! Gelin! Gelme!', tr: 'Emir kipi',
  e: {
    en: `## Commands and requests

| | positive | negative |
|---|---|---|
| sen (you, informal) | **gel!** | **gel-me!** |
| siz (you, plural/polite) | **gel-in!** | **gel-me-yin!** |
| very formal / signs | **gel-iniz** | **gel-me-yiniz** |

### sen = the bare stem
*Bak! Dinle! Otur! Oku! Yaz!* – the infinitive without -mAk.

### siz = stem + -(y)In
Four-way harmony; after a vowel -yIn: *bakın, dinleyin, oturun, okuyun, yazın*.

### Negative = stem + -mA (+ -yIn)
*Bakma! Bakmayın! Unutma! Unutmayın! Korkma!* The stress falls on the syllable **before** -mA: GELme, UNUTma.

### Sound changes
- *git → gidin, et → edin* (t → d before a vowel): *Tekrar edin! Dikkat edin!*
- *ye → yiyin, de → deyin*.

### Being polite
The bare stem can sound brusque to strangers. Use **-(y)In** + **lütfen** with adults you don't know: *Bakar mısınız?* (Excuse me – waiter) and *-(y)Abilir misiniz?* (could you … – A2) are even softer.

### Common fixed imperatives
*Buyurun!* (Here you are / Come in / Please) – *Kolay gelsin!* – *Geçmiş olsun!* – *Bak!* (Look!) – *Dur!* (Stop!) – *Hadi!* (Come on!)`,
    de: `## Befehle und Bitten

| | bejaht | verneint |
|---|---|---|
| sen (du) | **gel!** | **gel-me!** |
| siz (ihr / Sie) | **gel-in!** | **gel-me-yin!** |
| sehr förmlich / Schilder | **gel-iniz** | **gel-me-yiniz** |

### sen = reiner Stamm
*Bak! Dinle! Otur! Oku!*

### siz = Stamm + -(y)In
*bakın, dinleyin, oturun, okuyun.*

### Verneint = Stamm + -mA (+ -yIn)
*Bakma! Bakmayın! Unutma!* Betonung vor -mA: GELme.

### Lautwechsel
*git → gidin, et → edin, ye → yiyin.*

### Höflichkeit
Bei Fremden **-(y)In + lütfen** verwenden; noch höflicher: *Bakar mısınız?*

### Feste Formen
*Buyurun! Kolay gelsin! Geçmiş olsun! Dur! Hadi!*`,
    bs: `## Naredbe i molbe

| | potvrdno | odrično |
|---|---|---|
| sen (ti) | **gel!** | **gel-me!** |
| siz (vi / Vi) | **gel-in!** | **gel-me-yin!** |
| vrlo formalno / natpisi | **gel-iniz** | **gel-me-yiniz** |

### sen = čista osnova
*Bak! Dinle! Otur! Oku!* (Gledaj! Slušaj! Sjedi! Čitaj!)

### siz = osnova + -(y)In
*bakın, dinleyin, oturun, okuyun.*

### Odrično = osnova + -mA (+ -yIn)
*Bakma! Bakmayın! Unutma!* – kao bosansko „nemoj“ / „ne + imperativ“. Naglasak ispred -mA: GELme.

### Glasovne promjene
*git → gidin, et → edin, ye → yiyin.*

### Pristojnost
S nepoznatima koristi **-(y)In + lütfen**; još pristojnije: *Bakar mısınız?*

### Ustaljeni oblici
*Buyurun!* (Izvolite!) *Kolay gelsin! Geçmiş olsun! Dur! Hadi!* (Hajde!)`,
  },
  rules: [
    ['sen and siz // sen und siz // sen i siz', 'Stem / stem + -(y)In. // Stamm / Stamm + -(y)In. // Osnova / osnova + -(y)In.', [
      ['Otur! – Oturun!', 'Sit down! // Setz dich! – Setzen Sie sich! // Sjedi! – Sjednite!'],
    ]],
    ['Negative // Verneinung // Odricanje', 'Stem + -mA / -mAyIn. // Stamm + -mA / -mAyIn. // Osnova + -mA / -mAyIn.', [
      ['Gitme! – Gitmeyin!', 'Don\'t go! // Geh nicht! – Gehen Sie nicht! // Ne idi! – Ne idite!'],
    ]],
  ],
  mist: [
    ['Gelmek!', 'Gel!', 'Drop -mAk. // -mAk weglassen. // Ukloni -mAk.'],
    ['Gitin!', 'Gidin!', 't → d before a vowel. // t → d vor Vokal. // t → d ispred vokala.'],
    ['Değil gel!', 'Gelme!', 'Negative with -mA. // Verneinung mit -mA. // Odricanje s -mA.'],
    ['Okuyın!', 'Okuyun!', 'Harmony: o/u → -(y)un. // Harmonie: o/u → -(y)un. // Harmonija: o/u → -(y)un.'],
  ],
  x: [
    M('word_matching', [['beklemek', 'Bekleyin!'], ['gitmek', 'Gidin!'], ['yazmak', 'Yazın!'], ['görmek', 'Görün!']], { i: 'Match infinitive and siz-imperative. // Ordne Infinitiv und siz-Imperativ zu. // Spoji infinitiv i siz-imperativ.' }),
    Z('affix_exercise', 'Kork___! (sen, negative) · Dinle___! (siz)', ['ma :: ma,me,mayın', 'yin :: yin,in,yın']),
    I('translate_sentence', 'Translate (polite): Please wait here. // Übersetze (höflich): Bitte warten Sie hier. // Prevedi (pristojno): Molim vas, čekajte ovdje.', 'Lütfen burada bekleyin.|Burada bekleyin, lütfen.|Lütfen burada bekleyiniz.'),
  ],
  rel: 'verb-negation-me infinitive-mek vowel-harmony-four-way optative',
};
