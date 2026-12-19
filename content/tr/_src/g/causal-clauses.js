const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-causal-clauses', level: 'B1', cat: 'subordination',
  t: 'Reasons and causes: çünkü, yüzünden, sayesinde, -DIğI için, -mAsI nedeniyle // Gründe: çünkü, yüzünden, sayesinde, -DIğI için, -mAsI nedeniyle // Razlozi: çünkü, yüzünden, sayesinde, -DIğI için, -mAsI nedeniyle', tr: 'Sebep bildiren yapılar',
  e: {
    en: `## Giving reasons

### 1. çünkü – because (a full sentence follows)
*Geç kaldım, **çünkü** trafik vardı.* The reason comes **after** the result, like English.

### 2. Postpositions after a noun
| | meaning | example |
|---|---|---|
| **yüzünden** | because of (negative cause) | *Trafik **yüzünden** geç kaldım.* |
| **sayesinde** | thanks to (positive cause) | *Senin **sayende** işi bitirdik.* |
| **için** | because of / for | *Hastalık **için** gelmedi.* (rarer) |
| **-DAn dolayı** | due to (neutral, a bit formal) | *Kar**dan dolayı** okullar tatil.* |
| **nedeniyle / sebebiyle** | due to (formal, news) | *Grev **nedeniyle** seferler iptal edildi.* |

With pronouns: *benim yüzümden, senin sayende, onun yüzünden*.

### 3. Clauses: the reason before the result
Turkish puts the subordinate reason **before** the main clause:

| structure | example |
|---|---|
| **-DIğI için** | *Hasta olduğum için gelemedim.* – Because I was ill, I couldn't come. |
| **-DIğIndAn** | *Yorgun olduğundan erken yattı.* – Since she was tired, she went to bed early. |
| **-mAsI nedeniyle / yüzünden** | *Sistemin çökmesi nedeniyle iş durdu.* – Work stopped because the system crashed. |
| **-mAsI sayesinde** | *Ekibin çok çalışması sayesinde başardık.* – We succeeded thanks to the team working hard. |

-DIğI takes the possessive for the subject: *olduğum, olduğun, olduğu, olduğumuz, olduğunuz, oldukları*. Future: *-(y)AcAğI için*: *Yarın sınavım olacağı için bu akşam çıkmıyorum.*

### 4. Asking why
*Neden? Niye? Niçin?* – *Neden geç kaldınız?* Answer: *… için / çünkü …*`,
    de: `## Gründe angeben

### 1. çünkü – weil/denn (ganzer Satz danach)
*Geç kaldım, çünkü trafik vardı.*

### 2. Postpositionen nach einem Nomen
| | Bedeutung | Beispiel |
|---|---|---|
| **yüzünden** | wegen (negativ) | *Trafik yüzünden geç kaldım.* |
| **sayesinde** | dank (positiv) | *Senin sayende işi bitirdik.* |
| **-DAn dolayı** | aufgrund (neutral) | *Kardan dolayı okullar tatil.* |
| **nedeniyle / sebebiyle** | aufgrund (formell) | *Grev nedeniyle seferler iptal edildi.* |

Mit Pronomen: *benim yüzümden, senin sayende*.

### 3. Nebensätze: Grund vor Folge
| Struktur | Beispiel |
|---|---|
| **-DIğI için** | *Hasta olduğum için gelemedim.* – Weil ich krank war, konnte ich nicht kommen. |
| **-DIğIndAn** | *Yorgun olduğundan erken yattı.* |
| **-mAsI nedeniyle / yüzünden** | *Sistemin çökmesi nedeniyle iş durdu.* |
| **-mAsI sayesinde** | *Ekibin çok çalışması sayesinde başardık.* |

-DIğI bekommt das Possessiv für das Subjekt: *olduğum, olduğun, olduğu …*. Zukunft: *olacağı için*.`,
    bs: `## Navođenje razloga

### 1. çünkü – jer (slijedi cijela rečenica)
*Geç kaldım, çünkü trafik vardı.*

### 2. Postpozicije iza imenice
| | značenje | primjer |
|---|---|---|
| **yüzünden** | zbog (negativan uzrok) | *Trafik yüzünden geç kaldım.* |
| **sayesinde** | zahvaljujući (pozitivan uzrok) | *Senin sayende işi bitirdik.* |
| **-DAn dolayı** | zbog, uslijed (neutralno) | *Kardan dolayı okullar tatil.* |
| **nedeniyle / sebebiyle** | zbog (formalno, vijesti) | *Grev nedeniyle seferler iptal edildi.* |

Sa zamjenicama: *benim yüzümden* (zbog mene), *senin sayende* (zahvaljujući tebi). Uporedi naše *sebep* (razlog) – iz turskog.

### 3. Zavisne rečenice: razlog prije posljedice
| struktura | primjer |
|---|---|
| **-DIğI için** | *Hasta olduğum için gelemedim.* – Pošto sam bio bolestan, nisam mogao doći. |
| **-DIğIndAn** | *Yorgun olduğundan erken yattı.* |
| **-mAsI nedeniyle / yüzünden** | *Sistemin çökmesi nedeniyle iş durdu.* |
| **-mAsI sayesinde** | *Ekibin çok çalışması sayesinde başardık.* |

-DIğI dobija posvojni nastavak za subjekat: *olduğum, olduğun, olduğu …*. Budućnost: *olacağı için*.`,
  },
  rules: [
    ['yüzünden vs. sayesinde', 'yüzünden = bad result, sayesinde = good result. // yüzünden = schlechte Folge, sayesinde = gute Folge. // yüzünden = loš ishod, sayesinde = dobar ishod.', [
      ['Kar yüzünden uçak kalkmadı.', 'Because of the snow the plane didn\'t take off. // Wegen des Schnees ist das Flugzeug nicht gestartet. // Zbog snijega avion nije poletio.'],
      ['GPS sayesinde yolu kolayca bulduk.', 'Thanks to the GPS we found the way easily. // Dank des Navis fanden wir den Weg leicht. // Zahvaljujući GPS-u lako smo našli put.'],
    ]],
    ['-DIğI için + possessive', 'Subject is shown by the possessive: geldiğim, geldiğin, geldiği … // Das Subjekt zeigt das Possessiv. // Subjekat pokazuje posvojni nastavak.', [
      ['Otobüsü kaçırdığımız için yürüdük.', 'Because we missed the bus, we walked. // Weil wir den Bus verpasst hatten, gingen wir zu Fuß. // Pošto smo propustili autobus, pješačili smo.'],
      ['Müdür izinde olduğu için toplantı yapılmadı.', 'Because the manager is on leave, the meeting didn\'t take place. // Weil der Chef im Urlaub ist, fand die Besprechung nicht statt. // Pošto je direktor na odmoru, sastanak nije održan.'],
    ]],
    ['-mAsI nedeniyle (formal) // -mAsI nedeniyle (formell) // -mAsI nedeniyle (formalno)', 'Common in news and official texts. // Häufig in Nachrichten und Behördentexten. // Često u vijestima i službenim tekstovima.', [
      ['Yolun kapanması nedeniyle seferler iptal edildi.', 'Services were cancelled because the road was closed. // Wegen der Straßensperrung wurden die Fahrten gestrichen. // Zbog zatvaranja puta polasci su otkazani.'],
    ]],
  ],
  mist: [
    ['Çünkü hasta olduğum için gelmedim.', 'Hasta olduğum için gelmedim. / Gelmedim, çünkü hastaydım.', 'Use either çünkü or -DIğI için, not both. // Entweder çünkü oder -DIğI için. // Ili çünkü ili -DIğI için, ne oboje.'],
    ['Senin sayende geç kaldım.', 'Senin yüzünden geç kaldım.', 'Bad result → yüzünden. // Schlechte Folge → yüzünden. // Loš ishod → yüzünden.'],
    ['Hasta olduğu için gelemedim. (I was ill)', 'Hasta olduğum için gelemedim.', 'The possessive must match the subject. // Das Possessiv muss zum Subjekt passen. // Posvojni nastavak mora odgovarati subjektu.'],
  ],
  x: [
    C('correct_sentence_selection', 'Thanks to my teacher I passed the exam. // Dank meiner Lehrerin habe ich bestanden. // Zahvaljujući nastavnici položio sam ispit.', ['Öğretmenim sayesinde sınavı geçtim.', 'Öğretmenim yüzünden sınavı geçtim.', 'Öğretmenim için sınavı geçtim çünkü.'], 0),
    Z('affix_exercise', '(ben) Yorgun ol___ için erken yattım. · (onlar) Geç kal___ için toplantı başlamadı.', ['duğum :: duğum,duğun,duğu', 'dıkları :: dıkları,dığı,dığımız']),
    I('sentence_transformation', 'Rewrite with -DIğI için: Gelemedim, çünkü çok işim vardı. → Çok … // Umformen. // Preoblikuj.', 'Çok işim olduğu için gelemedim.'),
    M('word_matching', [['yüzünden', 'because of (bad) // wegen (schlecht) // zbog (loše)'], ['sayesinde', 'thanks to // dank // zahvaljujući'], ['nedeniyle', 'due to (formal) // aufgrund // uslijed'], ['-DAn dolayı', 'owing to // infolge // uslijed']]),
  ],
  rel: 'nominal-clauses-mesi noun-clauses-dik conjunctions-basic',
};
