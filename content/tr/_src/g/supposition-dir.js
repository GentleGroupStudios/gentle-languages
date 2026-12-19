const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-supposition-dir', level: 'B1', cat: 'verbs',
  t: 'Supposition with -DIr: yorgunsundur, evdedir, gelmiştir, biliyordur // Vermutung mit -DIr // Pretpostavka s -DIr', tr: 'tahmin bildiren -DIr',
  e: {
    en: `## -DIr = "must be / probably"

In speech, the suffix **-DIr** (*-dır, -dir, -dur, -dür, -tır …*) added to a predicate usually expresses a **guess or supposition**. It is often combined with **herhalde, galiba, muhtemelen** (probably).

| predicate | with -DIr | meaning |
|---|---|---|
| yorgunsun | **yorgunsundur** | you must be tired |
| evde | **evdedir** | she's probably at home |
| biliyor | **biliyordur** | he probably knows |
| gelmiş (has come) | **gelmiştir** | he has probably arrived |
| gelecek | **gelecektir** | he'll probably come |
| değil | **değildir** | it's probably not |

### Person
The ending comes **after** the person ending: *yorgun-sun-dur, haklı-sınız-dır, evde-ler-dir / evdedirler*.

### Past supposition: -mIştIr
*Uçak inmiştir.* – The plane has probably landed (by now).
*Mesajımı görmemiştir.* – She probably hasn't seen my message.

### Two uses of -DIr – don't mix them up
1. **Supposition (spoken):** *Ali şimdi işte**dir**.* – Ali is probably at work now.
2. **Statement of fact / general truth (formal, written):** *Ankara Türkiye'nin başkentidir.* – Ankara is the capital of Türkiye. *Sigara sağlığa zararlı**dır**.* In signs, textbooks, news and rules.
In everyday conversation, if you say *Ali evdedir* it usually sounds like a guess; to state a fact you just say *Ali evde.*

### Degrees of certainty
**kesinlikle / mutlaka** (definitely) → **herhalde / muhtemelen / -DIr** (probably) → **galiba / sanırım** (I think, it seems) → **belki** (maybe) → **imkânsız / olamaz** (impossible).`,
    de: `## -DIr = „wohl / bestimmt“

In der gesprochenen Sprache drückt **-DIr** am Prädikat meist eine **Vermutung** aus, oft mit *herhalde, galiba, muhtemelen*.

- *yorgunsundur* – du bist bestimmt müde; *evdedir* – sie ist wohl zu Hause; *biliyordur* – er weiß es wohl; *gelmiştir* – er ist wohl angekommen; *gelecektir* – er kommt wohl; *değildir* – ist wohl nicht.
- Die Endung steht **nach** der Personalendung: *yorgun-sun-dur, haklısınızdır.*
- **-mIştIr** = Vermutung über Vergangenes: *Uçak inmiştir.* – Das Flugzeug ist wohl gelandet.
- Achtung: In förmlichen Texten bezeichnet -DIr eine **Tatsache**: *Ankara Türkiye'nin başkentidir.* Im Gespräch klingt *Ali evdedir* eher nach Vermutung; Tatsache: *Ali evde.*
- Skala: *kesinlikle* → *herhalde / muhtemelen / -DIr* → *galiba / sanırım* → *belki* → *imkânsız*.`,
    bs: `## -DIr = „mora biti / vjerovatno“

U govoru **-DIr** na predikatu obično izražava **pretpostavku**, često uz *herhalde, galiba, muhtemelen*.

- *yorgunsundur* – mora da si umoran; *evdedir* – vjerovatno je kod kuće; *biliyordur* – vjerovatno zna; *gelmiştir* – vjerovatno je stigao; *gelecektir* – vjerovatno će doći; *değildir* – vjerovatno nije.
- Nastavak dolazi **iza** ličnog nastavka: *yorgun-sun-dur, haklısınızdır.*
- **-mIştIr** = pretpostavka o prošlosti: *Uçak inmiştir.* – Avion je vjerovatno sletio.
- Pažnja: u formalnim tekstovima -DIr izriče **činjenicu**: *Ankara Türkiye'nin başkentidir.* U razgovoru *Ali evdedir* zvuči kao pretpostavka; činjenica: *Ali evde.*
- Skala: *kesinlikle* → *herhalde / muhtemelen / -DIr* → *galiba / sanırım* → *belki* → *imkânsız*.`,
  },
  rules: [
    ['Present supposition: -DIr // Vermutung (Gegenwart) // Pretpostavka (sadašnjost)', 'evdedir, yorgunsundur, biliyordur', [
      ['Bu saatte herhalde uyuyordur.', 'At this hour she\'s probably sleeping. // Um diese Zeit schläft sie wohl. // U ovo doba vjerovatno spava.'],
      ['Çok çalıştın, açsındır.', 'You\'ve worked a lot, you must be hungry. // Du hast viel gearbeitet, du hast bestimmt Hunger. // Mnogo si radio, mora da si gladan.'],
    ]],
    ['Past supposition: -mIştIr // Vermutung (Vergangenheit) // Pretpostavka (prošlost)', 'gelmiştir, unutmuştur', [
      ['Toplantıyı unutmuştur.', 'He has probably forgotten the meeting. // Er hat das Meeting wohl vergessen. // Vjerovatno je zaboravio sastanak.'],
    ]],
    ['Formal -DIr: facts // Förmliches -DIr: Tatsachen // Formalno -DIr: činjenice', 'başkentidir, zararlıdır', [
      ['Su yüz derecede kaynar; bu bilimsel bir gerçektir.', 'Water boils at a hundred degrees; this is a scientific fact. // Wasser kocht bei hundert Grad; das ist eine wissenschaftliche Tatsache. // Voda ključa na sto stepeni; to je naučna činjenica.'],
    ]],
  ],
  mist: [
    ['Yorgundursun.', 'Yorgunsundur.', '-DIr comes after the person ending. // -DIr nach der Personalendung. // -DIr iza ličnog nastavka.'],
    ['Herhalde gelmişti. (= probably has come)', 'Herhalde gelmiştir.', 'For a guess about the past use -mIştIr, not the pluperfect. // Vermutung: -mIştIr. // Pretpostavka: -mIştIr.'],
    ['Ali evdedir. (said as a simple fact in conversation)', 'Ali evde.', 'In speech -DIr sounds like a guess. // Im Gespräch klingt -DIr wie Vermutung. // U govoru -DIr zvuči kao pretpostavka.'],
  ],
  x: [
    C('correct_sentence_selection', 'Which means "You must be tired"? // Welcher Satz bedeutet „Du bist bestimmt müde“? // Koja rečenica znači „Mora da si umoran“?', ['Yorgunsundur.', 'Yorgundursun.', 'Yorgun olmalıydın.'], 0),
    Z('affix_exercise', 'Merak etme, otobüs gelmiş___ . · Saat on bir, çocuklar uyuyor___ . · Ayşe şimdi ofiste___ .', ['tir :: tir,dir,tı', 'dur :: dur,tur,du', 'dir :: dir,tir,dı']),
    I('sentence_transformation', 'Make it a guess with -DIr: Eve vardı. → // Mach eine Vermutung daraus. // Pretvori u pretpostavku.', 'Eve varmıştır.|Herhalde eve varmıştır.'),
    M('word_matching', [['kesinlikle', '100% // 100 % // 100%'], ['herhalde', 'probably // wahrscheinlich // vjerovatno'], ['belki', 'maybe // vielleicht // možda'], ['imkânsız', 'impossible // unmöglich // nemoguće']]),
  ],
  rel: 'possibility-ebilir mis-reporting copula-personal-suffixes',
};
