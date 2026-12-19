const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-zorunda-obligation', level: 'A2', cat: 'modality',
  t: 'Have to: -mAk zorunda (gitmek zorundayım) // Müssen: -mAk zorunda (gitmek zorundayım) // Morati: -mAk zorunda (gitmek zorundayım)', tr: 'Zorunluluk: -mAk zorunda',
  e: {
    en: `## "I have to work on Saturday"

**zorunda** means *obliged, forced*. Put the **infinitive** in front of it and add the personal endings of the copula:

| | |
|---|---|
| ben | çalışmak **zorundayım** – I have to work |
| sen | çalışmak **zorundasın** |
| o | çalışmak **zorunda** |
| biz | çalışmak **zorundayız** |
| siz | çalışmak **zorundasınız** |
| onlar | çalışmak **zorundalar** / zorunda |

### Negative = "don't have to"
**zorunda değilim** – *I don't have to* (it is not necessary):
> Cumartesi gelmek **zorunda değilsiniz**. – You don't have to come on Saturday.

⚠ This is different from *mustn't*: *Gelmemelisiniz* = You mustn't / shouldn't come.

### Past and question
*Dün geç saate kadar çalışmak **zorundaydım**.* – I had to work late yesterday.
*Rapor yazmak **zorunda mıyız**?* – Do we have to write a report?

### -mAk zorunda vs. -mAlI vs. lazım
- **zorunda**: obligation from outside (rules, boss, law) – *Kart basmak zorundayız.*
- **-mAlI**: advice or what you think is right – *Daha çok dinlenmelisin.*
- **-mAm lazım / gerek**: practical need – *Fotokopi çekmem lazım.*`,
    de: `## „Ich muss am Samstag arbeiten“

**zorunda** = gezwungen, verpflichtet. Infinitiv + **zorunda** + Personalendung:
*çalışmak zorundayım, zorundasın, zorunda, zorundayız, zorundasınız, zorundalar*.

### Verneinung = „nicht müssen“
**zorunda değilim** – ich muss nicht:
> Cumartesi gelmek zorunda değilsiniz. – Sie müssen am Samstag nicht kommen.

⚠ Anders als *nicht dürfen*: *Gelmemelisiniz* = Sie sollten/dürfen nicht kommen.

### Vergangenheit und Frage
*Dün geç saate kadar çalışmak zorundaydım.* – Ich musste gestern lange arbeiten.
*Rapor yazmak zorunda mıyız?* – Müssen wir einen Bericht schreiben?

### zorunda – -mAlI – lazım
**zorunda** = Pflicht von außen (Regeln, Chef); **-mAlI** = Rat/Meinung; **-mAm lazım** = praktischer Bedarf.`,
    bs: `## „Moram raditi u subotu“

**zorunda** = primoran, obavezan. Infinitiv + **zorunda** + lični nastavak:
*çalışmak zorundayım, zorundasın, zorunda, zorundayız, zorundasınız, zorundalar*.

### Odrično = „ne moram“
**zorunda değilim** – nisam obavezan, ne moram:
> Cumartesi gelmek zorunda değilsiniz. – Ne morate doći u subotu.

⚠ Različito od *ne smijete*: *Gelmemelisiniz* = Ne biste trebali / ne smijete doći.

### Prošlost i pitanje
*Dün geç saate kadar çalışmak zorundaydım.* – Jučer sam morao raditi do kasno.
*Rapor yazmak zorunda mıyız?* – Moramo li pisati izvještaj?

### zorunda – -mAlI – lazım
**zorunda** = obaveza izvana (pravila, šef, zakon); **-mAlI** = savjet/mišljenje; **-mAm lazım** = praktična potreba.`,
  },
  rules: [
    ['Form // Bildung // Tvorba', 'infinitive + zorunda + copula ending (-yIm, -sIn, –, -yIz, -sInIz, -lAr). // Infinitiv + zorunda + Kopula. // infinitiv + zorunda + kopula.', [
      ['Bu formu doldurmak zorundasınız.', 'You have to fill in this form. // Sie müssen dieses Formular ausfüllen. // Morate popuniti ovaj obrazac.'],
      ['Yarın erken kalkmak zorundayız.', 'We have to get up early tomorrow. // Wir müssen morgen früh aufstehen. // Sutra moramo rano ustati.'],
    ]],
    ['Don\'t have to // nicht müssen // ne morati', 'zorunda değil + person. // zorunda değil + Person. // zorunda değil + lice.', [
      ['Kravat takmak zorunda değilsin.', 'You don\'t have to wear a tie. // Du musst keine Krawatte tragen. // Ne moraš nositi kravatu.'],
      ['Geçen hafta fazla mesai yapmak zorundaydık.', 'Last week we had to work overtime. // Letzte Woche mussten wir Überstunden machen. // Prošle sedmice smo morali raditi prekovremeno.'],
    ]],
  ],
  mist: [
    ['Gitmek zorundım.', 'Gitmek zorundayım.', 'Buffer y after the vowel a. // Bindelaut y nach a. // Spojno y iza a.'],
    ['Gitmeye zorundayım.', 'Gitmek zorundayım.', 'Use the plain infinitive -mAk. // Einfacher Infinitiv. // Obični infinitiv.'],
    ['Gelmek zorunda değilsiniz. (= mustn\'t)', 'Gelmemelisiniz.', 'zorunda değil = don\'t have to; mustn\'t = -mAmAlI. // nicht müssen ≠ nicht dürfen. // ne morati ≠ ne smjeti.'],
  ],
  x: [
    Z('affix_exercise', 'Ben bugün rapor yazmak zorunda___. · Siz kart basmak zorunda___. · Biz cumartesi gelmek zorunda değil___.', ['yım :: yım,ım,sın', 'sınız :: sınız,sınız mı,ız', 'iz :: iz,im,siniz']),
    C('correct_sentence_selection', 'You don\'t have to come to the meeting. // Du musst nicht zur Besprechung kommen. // Ne moraš doći na sastanak.', ['Toplantıya gelmek zorunda değilsin.', 'Toplantıya gelmemelisin.', 'Toplantıya gelmek zorunda değilim mi.'], 0),
    I('translate_sentence', 'Translate: I had to work on Sunday. // Übersetze: Ich musste am Sonntag arbeiten. // Prevedi: Morao sam raditi u nedjelju.', 'Pazar günü çalışmak zorundaydım.|Pazar çalışmak zorundaydım.|Pazar günü çalışmak zorunda kaldım.'),
  ],
  rel: 'necessitative-meli need-gerek-lazim infinitive-mek past-copula',
};
