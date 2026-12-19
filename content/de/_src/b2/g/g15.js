const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-modal-clauses', cat: 'subordinate-clauses',
  title: 'Modal clauses: indem, dadurch dass, ohne dass, (an)statt dass, je nachdem // Durum yan cümleleri: indem, dadurch dass, ohne dass, (an)statt dass, je nachdem // Načinske rečenice: indem, dadurch dass, ohne dass, (an)statt dass, je nachdem',
  exp: {
    en: `**Modal clauses** say **how** something happens – by what means, without what, instead of what, or depending on what.

**1. Means: indem / dadurch, dass** (answer the question *Wie? Wodurch?*)
*Man spart Energie, **indem** man die Heizung digital steuert.*
*Man spart Energie **dadurch, dass** man die Heizung digital steuert.* (*dadurch* stands in the main clause)
The subject of the *indem*-clause is usually the same as in the main clause.
Nominal style: ***durch** die digitale Steuerung der Heizung*.

**2. Absence: ohne dass / ohne … zu** – "without (doing)"
*Er installierte das Update, **ohne** die Anleitung **zu** lesen.* (same subject)
*Das Update wurde installiert, **ohne dass** wir gefragt wurden.* (different subjects → *ohne dass*)

**3. Alternative: (an)statt dass / (an)statt … zu** – "instead of (doing)"
***Statt** das Gerät **zu** reparieren, kaufen viele ein neues.*
***Anstatt dass** die Firma die Lücke schließt, schweigt sie.*

**4. Dependency: je nachdem, ob / w-** – "depending on"
***Je nachdem, wie** viel Zeit wir haben, machen wir das Update heute oder morgen.*
***Je nachdem, ob** es regnet, …*

**5. Comparison of degree (review): je … desto / umso**
*Je mehr Geräte vernetzt sind, **desto** größer ist das Risiko.*`,
    tr: `**Durum (modal) yan cümleleri** bir şeyin **nasıl** gerçekleştiğini söyler – hangi araçla, neyi yapmadan, neyin yerine ya da neye bağlı olarak.

**1. Araç: indem / dadurch, dass** (*Wie? Wodurch?* sorusuna cevap) — Türkçede *-erek / -mekle*
*Man spart Energie, **indem** man die Heizung digital steuert.* — Isıtmayı dijital olarak kontrol ederek enerji tasarrufu yapılır.
*dadurch, dass* yapısında *dadurch* ana cümlededir. Nominal üslup: ***durch** die digitale Steuerung*.

**2. Yokluk: ohne dass / ohne … zu** — Türkçede *-meden*
*Er installierte das Update, **ohne** die Anleitung **zu** lesen.* — Kılavuzu okumadan güncellemeyi yükledi. (aynı özne)
*…, **ohne dass** wir gefragt wurden.* (farklı özne → *ohne dass*)

**3. Alternatif: (an)statt dass / (an)statt … zu** — Türkçede *-ecek yerde / -mek yerine*
***Statt** das Gerät **zu** reparieren, kaufen viele ein neues.* — Cihazı tamir etmek yerine birçok kişi yenisini alıyor.

**4. Bağlılık: je nachdem, ob / w-** — "-e bağlı olarak"
***Je nachdem, wie** viel Zeit wir haben, …* — Ne kadar zamanımız olduğuna bağlı olarak …

**5. Tekrar: je … desto / umso** — *Je mehr Geräte vernetzt sind, desto größer ist das Risiko.* — Ne kadar çok cihaz bağlıysa risk o kadar büyük.`,
    bs: `**Načinske (modalne) rečenice** kažu **kako** se nešto dešava – kojim sredstvom, bez čega, umjesto čega ili zavisno od čega.

**1. Sredstvo: indem / dadurch, dass** (pitanje *Wie? Wodurch?*) — u bosanskom često glagolski prilog sadašnji (*-ući*) ili *tako što*
*Man spart Energie, **indem** man die Heizung digital steuert.* — Energija se štedi tako što se grijanje upravlja digitalno.
Kod *dadurch, dass* riječ *dadurch* stoji u glavnoj rečenici. Nominalni stil: ***durch** die digitale Steuerung*.

**2. Odsustvo: ohne dass / ohne … zu** — *a da ne / bez da*
*Er installierte das Update, **ohne** die Anleitung **zu** lesen.* — Instalirao je ažuriranje, a da nije pročitao uputstvo. (isti subjekt)
*…, **ohne dass** wir gefragt wurden.* (različit subjekt → *ohne dass*)

**3. Alternativa: (an)statt dass / (an)statt … zu** — *umjesto da*
***Statt** das Gerät **zu** reparieren, kaufen viele ein neues.* — Umjesto da poprave uređaj, mnogi kupe novi.

**4. Zavisnost: je nachdem, ob / w-** — "zavisno od toga"
***Je nachdem, wie** viel Zeit wir haben, …* — Zavisno od toga koliko vremena imamo, …

**5. Ponavljanje: je … desto / umso** — *Je mehr Geräte vernetzt sind, desto größer ist das Risiko.* — Što je više uređaja umreženo, to je veći rizik.`,
  },
  rules: [
    ['indem / dadurch, dass // indem / dadurch, dass // indem / dadurch, dass', 'means: Wie? Wodurch? // araç: nasıl? // sredstvo: kako?',
     [['Sie schützt ihre Konten, indem sie lange Passwörter verwendet.', "She protects her accounts by using long passwords. // Uzun şifreler kullanarak hesaplarını koruyor. // Štiti svoje račune tako što koristi duge lozinke."]]],
    ['ohne … zu / ohne dass // ohne … zu / ohne dass // ohne … zu / ohne dass', 'without // -meden // a da ne|bez',
     [['Die App sammelt Daten, ohne dass die Nutzer es merken.', "The app collects data without the users noticing. // Uygulama, kullanıcılar fark etmeden veri topluyor. // Aplikacija prikuplja podatke, a da korisnici to ne primijete."]]],
    ['(an)statt … zu / (an)statt dass // (an)statt … zu / (an)statt dass // (an)statt … zu / (an)statt dass', 'instead of // yerine // umjesto da',
     [['Anstatt den Support anzurufen, lies doch erst die Hilfeseite.', "Instead of calling support, read the help page first. // Destek hattını aramak yerine önce yardım sayfasını oku. // Umjesto da zoveš podršku, prvo pročitaj stranicu za pomoć."]]],
    ['je nachdem, ob / wie / wann … // je nachdem, ob / wie / wann … // je nachdem, ob / wie / wann …', 'depending on // -e bağlı olarak // zavisno od',
     [['Je nachdem, welches Gerät du hast, sieht das Menü anders aus.', "Depending on which device you have, the menu looks different. // Hangi cihaza sahip olduğuna bağlı olarak menü farklı görünür. // Zavisno od toga koji uređaj imaš, meni izgleda drugačije."]]],
  ],
  mist: [
    ['Man spart Geld, indem man kauft weniger.', 'Man spart Geld, indem man weniger kauft.', 'indem → verb at the end. // indem → fiil sonda. // indem → glagol na kraju.'],
    ['Er ging, ohne dass er sich verabschiedet.', 'Er ging, ohne sich zu verabschieden.', 'Same subject → ohne … zu is preferred. // Aynı özne → ohne … zu tercih edilir. // Isti subjekt → bolje ohne … zu.'],
    ['Je nachdem das Wetter, …', 'Je nachdem, wie das Wetter ist, …', 'je nachdem needs a clause (ob/w-). // je nachdem bir yan cümle ister. // je nachdem traži rečenicu.'],
  ],
  x: [
    I('sentence_transformation', 'Verbinden Sie mit „indem“: Man schützt sein Handy. Man installiert regelmäßig Updates.', ['Man schützt sein Handy, indem man regelmäßig Updates installiert.']),
    I('sentence_transformation', 'Verbinden Sie mit „ohne … zu“: Er kaufte das Gerät. Er verglich die Preise nicht.', ['Er kaufte das Gerät, ohne die Preise zu vergleichen.']),
    Z('fill_blank', '___ wie das Wetter ist, fahren wir mit dem Rad oder mit der Bahn.', [['Je nachdem', ['Je nachdem', 'Indem', 'Ohne dass']]]),
    C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Statt das Problem zu lösen, schreibt er E-Mails.', 'Statt zu das Problem lösen, schreibt er E-Mails.', 'Statt dass das Problem zu lösen, schreibt er E-Mails.'], 0),
  ],
  rel: ['de-g-statt-ohne-zu', 'de-g-je-desto', 'de-g-um-zu-damit'],
},
];
