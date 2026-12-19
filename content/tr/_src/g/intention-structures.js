const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-intention-structures', level: 'B1', cat: 'verbs',
  t: 'Plans and intentions: -mAyI düşünüyorum, -mAk niyetindeyim, -mAyA karar verdim, -mAk üzereyim // Pläne und Absichten // Planovi i namjere', tr: 'niyet ve plan bildiren yapılar',
  e: {
    en: `## Talking about plans and intentions

All these structures use a **verbal noun** (*-mAk* or *-mA*) + a case or a fixed word. The person is shown on the main verb or on the noun.

| structure | meaning | example |
|---|---|---|
| **-mAyI düşünüyorum** | I'm thinking of …, I'm considering … | Yüksek lisans yap**mayı düşünüyorum**. |
| **-mAyI planlıyorum** | I'm planning to … | Yazın Bosna'ya git**meyi planlıyoruz**. |
| **-mAk istiyorum** | I want to … | Doktor ol**mak istiyor**. |
| **-mAk niyetindeyim** | I intend to … (firm, a bit formal) | Bu yıl sigarayı bırak**mak niyetindeyim**. |
| **-mAyI umuyorum** | I hope to … | Haziranda mezun ol**mayı umuyorum**. |
| **-mAyA karar verdim** | I've decided to … | İstanbul'a taşın**maya karar verdik**. |
| **-mAyA kararlıyım** | I'm determined to … | Bu sınavı geç**meye kararlıyım**. |
| **-mAk üzereyim** | I'm about to … | Evden çık**mak üzereyim**, seni sonra ararım. |
| **amacım / hedefim … -mAk** | my aim / goal is to … | **Hedefim** iki yılda C1 seviyesine ulaş**mak**. |

### Case and form
- *düşünmek, planlamak, ummak* take the **accusative**: -mA**yI** (yapmayı, gitmeyi).
- *karar vermek, kararlı olmak* take the **dative**: -mA**yA** (taşınmaya, geçmeye).
- *niyet* and *üzere* attach to **-mAk**: *bırakmak niyetindeyim, çıkmak üzereyim*. Person is on *niyet* (niyetindeyim, niyetindesin, niyetinde) or on *üzere* + copula (üzereyim, üzeresin).
- Negative: *gitmemeyi düşünüyorum* (I'm thinking of not going) vs. *gitmeyi düşünmüyorum* (I'm not thinking of going). *Bırakmamaya karar verdim* – I decided not to quit.

### -mAk üzere: two meanings
1. **about to**: *Film başlamak üzere.* – The film is about to start.
2. **in order to** (formal, written): *Toplantıya katılmak üzere Ankara'ya gitti.* – He went to Ankara to attend the meeting.

### Comparing certainty
*-mAyI düşünüyorum* (still open) → *-mAyI planlıyorum* → *-mAk niyetindeyim* → *-mAyA karar verdim* → *-mAyA kararlıyım* (very firm).`,
    de: `## Über Pläne und Absichten sprechen

| Struktur | Bedeutung | Beispiel |
|---|---|---|
| **-mAyI düşünüyorum** | ich überlege, … zu | Yüksek lisans yapmayı düşünüyorum. |
| **-mAyI planlıyorum** | ich plane, … | Yazın Bosna'ya gitmeyi planlıyoruz. |
| **-mAk niyetindeyim** | ich habe vor (fest) | Sigarayı bırakmak niyetindeyim. |
| **-mAyI umuyorum** | ich hoffe, … | Haziranda mezun olmayı umuyorum. |
| **-mAyA karar verdim** | ich habe beschlossen | İstanbul'a taşınmaya karar verdik. |
| **-mAyA kararlıyım** | ich bin fest entschlossen | Bu sınavı geçmeye kararlıyım. |
| **-mAk üzereyim** | ich bin im Begriff | Evden çıkmak üzereyim. |
| **hedefim / amacım … -mAk** | mein Ziel ist … | Hedefim C1 seviyesine ulaşmak. |

- *düşünmek, planlamak, ummak* + Akkusativ (-mAyI); *karar vermek, kararlı* + Dativ (-mAyA); *niyet, üzere* + -mAk.
- Verneinung: *gitmemeyi düşünüyorum* (überlege, nicht zu gehen) vs. *gitmeyi düşünmüyorum* (habe nicht vor zu gehen).
- *-mAk üzere* auch förmlich „um … zu“: *Toplantıya katılmak üzere Ankara'ya gitti.*`,
    bs: `## Govor o planovima i namjerama

| struktura | značenje | primjer |
|---|---|---|
| **-mAyI düşünüyorum** | razmišljam da … | Yüksek lisans yapmayı düşünüyorum. |
| **-mAyI planlıyorum** | planiram … | Yazın Bosna'ya gitmeyi planlıyoruz. |
| **-mAk niyetindeyim** | namjeravam (čvrsto) | Sigarayı bırakmak niyetindeyim. |
| **-mAyI umuyorum** | nadam se da ću … | Haziranda mezun olmayı umuyorum. |
| **-mAyA karar verdim** | odlučio sam | İstanbul'a taşınmaya karar verdik. |
| **-mAyA kararlıyım** | čvrsto sam odlučio | Bu sınavı geçmeye kararlıyım. |
| **-mAk üzereyim** | upravo ću / na korak sam da | Evden çıkmak üzereyim. |
| **hedefim / amacım … -mAk** | cilj mi je … | Hedefim C1 seviyesine ulaşmak. |

- *düşünmek, planlamak, ummak* + akuzativ (-mAyI); *karar vermek, kararlı* + dativ (-mAyA); *niyet, üzere* + -mAk.
- Negacija: *gitmemeyi düşünüyorum* (razmišljam da ne idem) vs. *gitmeyi düşünmüyorum* (ne mislim ići).
- *-mAk üzere* formalno i „da bi“: *Toplantıya katılmak üzere Ankara'ya gitti.*`,
  },
  rules: [
    ['-mAyI düşünüyorum / planlıyorum // überlegen / planen // razmišljati / planirati', 'accusative -mAyI', [
      ['Gelecek yıl yurt dışında çalışmayı düşünüyorum.', 'I\'m thinking of working abroad next year. // Ich überlege, nächstes Jahr im Ausland zu arbeiten. // Razmišljam da sljedeće godine radim u inostranstvu.'],
    ]],
    ['-mAyA karar verdim / kararlıyım // beschlossen / entschlossen // odlučio / odlučan', 'dative -mAyA', [
      ['Her gün yarım saat Türkçe çalışmaya karar verdim.', 'I\'ve decided to study Turkish for half an hour every day. // Ich habe beschlossen, jeden Tag eine halbe Stunde Türkisch zu lernen. // Odlučio sam svaki dan pola sata učiti turski.'],
    ]],
    ['-mAk niyetindeyim, -mAk üzereyim // vorhaben, im Begriff sein // namjeravati, upravo ću', '-mAk + niyet / üzere', [
      ['Bu yaz ehliyet almak niyetindeyim.', 'I intend to get my driving licence this summer. // Ich habe vor, diesen Sommer den Führerschein zu machen. // Namjeravam ovog ljeta položiti vozački.'],
      ['Tren kalkmak üzere, acele et!', 'The train is about to leave, hurry up! // Der Zug fährt gleich ab, beeil dich! // Voz samo što nije krenuo, požuri!'],
    ]],
  ],
  mist: [
    ['Taşınmayı karar verdik.', 'Taşınmaya karar verdik.', 'karar vermek takes the dative -mAyA. // karar vermek + Dativ. // karar vermek + dativ.'],
    ['Master yapmaya düşünüyorum.', 'Master yapmayı düşünüyorum.', 'düşünmek takes the accusative -mAyI. // düşünmek + Akkusativ. // düşünmek + akuzativ.'],
    ['Çıkmaya üzereyim.', 'Çıkmak üzereyim.', 'üzere follows -mAk. // üzere nach -mAk. // üzere iza -mAk.'],
  ],
  x: [
    C('case_selection', 'Gelecek yıl Viyana\'ya taşın___ karar verdik.', ['maya', 'mayı', 'mak'], 0),
    Z('affix_exercise', 'Yüksek lisans yap___ düşünüyorum. · Bu yıl sigarayı bırak___ niyetindeyim. · Film başla___ üzere.', ['mayı :: mayı,maya,mak', 'mak :: mak,maya,mayı', 'mak :: mak,maya,dı']),
    I('sentence_transformation', 'Make it "I\'m determined": Sınavı geçeceğim. → // „Ich bin entschlossen“. // „Odlučan sam“.', 'Sınavı geçmeye kararlıyım.'),
    M('word_matching', [['-mAyI düşünüyorum', 'I\'m considering // ich überlege // razmišljam'], ['-mAyA karar verdim', 'I\'ve decided // ich habe beschlossen // odlučio sam'], ['-mAk üzereyim', 'I\'m about to // ich bin im Begriff // upravo ću'], ['-mAk niyetindeyim', 'I intend // ich habe vor // namjeravam']]),
  ],
  rel: 'verbal-noun-me future-tense-ecek purpose-diye advice-structures',
};
