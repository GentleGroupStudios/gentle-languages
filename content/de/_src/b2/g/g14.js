const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-infinitive-past', cat: 'verbs',
  title: 'The past infinitive: gemacht zu haben, gekommen zu sein // Geçmiş mastar: gemacht zu haben, gekommen zu sein // Prošli infinitiv: gemacht zu haben, gekommen zu sein',
  exp: {
    en: `The **past infinitive** (Infinitiv Perfekt) = **participle II + haben/sein**. It shows that an action happened **before** another one.

**1. With zu – earlier action in an infinitive clause**
*Er bedauert, die Daten nicht **geprüft zu haben**.* (He regrets not having checked the data.)
*Sie ist froh, rechtzeitig **angekommen zu sein**.*
Compare: *Er hofft, die Daten zu prüfen.* (later/same time) ↔ *Er gibt zu, die Daten gefälscht zu haben.* (earlier)
Use *sein* with the same verbs as in the perfect tense (movement, change of state).

**2. With modal verbs – claims and assumptions about the past** (subjective use)
- **sollen** + past inf. = it is said / reported: *Er **soll** die Ergebnisse **gefälscht haben**.* (He is said to have falsified the results.)
- **wollen** + past inf. = he claims himself: *Sie **will** nichts **gewusst haben**.* (She claims to have known nothing.)
- **müssen / dürfte / könnte** + past inf. = degrees of certainty: *Das **muss** ein Fehler **gewesen sein**.*

**3. Typical verbs and phrases before a past infinitive:** *bedauern, zugeben, bestreiten, behaupten, sich erinnern, stolz sein, froh sein, es ist ein Fehler …*

Passive past infinitive (formal): *Er behauptet, nicht **informiert worden zu sein**.*`,
    tr: `**Geçmiş mastar** (Infinitiv Perfekt) = **Partizip II + haben/sein**. Bir eylemin başka bir eylemden **önce** gerçekleştiğini gösterir.

**1. zu ile – mastar yan cümlesinde önceki eylem**
*Er bedauert, die Daten nicht **geprüft zu haben**.* — Verileri kontrol etmemiş olmaktan pişman.
*Sie ist froh, rechtzeitig **angekommen zu sein**.* — Zamanında varmış olmaktan memnun.
Karşılaştırın: *Er hofft, die Daten zu prüfen.* (sonra) ↔ *Er gibt zu, die Daten gefälscht zu haben.* (önce)
*sein*, Perfekt'te *sein* alan fiillerle kullanılır.

**2. Kiplik fiillerle – geçmişe dair iddia ve tahminler**
- **sollen** + geçmiş mastar = söylendiğine göre: *Er **soll** die Ergebnisse **gefälscht haben**.* — Sonuçları tahrif ettiği söyleniyor (-mış).
- **wollen** + geçmiş mastar = kendisi iddia ediyor: *Sie **will** nichts **gewusst haben**.* — Hiçbir şey bilmediğini iddia ediyor.
- **müssen / dürfte / könnte** + geçmiş mastar = kesinlik dereceleri: *Das **muss** ein Fehler **gewesen sein**.* — Bu bir hata olmalı.

Türkçedeki duyulan geçmiş *-mış* eki bu *sollen* kullanımına çok yakındır. Tipik fiiller: *bedauern, zugeben, bestreiten, behaupten, sich erinnern*. Edilgen biçim (resmî): *Er behauptet, nicht **informiert worden zu sein**.*`,
    bs: `**Prošli infinitiv** (Infinitiv Perfekt) = **particip II + haben/sein**. Pokazuje da se radnja desila **prije** neke druge.

**1. Sa zu – ranija radnja u infinitivnoj rečenici**
*Er bedauert, die Daten nicht **geprüft zu haben**.* — Žali što nije provjerio podatke.
*Sie ist froh, rechtzeitig **angekommen zu sein**.* — Drago joj je što je stigla na vrijeme.
Uporedite: *Er hofft, die Daten zu prüfen.* (kasnije) ↔ *Er gibt zu, die Daten gefälscht zu haben.* (ranije)
*sein* se koristi s istim glagolima kao u perfektu.

**2. S modalnim glagolima – tvrdnje i pretpostavke o prošlosti**
- **sollen** + prošli inf. = navodno: *Er **soll** die Ergebnisse **gefälscht haben**.* — Navodno je krivotvorio rezultate.
- **wollen** + prošli inf. = tvrdi sam: *Sie **will** nichts **gewusst haben**.* — Tvrdi da ništa nije znala.
- **müssen / dürfte / könnte** + prošli inf. = stepeni sigurnosti: *Das **muss** ein Fehler **gewesen sein**.* — To je sigurno bila greška.

Tipični glagoli: *bedauern, zugeben, bestreiten, behaupten, sich erinnern*. Pasivni oblik (formalno): *Er behauptet, nicht **informiert worden zu sein**.* — Tvrdi da nije bio obaviješten.`,
  },
  rules: [
    ['participle II + zu haben/sein // Partizip II + zu haben/sein // particip II + zu haben/sein', 'earlier action // önceki eylem // ranija radnja',
     [['Ich erinnere mich, ihn schon einmal gesehen zu haben.', "I remember having seen him before. // Onu daha önce gördüğümü hatırlıyorum. // Sjećam se da sam ga već jednom vidio."]]],
    ['sollen + past infinitive // sollen + geçmiş mastar // sollen + prošli infinitiv', 'reported claim // aktarılan iddia // prenesena tvrdnja',
     [['Die Forscherin soll Daten erfunden haben.', "The researcher is said to have invented data. // Araştırmacının veri uydurduğu söyleniyor. // Istraživačica je navodno izmislila podatke."]]],
    ['wollen + past infinitive // wollen + geçmiş mastar // wollen + prošli infinitiv', 'own (doubtful) claim // kendi (şüpheli) iddiası // vlastita (sumnjiva) tvrdnja',
     [['Er will von den Fehlern nichts bemerkt haben.', "He claims not to have noticed the errors. // Hataları hiç fark etmediğini iddia ediyor. // Tvrdi da nije primijetio greške."]]],
  ],
  mist: [
    ['Er gibt zu, die Daten zu fälschen haben.', 'Er gibt zu, die Daten gefälscht zu haben.', 'participle + zu haben. // ortaç + zu haben. // particip + zu haben.'],
    ['Sie ist froh, pünktlich angekommen zu haben.', 'Sie ist froh, pünktlich angekommen zu sein.', 'ankommen takes sein. // ankommen sein alır. // ankommen ide sa sein.'],
  ],
  x: [
    I('sentence_transformation', 'Formen Sie um: Er bedauert, dass er nicht nachgefragt hat.', ['Er bedauert, nicht nachgefragt zu haben.']),
    I('sentence_transformation', 'Mit „sollen“: Man sagt, dass der Professor die Studie abgeschrieben hat.', ['Der Professor soll die Studie abgeschrieben haben.']),
    C('correct_sentence_selection', 'Sie bestreitet, zu spät ___.', ['gekommen zu sein', 'gekommen zu haben', 'zu kommen sein'], 0),
    C('mc_comprehension', '„Er will nichts gewusst haben.“ bedeutet:', ['Er behauptet, dass er nichts wusste.', 'Er möchte nichts wissen.', 'Man sagt, dass er nichts wusste.'], 0),
  ],
  rel: ['de-g-infinitive-with-zu', 'de-g-subjective-modal-verbs', 'de-g-modal-verbs-perfect'],
},
];
