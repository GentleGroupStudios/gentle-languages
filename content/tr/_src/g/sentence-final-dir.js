const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-sentence-final-dir', level: 'B2', cat: 'modality',
  t: 'Sentence-final -DIr: formal statements vs. assumptions // Satzfinales -DIr: formelle Aussage vs. Vermutung // Završno -DIr: formalna izjava vs. pretpostavka', tr: 'bildirme eki -DIr',
  e: {
    en: `## Two jobs of -DIr

### 1. Formal / authoritative statement (written)
Used in news, notices, rules, reports, textbooks, legal texts:
| form | use | example |
|---|---|---|
| noun/adj + -DIr | definition, rule | Sigara içmek **yasaktır**. Ankara başkent**tir**. |
| -mIştIr | completed (report) | Bina 1920'de açıl**mıştır**. |
| -AcAktIr | announcement | Toplantı saat onda başla**yacaktır**. |
| -mAktAdIr | formal present | Başvurular internetten yapıl**maktadır**. |
| -mAlIdIr | obligation, rule | Formlar eksiksiz doldurul**malıdır**. |
| aorist (+ -DIr) | general fact | Seçimler beş yılda bir yapılır. |

In everyday speech these sound stiff: *Giriş bedava. Toplantı onda başlıyor.*

### 2. Assumption / probability (spoken)
About a person or situation you can't see:
- *Ali şimdi evde**dir**.* – Ali is probably at home.
- *Yorul**muşsundur**.* – You must be tired.
- *Çoktan var**mışlardır**.* – They've probably arrived.
- *Annen merak et**miştir**.* – Your mum must be worried.
Clues: a person as subject, *şimdi, çoktan, herhalde, muhtemelen*, 2nd person, conversation.

### Person endings
-DIr follows the person ending: *yorgun-sun-dur, gelmiş-ler-dir* (or *gelmişlerdir*).

### Compare
| fact (report) | assumption (talk) |
|---|---|
| Otobüs saat 8'de kalkmıştır. (official) | Otobüs kalkmıştır. (it has probably gone) |`,
    de: `## Zwei Funktionen von -DIr

**1. Formelle Aussage** (Nachrichten, Aushänge, Regeln, Berichte): *Sigara içmek yasaktır. Bina 1920'de açılmıştır. Toplantı saat onda başlayacaktır. Başvurular internetten yapılmaktadır. Formlar eksiksiz doldurulmalıdır.* – mündlich steif.

**2. Vermutung** (gesprochen, über Personen/Situationen): *Ali şimdi evdedir* (ist wohl zu Hause). *Yorulmuşsundur* (du bist sicher müde). *Çoktan varmışlardır.* Hinweise: Person als Subjekt, *şimdi, çoktan, herhalde*, 2. Person.

-DIr steht nach der Personalendung: *yorgunsundur, gelmişlerdir*.`,
    bs: `## Dvije funkcije -DIr

**1. Formalna izjava** (vijesti, obavještenja, pravila, izvještaji): *Sigara içmek yasaktır. Bina 1920'de açılmıştır. Toplantı saat onda başlayacaktır. Başvurular internetten yapılmaktadır. Formlar eksiksiz doldurulmalıdır.* – u govoru zvuči ukočeno.

**2. Pretpostavka** (govorno, o osobama/situacijama): *Ali şimdi evdedir* (vjerovatno je kod kuće). *Yorulmuşsundur* (sigurno si umoran). *Çoktan varmışlardır.* Znakovi: osoba kao subjekat, *şimdi, çoktan, herhalde*, 2. lice.

-DIr dolazi iza ličnog nastavka: *yorgunsundur, gelmişlerdir*.`,
  },
  rules: [
    ['Formal statement // Formelle Aussage // Formalna izjava', '-mIştIr · -AcAktIr · -mAktAdIr · -mAlIdIr', [
      ['Kimlik kartı yanınızda bulunmalıdır.', 'You must carry your ID card. // Der Ausweis ist mitzuführen. // Lična karta mora biti kod vas.'],
    ]],
    ['Assumption // Vermutung // Pretpostavka', 'evdedir · yorulmuşsundur', [
      ['Bu saatte trafik çok yoğundur, erken çık.', 'Traffic is probably very heavy at this hour; leave early. // Um diese Zeit ist sicher Stau. // U ovo doba je saobraćaj vjerovatno gust, izađi ranije.'],
    ]],
    ['Person + -DIr // Person + -DIr // Lice + -DIr', 'yorgunsundur · gelmişlerdir', [
      ['Siz bu konuyu benden iyi biliyorsunuzdur.', 'You probably know this subject better than I do. // Sie kennen das sicher besser als ich. // Vi ovo vjerovatno znate bolje od mene.'],
    ]],
  ],
  mist: [
    ['Yorgundursun.', 'Yorgunsundur.', 'Person ending first, then -DIr. // Erst Person, dann -DIr. // Prvo lice, pa -DIr.'],
    ['Kafede: "Çay iki liradır, buyurun!" (to a friend)', 'Çay iki lira, buyurun!', 'Formal -DIr sounds stiff in casual talk. // Klingt steif. // Zvuči ukočeno.'],
    ['Dün sinemaya gitmiştir. (meant: I know he went)', 'Dün sinemaya gitti.', 'In conversation -mIştIr suggests a guess. // Klingt nach Vermutung. // Zvuči kao pretpostavka.'],
  ],
  x: [
    I('sentence_transformation', 'Formal: Kütüphane saat 9\'da açılıyor. → … // Formell. // Formalno.', 'Kütüphane saat 9\'da açılmaktadır.|Kütüphane saat 9\'da açılır.|Kütüphane saat 9\'da açılacaktır.'),
    Z('affix_exercise', 'Saat on iki; çocuklar çoktan uyu___ (assumption). · Formlar eksiksiz doldurulmalı___ (rule).', ['muştur :: muştur,du,yor', 'dır :: dır,ydı,ymış']),
    C('mc_comprehension', '"Annen merak etmiştir" means… // bedeutet … // znači…', ['Your mum must be worried. // Deine Mutter macht sich sicher Sorgen. // Majka se sigurno brine.', 'Your mum was worried (report). // Bericht. // Izvještaj.', 'Your mum will worry. // Sie wird sich sorgen. // Brinut će se.'], 0),
    M('word_matching', [['-mIştIr (report)', 'has been done // ist erfolgt // urađeno je'], ['-AcAktIr', 'will be done // wird erfolgen // bit će'], ['-mAktAdIr', 'is being done // erfolgt // vrši se'], ['-mAlIdIr', 'must be done // muss erfolgen // mora se']]),
  ],
  rel: 'supposition-dir formal-register copula-personal-suffixes impersonal-passive',
};
