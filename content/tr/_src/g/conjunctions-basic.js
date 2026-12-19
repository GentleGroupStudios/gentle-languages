const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-conjunctions-basic', level: 'A2', cat: 'conjunctions',
  t: 'Basic conjunctions: ve, ama, çünkü, yani, ya da // Einfache Konjunktionen: ve, ama, çünkü, yani, ya da // Osnovni veznici: ve, ama, çünkü, yani, ya da', tr: 'Temel bağlaçlar',
  e: {
    en: `## Linking sentences

| conjunction | meaning | example |
|---|---|---|
| **ve** | and | *Çay ve kahve içtik.* |
| **ama / fakat / ancak** | but (ancak = formal) | *Yorgunum ama mutluyum.* |
| **çünkü** | because | *Gelmedim, çünkü hastaydım.* |
| **bu yüzden / onun için** | so, therefore | *Hastaydım, bu yüzden gelmedim.* |
| **yani** | that is, I mean, so | *Yarın, yani cuma günü.* |
| **veya / ya da** | or | *Çay ya da kahve?* |
| **sonra / ondan sonra** | then, after that | *Yemek yedik, sonra yürüdük.* |
| **ayrıca** | also, besides | *Ayrıca İngilizce biliyorum.* |

### Tips
- **ve** links words and short clauses. Turkish often avoids long *and … and … and* chains – you will learn -Ip at B1.
- Between two nouns, **ile / -(y)lA** can also mean *and*: *Ali ile Ayşe*.
- **çünkü** gives the reason **after** the result: *Geç kaldım, çünkü otobüs gelmedi.* The verb stays at the end of both clauses.
- **bu yüzden** does the opposite: reason first, result second.
- In questions "or" is often just two questions: *Çay mı, kahve mi?* (see mI).
- **yani** is also a very common filler in speech: *Yani … bilmiyorum.*`,
    de: `## Sätze verbinden

| Konjunktion | Bedeutung | Beispiel |
|---|---|---|
| **ve** | und | *Çay ve kahve içtik.* |
| **ama / fakat / ancak** | aber (ancak = förmlich) | *Yorgunum ama mutluyum.* |
| **çünkü** | weil, denn | *Gelmedim, çünkü hastaydım.* |
| **bu yüzden / onun için** | deshalb | *Hastaydım, bu yüzden gelmedim.* |
| **yani** | das heißt, also | *Yarın, yani cuma günü.* |
| **veya / ya da** | oder | *Çay ya da kahve?* |
| **sonra** | dann, danach | *Yemek yedik, sonra yürüdük.* |
| **ayrıca** | außerdem | *Ayrıca İngilizce biliyorum.* |

### Achtung, Wortstellung
Anders als bei deutschem *weil* ändert sich nach **çünkü** nichts: Das Verb steht im Türkischen **immer** am Ende – im Haupt- wie im „Nebensatz“: *…, çünkü otobüs gelmedi.*

- Zwischen zwei Nomen geht auch **ile**: *Ali ile Ayşe*.
- Bei Fragen oft zwei Fragen: *Çay mı, kahve mi?*
- **yani** ist auch ein typisches Füllwort: *Yani … bilmiyorum.*`,
    bs: `## Povezivanje rečenica

| veznik | značenje | primjer |
|---|---|---|
| **ve** | i | *Çay ve kahve içtik.* |
| **ama / fakat / ancak** | ali (ancak = formalno) | *Yorgunum ama mutluyum.* |
| **çünkü** | jer, zato što | *Gelmedim, çünkü hastaydım.* |
| **bu yüzden / onun için** | zato, zbog toga | *Hastaydım, bu yüzden gelmedim.* |
| **yani** | to jest, dakle | *Yarın, yani cuma günü.* |
| **veya / ya da** | ili | *Çay ya da kahve?* |
| **sonra** | zatim, poslije | *Yemek yedik, sonra yürüdük.* |
| **ayrıca** | osim toga | *Ayrıca İngilizce biliyorum.* |

### Savjeti
- Glagol je u turskom **uvijek** na kraju, i poslije **çünkü**: *…, çünkü otobüs gelmedi.*
- Između dvije imenice može i **ile**: *Ali ile Ayşe* (Ali i Ayşe).
- „Ili“ u pitanjima: *Çay mı, kahve mi?*
- **yani** je i čest poštapalica: *Yani … bilmiyorum* – kao bosansko „ono, mislim“.
- Mnoge riječi su poznate i iz bosanskog: *ama* (ama, ali), *yani*.`,
  },
  rules: [
    ['ve, ama, ya da // ve, ama, ya da // ve, ama, ya da', 'Link words and clauses. // Verbinden Wörter und Sätze. // Povezuju riječi i rečenice.', [
      ['Türkçe zor ama çok güzel.', 'Turkish is hard but very beautiful. // Türkisch ist schwer, aber sehr schön. // Turski je težak, ali jako lijep.'],
      ['Otobüsle ya da metroyla gidebilirsin.', 'You can go by bus or by metro. // Du kannst mit dem Bus oder der U-Bahn fahren. // Možeš ići autobusom ili metroom.'],
    ]],
    ['çünkü vs. bu yüzden // çünkü vs. bu yüzden // çünkü i bu yüzden', 'çünkü: result, çünkü reason. bu yüzden: reason, bu yüzden result. // çünkü: Folge, çünkü Grund. bu yüzden: Grund, bu yüzden Folge. // çünkü: posljedica, çünkü uzrok. bu yüzden: uzrok, bu yüzden posljedica.', [
      ['Taksiye bindim, çünkü geç kaldım.', 'I took a taxi because I was late. // Ich habe ein Taxi genommen, weil ich spät dran war. // Uzeo sam taksi jer sam kasnio.'],
      ['Geç kaldım, bu yüzden taksiye bindim.', 'I was late, so I took a taxi. // Ich war spät dran, deshalb habe ich ein Taxi genommen. // Kasnio sam, zato sam uzeo taksi.'],
    ]],
  ],
  mist: [
    ['Ali ve Ayşe ve Mehmet ve ben geldik.', 'Ali, Ayşe, Mehmet ve ben geldik.', 'In a list, ve only before the last item. // In Aufzählungen ve nur vor dem letzten Glied. // U nabrajanju ve samo ispred posljednjeg člana.'],
    ['Hastaydım, çünkü gelmedim.', 'Hastaydım, bu yüzden gelmedim.', 'Reason first → bu yüzden. // Grund zuerst → bu yüzden. // Uzrok prvo → bu yüzden.'],
    ['Çay veya kahve mi?', 'Çay mı, kahve mi?', 'In questions use two mI particles. // In Fragen zwei mI. // U pitanjima dvije čestice mI.'],
  ],
  x: [
    C('correct_sentence_selection', 'I didn\'t go out because it was raining. // Ich bin nicht rausgegangen, weil es regnete. // Nisam izašao jer je padala kiša.', ['Dışarı çıkmadım, çünkü yağmur yağdı.', 'Dışarı çıkmadım, bu yüzden yağmur yağdı.', 'Çünkü dışarı çıkmadım, yağmur yağdı.'], 0),
    Z('fill_blank', 'Türkçe öğreniyorum, ___ Türkiye\'de çalışmak istiyorum. Kursum pahalı ___ çok iyi.', ['çünkü :: çünkü,ama,ya da', 'ama :: ama,çünkü,yani'], 'I\'m learning Turkish because I want to work in Türkiye. My course is expensive but very good. // Ich lerne Türkisch, weil ich in der Türkei arbeiten will. Mein Kurs ist teuer, aber sehr gut. // Učim turski jer želim raditi u Turskoj. Kurs mi je skup, ali jako dobar.'),
    M('word_matching', [['ve', 'and // und // i'], ['ama', 'but // aber // ali'], ['çünkü', 'because // weil // jer'], ['ya da', 'or // oder // ili'], ['bu yüzden', 'so // deshalb // zato']]),
  ],
  rel: 'conjunction-de-da question-particle-mi instrumental-ile opinion-expressions',
};
