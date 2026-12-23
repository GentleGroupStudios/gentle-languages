const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-literary-narrative-tenses', level: 'C1', cat: 'tense',
  t: 'Narrative tenses in literature: -mIş, -DI, historic present // Erzähltempora: -mIş, -DI, historisches Präsens // Narativna vremena: -mIş, -DI, historijski prezent', tr: 'Anlatı zamanları',
  e: {
    en: `## Two pasts, two worlds
| tense | narrator's stance | typical genre |
|---|---|---|
| **-mIş** (reported/inferred past) | "it is told that…", distance, the narrator did not witness it | tales (masal), legends, gossip, irony |
| **-DI** (witnessed past) | "it happened", direct experience or confident narration | memoirs (hatırat), realist fiction, history writing |

*Evvel zaman içinde bir padişahın üç kızı **varmış**.* – a tale.
*1974 yazında Ankara'ya **taşındık**.* – a memoir.

## Background and layers
- **-(I)yordu** – background, ongoing scene: *Yağmur yağıyordu; sokaklar boştu.*
- **-mIştI** – an earlier past (flashback): *Oraya yıllar önce bir kez gelmişti.*
- **-Ardı** – habitual past: *Her akşam kahveye uğrardı.*
- **meğer … -mIş** – sudden realisation inside a -DI narrative: *Kapıyı açtım; meğer kimse yokmuş.*

## Historic present
Switching to **-(I)yor** (or the aorist) in the middle of a past narrative makes a scene vivid, as if it were happening now:
*Gece yarısı eve döndüm. Kapıyı açıyorum, ışık yanmıyor, içeriden bir ses geliyor…*
Use it for the climax, then return to the past for the aftermath.

## Tale formulas
Opening: *Evvel zaman içinde, kalbur saman içinde…* / *Bir varmış, bir yokmuş…*
Closing: *Onlar ermiş muradına, biz çıkalım kerevetine.* / *Gökten üç elma düşmüş: biri bana, biri anlatana, biri de dinleyene.*

## Irony and distance
A -mIş in a -DI narrative can signal doubt or irony: *Müdür bey çok meşgulmüş; bizi göremezmiş.* (So he says…)`,
    de: `## Zwei Vergangenheiten
- **-mIş**: berichtet/erschlossen, Distanz – Märchen, Legenden, Klatsch, Ironie: *Evvel zaman içinde bir padişahın üç kızı varmış.*
- **-DI**: erlebt, direkt – Memoiren, realistische Prosa: *1974 yazında Ankara'ya taşındık.*

## Schichten
-(I)yordu Hintergrund; -mIştI Vorvergangenheit (Rückblende); -Ardı Gewohnheit; *meğer … -mIş* plötzliche Erkenntnis.

## Historisches Präsens
Wechsel zu -(I)yor macht die Szene lebendig: *Kapıyı açıyorum, ışık yanmıyor…* – für den Höhepunkt.

## Märchenformeln
*Evvel zaman içinde, kalbur saman içinde…*; *Bir varmış, bir yokmuş…*; Schluss: *Onlar ermiş muradına, biz çıkalım kerevetine.*

## Ironie
-mIş in einer -DI-Erzählung signalisiert Zweifel: *Müdür bey çok meşgulmüş.*`,
    bs: `## Dvije prošlosti
- **-mIş**: preneseno/zaključeno, distanca – bajke, legende, trač, ironija: *Evvel zaman içinde bir padişahın üç kızı varmış.*
- **-DI**: doživljeno, direktno – memoari, realistična proza: *1974 yazında Ankara'ya taşındık.*

## Slojevi
-(I)yordu pozadina; -mIştI pluskvamperfekat (retrospekcija); -Ardı navika; *meğer … -mIş* iznenadna spoznaja.

## Historijski prezent
Prelazak na -(I)yor oživljava scenu: *Kapıyı açıyorum, ışık yanmıyor…* – za vrhunac.

## Formule bajke
*Evvel zaman içinde, kalbur saman içinde…*; *Bir varmış, bir yokmuş…*; kraj: *Onlar ermiş muradına, biz çıkalım kerevetine.* (Uporedi bos. „Bio jednom jedan…“)

## Ironija
-mIş u -DI pripovijesti signalizira sumnju: *Müdür bey çok meşgulmüş.*`,
  },
  rules: [
    ['Tale: -mIş // Märchen: -mIş // Bajka: -mIş', 'Bir varmış, bir yokmuş … -mIş', [
      ['Dağın eteğinde yaşlı bir çoban yaşarmış.', 'At the foot of the mountain there lived an old shepherd. // Am Fuß des Berges lebte ein alter Hirte. // U podnožju planine živio je jedan stari čoban.'],
    ]],
    ['Memoir: -DI + -(I)yordu // Memoiren // Memoari', '-DI / -(I)yordu / -mIştI', [
      ['O yaz babam işsiz kalmıştı; evde herkes sessizdi.', 'That summer my father had lost his job; everyone at home was quiet. // In jenem Sommer war mein Vater arbeitslos geworden. // Tog ljeta otac je ostao bez posla; kod kuće su svi šutjeli.'],
    ]],
    ['Historic present // Historisches Präsens // Historijski prezent', '-DI … → -(I)yor (climax)', [
      ['Kapıyı açtım. İçeri giriyorum, ışığı yakıyorum ve donup kalıyorum.', 'I opened the door. I go in, switch on the light and freeze. // Ich gehe hinein, mache Licht und erstarre. // Otvorio sam vrata. Ulazim, palim svjetlo i ukočim se.'],
    ]],
  ],
  mist: [
    ['(memoir) Çocukken her yaz köye gitmişim.', 'Çocukken her yaz köye giderdik / gittik.', 'For your own clear memories use -DI / -Ardı; -mIş suggests you only heard about it (fine for very early childhood). // Eigene Erinnerung: -DI. // Vlastito sjećanje: -DI.'],
    ['Bir varmış bir yokmuş, bir padişahın üç kızı vardı.', 'Bir varmış bir yokmuş, bir padişahın üç kızı varmış.', 'Keep -mIş consistently in a tale. // Im Märchen -mIş beibehalten. // U bajci zadržati -mIş.'],
  ],
  x: [
    K('word_categorization', [['tale // Märchen // bajka', ['Bir padişahın üç kızı varmış.', 'Gökten üç elma düşmüş.']], ['memoir // Memoiren // memoari', ['1974 yazında Ankara\'ya taşındık.', 'Annem o gün çok yorgundu.']]]),
    Z('fill_blank', 'Kapıyı açtım; meğer içeride kimse ___.', ['yokmuş :: yokmuş,yoktu,yok']),
    I('sentence_transformation', 'Rewrite as a tale (-mIş): Köyde fakir bir oduncu yaşıyordu. → … // Als Märchen. // Kao bajka.', 'Köyde fakir bir oduncu yaşarmış.|Köyde fakir bir oduncu yaşıyormuş.|Köyde fakir bir oduncu varmış.'),
    C('mc_comprehension', 'Why does the writer switch to "giriyorum, yakıyorum" in a past story? // Warum Präsens? // Zašto prezent?', ['to make the climax vivid // um den Höhepunkt lebendig zu machen // da oživi vrhunac', 'because it is a mistake // ein Fehler // jer je greška', 'to talk about the future // Zukunft // za budućnost'], 0),
    M('word_matching', [['-mIş', 'tale, hearsay // Märchen // bajka, priča'], ['-DI', 'witnessed // erlebt // doživljeno'], ['-mIştI', 'flashback // Rückblende // retrospekcija'], ['-(I)yordu', 'background // Hintergrund // pozadina']]),
  ],
  rel: 'mis-reporting pluperfect-misti past-habitual-irdi past-continuous reporting-verbs',
};
