const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-since-dir-beri', level: 'A2', cat: 'time-expressions',
  t: 'For and since: -DIr and -DAn beri (iki gündür, dünden beri) // Seit: -DIr und -DAn beri (iki gündür, dünden beri) // Od i već: -DIr i -DAn beri (iki gündür, dünden beri)', tr: 'Süre: -DIr ve -DAn beri',
  e: {
    en: `## "I've had a headache for two days"

English uses the present perfect (*I have had*). Turkish uses the **present continuous** (or the present of *var*) plus a time expression – because the situation is still going on.

### 1. For (a period): -DIr
Add **-DIr** (dır/dir/dur/dür, tır/tir/tur/tür) to the length of time:

| | |
|---|---|
| iki gün**dür** | for two days |
| bir hafta**dır** | for a week |
| üç ay**dır** | for three months |
| yıllar**dır** | for years |
| uzun zaman**dır** | for a long time |

> **İki gündür** başım ağrıyor. – I've had a headache for two days.
> Türkiye'de **beş yıldır** yaşıyorum. – I've been living in Türkiye for five years.

### 2. Since (a point in time): -DAn beri
Put the starting point into the **ablative** and add **beri**:

| | |
|---|---|
| dün**den beri** | since yesterday |
| sabah**tan beri** | since the morning |
| pazartesi**den beri** | since Monday |
| 2020**'den beri** | since 2020 |
| çocukluğum**dan beri** | since my childhood |

> **Dünden beri** ateşim var. – I've had a temperature since yesterday.

### Asking
**Ne zamandır?** / **Ne zamandan beri?** – For how long? / Since when?
> Ne zamandır öksürüyorsunuz? – How long have you been coughing?

### Negative: "not … for"
*İki gündür bir şey yemedim.* – I haven't eaten anything for two days. (Here the past tense is normal.)`,
    de: `## „Ich habe seit zwei Tagen Kopfschmerzen“

Wie im Deutschen steht im Türkischen das **Präsens** (Verlaufsform), weil die Situation noch andauert – nicht wie im Englischen das Perfekt.

### 1. Seit + Zeitraum: -DIr
*iki gündür* (seit zwei Tagen), *bir haftadır* (seit einer Woche), *üç aydır* (seit drei Monaten), *yıllardır* (seit Jahren).
> İki gündür başım ağrıyor. – Ich habe seit zwei Tagen Kopfschmerzen.

### 2. Seit + Zeitpunkt: -DAn beri
Startpunkt im **Ablativ** + **beri**: *dünden beri* (seit gestern), *sabahtan beri* (seit heute Morgen), *pazartesiden beri* (seit Montag), *2020'den beri* (seit 2020).
> Dünden beri ateşim var. – Ich habe seit gestern Fieber.

### Fragen
**Ne zamandır? / Ne zamandan beri?** – Seit wann?
> Ne zamandır öksürüyorsunuz? – Seit wann husten Sie?

### Verneinung
*İki gündür bir şey yemedim.* – Ich habe seit zwei Tagen nichts gegessen. (Hier Vergangenheit.)`,
    bs: `## „Već dva dana me boli glava“

Kao i u bosanskom, turski koristi **sadašnje vrijeme** (trajni oblik), jer situacija još traje.

### 1. Već + period: -DIr
*iki gündür* (već dva dana), *bir haftadır* (već sedmicu), *üç aydır* (već tri mjeseca), *yıllardır* (godinama).
> İki gündür başım ağrıyor. – Već dva dana me boli glava.

### 2. Od + trenutak: -DAn beri
Početna tačka u **ablativu** + **beri**: *dünden beri* (od jučer), *sabahtan beri* (od jutros), *pazartesiden beri* (od ponedjeljka), *2020'den beri* (od 2020.).
> Dünden beri ateşim var. – Od jučer imam temperaturu.

### Pitanja
**Ne zamandır? / Ne zamandan beri?** – Koliko dugo? / Od kada?
> Ne zamandır öksürüyorsunuz? – Koliko dugo kašljete?

### Odrično
*İki gündür bir şey yemedim.* – Već dva dana ništa nisam jeo. (Ovdje prošlo vrijeme.)`,
  },
  rules: [
    ['-DIr = for + period // -DIr = seit + Zeitraum // -DIr = već + period', 'Four-way harmony; t after voiceless consonants (üç aydır, bir saattir). // Vierfache Harmonie; t nach stimmlosen Konsonanten. // Četverostruka harmonija; t iza bezvučnih suglasnika.', [
      ['Bir saattir seni bekliyorum!', 'I\'ve been waiting for you for an hour! // Ich warte seit einer Stunde auf dich! // Čekam te već sat vremena!'],
      ['On yıldır Almanya\'da yaşıyor.', 'He has been living in Germany for ten years. // Er lebt seit zehn Jahren in Deutschland. // Već deset godina živi u Njemačkoj.'],
    ]],
    ['-DAn beri = since + point // -DAn beri = seit + Zeitpunkt // -DAn beri = od + trenutak', 'Ablative + beri. // Ablativ + beri. // Ablativ + beri.', [
      ['Geçen haftadan beri spor yapıyorum.', 'I\'ve been doing sport since last week. // Ich treibe seit letzter Woche Sport. // Od prošle sedmice se bavim sportom.'],
      ['Ne zamandan beri Türkçe öğreniyorsun?', 'Since when have you been learning Turkish? // Seit wann lernst du Türkisch? // Od kada učiš turski?'],
    ]],
  ],
  mist: [
    ['İki gündür başım ağrıdı.', 'İki gündür başım ağrıyor.', 'Still going on → present continuous. // Dauert an → Präsens. // Još traje → sadašnje vrijeme.'],
    ['dün beri', 'dünden beri', 'beri needs the ablative. // beri verlangt den Ablativ. // beri traži ablativ.'],
    ['üç aydir', 'üç aydır', 'Harmony: ay → -dır. // Harmonie. // Harmonija.'],
  ],
  x: [
    Z('affix_exercise', 'Üç gün___ öksürüyorum. · Sabah___ beri bir şey yemedim. · İki yıl___ burada çalışıyor.', ['dür :: dür,dir,den', 'tan :: tan,dan,tır', 'dır :: dır,dir,dan']),
    C('correct_sentence_selection', 'I\'ve had a fever since yesterday. // Ich habe seit gestern Fieber. // Od jučer imam temperaturu.', ['Dünden beri ateşim var.', 'Dündür ateşim var.', 'Dün beri ateşim vardı.'], 0),
    I('translate_sentence', 'Translate: I have been learning Turkish for a year. // Übersetze: Ich lerne seit einem Jahr Türkisch. // Prevedi: Već godinu dana učim turski.', 'Bir yıldır Türkçe öğreniyorum.|Bir senedir Türkçe öğreniyorum.|Türkçeyi bir yıldır öğreniyorum.'),
  ],
  rel: 'present-continuous ablative-case time-expressions past-tense-di',
};
