const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-mis-reporting', level: 'B1', cat: 'reported-speech',
  t: 'Reporting what you heard: -mIş, diye, -DIğInI söyledi // Berichten: -mIş, diye, -DIğInI söyledi // Prenošenje: -mIş, diye, -DIğInI söyledi', tr: 'aktarma: -mış, diye, -dığını söyledi',
  e: {
    en: `## Three ways to report what others said

### 1. -mIş: "apparently, reportedly" (hearsay)
You already know -mIş for things you didn't see yourself. In the news and in conversation it marks **reported information**:
*Dün gece Ankara'da deprem ol**muş**.* – Apparently there was an earthquake in Ankara last night.
With nouns/adjectives and other tenses: **-(y)mIş** – *Hava çok soğuk**muş**.* (It's said to be very cold.) *Yarın gel**ecekmiş**.* (He's apparently coming tomorrow.) *Toplantı iptal ed**iliyormuş**.* (They say the meeting is being cancelled.)

### 2. Direct quotation + diye / dedi
*Muhtar "Yarın sular kesilecek" **dedi**.* – The muhtar said, "The water will be cut off tomorrow."
*"Geç kalma" **diye** uyardı.* – She warned (saying) "Don't be late".
**diye** (literally "saying") joins a quotation to verbs like *sormak, uyarmak, bağırmak, yazmak*: *"Ne zaman geliyorsun?" diye sordu.*
In everyday speech, indirect reports with diye are also very common: *Yarın gelecek**miş** diye duydum.* – I heard (that) he's coming tomorrow.

### 3. Indirect speech: -DIğInI / -(y)AcAğInI söyledi
The neutral, written way: *Bakan, yeni bir yasa hazırlandı**ğını** açıkladı.* – The minister announced that a new law has been prepared. *Muhtar, yarın suların kesil**eceğini** söyledi.*
Reported **commands and requests**: -mAsInI söyledi / istedi: *Polis herkesin evde kal**masını** istedi.* – The police asked everyone to stay at home.

| direct | indirect |
|---|---|
| "Geliyorum." | Geldiğini söyledi. / Geliyormuş. |
| "Geleceğim." | Geleceğini söyledi. / Gelecekmiş. |
| "Gel!" | Gelmemi söyledi. |
| "Geliyor musun?" | Gelip gelmediğimi sordu. |

### News style
Newspapers mix all three. Headlines often use the bare stem or -DI, the body uses -DIğI bildirildi (*it was reported that*), -DIğI öğrenildi (*it was learned that*), and *iddia edildi* (*it was alleged*).`,
    de: `## Drei Arten, Gesagtes wiederzugeben

**1. -mIş: „angeblich, wie man hört“** – *Dün gece Ankara'da deprem olmuş.* – Gestern Nacht soll es in Ankara ein Erdbeben gegeben haben. Auch: *-(y)mIş* (*Hava çok soğukmuş*), *gelecekmiş*, *ediliyormuş*.

**2. Direkte Rede + diye / dedi** – *Muhtar „Yarın sular kesilecek“ dedi.* *„Geç kalma“ diye uyardı.* **diye** („sagend“) verbindet ein Zitat mit sormak, uyarmak, yazmak … Umgangssprachlich: *Yarın gelecekmiş diye duydum.*

**3. Indirekte Rede: -DIğInI / -(y)AcAğInI söyledi** – *Bakan, yeni bir yasa hazırlandığını açıkladı.* Aufforderungen: *-mAsInI söyledi / istedi*: *Polis herkesin evde kalmasını istedi.*

| direkt | indirekt |
|---|---|
| „Geliyorum.“ | Geldiğini söyledi. / Geliyormuş. |
| „Geleceğim.“ | Geleceğini söyledi. / Gelecekmiş. |
| „Gel!“ | Gelmemi söyledi. |
| „Geliyor musun?“ | Gelip gelmediğimi sordu. |

**Nachrichtenstil:** *-DIğI bildirildi* (es wurde berichtet, dass), *-DIğI öğrenildi*, *iddia edildi*.`,
    bs: `## Tri načina prenošenja tuđih riječi

**1. -mIş: „navodno, kako se priča“** – *Dün gece Ankara'da deprem olmuş.* – Navodno je sinoć bio zemljotres u Ankari. Također: *-(y)mIş* (*Hava çok soğukmuş*), *gelecekmiş*, *ediliyormuş*.

**2. Upravni govor + diye / dedi** – *Muhtar „Yarın sular kesilecek“ dedi.* *„Geç kalma“ diye uyardı.* **diye** („govoreći“) povezuje citat s glagolima sormak, uyarmak, yazmak … Kolokvijalno: *Yarın gelecekmiş diye duydum.*

**3. Neupravni govor: -DIğInI / -(y)AcAğInI söyledi** – *Bakan, yeni bir yasa hazırlandığını açıkladı.* Zapovijesti: *-mAsInI söyledi / istedi*: *Polis herkesin evde kalmasını istedi.*

| upravno | neupravno |
|---|---|
| „Geliyorum.“ | Geldiğini söyledi. / Geliyormuş. |
| „Geleceğim.“ | Geleceğini söyledi. / Gelecekmiş. |
| „Gel!“ | Gelmemi söyledi. |
| „Geliyor musun?“ | Gelip gelmediğimi sordu. |

**Novinski stil:** *-DIğI bildirildi* (javljeno je da), *-DIğI öğrenildi*, *iddia edildi*.`,
  },
  rules: [
    ['-mIş / -(y)mIş: reported // berichtet // prenešeno', 'olmuş, gelecekmiş, soğukmuş, ediliyormuş', [
      ['Köprü yarın trafiğe kapatılacakmış.', 'Apparently the bridge will be closed to traffic tomorrow. // Die Brücke soll morgen gesperrt werden. // Navodno će most sutra biti zatvoren za saobraćaj.'],
    ]],
    ['Quotation + diye // Zitat + diye // Citat + diye', '"…" diye sordu / uyardı / yazdı', [
      ['"Kimse yaralandı mı?" diye sordu.', '"Was anyone injured?" he asked. // „Wurde jemand verletzt?“, fragte er. // „Je li iko povrijeđen?“, upitao je.'],
    ]],
    ['-DIğInI / -mAsInI söyledi', 'statement → -DIğInI, command → -mAsInI // Aussage → -DIğInI, Aufforderung → -mAsInI // izjava → -DIğInI, naredba → -mAsInI', [
      ['Yetkililer yolun açıldığını açıkladı.', 'Officials announced that the road has been opened. // Die Behörden gaben bekannt, dass die Straße frei ist. // Zvaničnici su objavili da je put otvoren.'],
      ['Doktor bol su içmemi söyledi.', 'The doctor told me to drink plenty of water. // Der Arzt sagte, ich solle viel Wasser trinken. // Doktor mi je rekao da pijem puno vode.'],
    ]],
  ],
  mist: [
    ['Geleceğini dedi.', 'Geleceğini söyledi.', 'demek is used with direct quotes; with -DIğInI use söylemek. // demek bei Zitaten, sonst söylemek. // demek uz citate, inače söylemek.'],
    ['Polis evde kaldığımızı istedi.', 'Polis evde kalmamızı istedi.', 'Requests and commands: -mAsInI. // Aufforderungen: -mAsInI. // Zahtjevi: -mAsInI.'],
    ['"Ne zaman?" diye dedi.', '"Ne zaman?" diye sordu.', 'diye + a verb other than demek. // diye + anderes Verb. // diye + drugi glagol.'],
  ],
  x: [
    I('sentence_transformation', 'Report with -mIş: Ali hasta. (you heard it) → … // Mit -mIş. // S -mIş.', 'Ali hastaymış.|Ali hastaymış'),
    I('sentence_transformation', 'Indirect: Ayşe: "Yarın geleceğim." → Ayşe yarın … // Indirekt. // Neupravno.', 'Ayşe yarın geleceğini söyledi.'),
    C('correct_sentence_selection', 'The teacher told us to be quiet. // Der Lehrer sagte, wir sollen still sein. // Nastavnik nam je rekao da budemo tihi.', ['Öğretmen sessiz olmamızı söyledi.', 'Öğretmen sessiz olduğumuzu söyledi.', 'Öğretmen sessiz olalım dedi ki söyledi.'], 0),
    Z('affix_exercise', '"Saat kaç?" diye sor___. · Hava yarın soğuk ol___ (reported).', ['du :: du,dedi,muş', 'acakmış :: acakmış,acak,muştu']),
    M('word_matching', [['"Geliyorum."', 'Geldiğini söyledi.'], ['"Gel!"', 'Gelmemi söyledi.'], ['"Gelecek misin?"', 'Gelip gelmeyeceğimi sordu.']]),
  ],
  rel: 'evidential-past-mis noun-clauses-dik nominal-clauses-mesi',
};
