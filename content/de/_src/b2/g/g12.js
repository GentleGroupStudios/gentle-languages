const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-word-order-midfield', cat: 'word-order',
  title: 'Word order in the middle field // Orta alanda sözcük sırası // Red riječi u srednjem polju',
  exp: {
    en: `The **middle field** (Mittelfeld) is everything between the conjugated verb (position 2) and the end of the clause (infinitive, participle, separable prefix). At B2 you need to place many elements there naturally.

**1. Pronouns come first** – right after the verb – in the order **nominative → accusative → dative**:
*Ich habe **es ihm** gestern gegeben.* · *Gestern hat **sie es mir** erklärt.*

**2. Nouns: dative before accusative** – unless the accusative is a pronoun:
*Ich habe **meiner Oma das Handy** geschenkt.* → *Ich habe **es meiner Oma** geschenkt.*

**3. Adverbials: te-ka-mo-lo** – **te**mporal (when) → **ka**usal (why) → **mo**dal (how) → **lo**kal (where):
*Ich fahre **morgen wegen des Streiks mit dem Rad zur Arbeit**.*
This is a tendency, not a law: what is **new or important** tends to move **to the right**, close to the end of the clause.

**4. nicht** stands before the element it negates; when it negates the whole clause it goes as far right as possible, but before the second verb part and before directional or predicate elements: *Ich habe ihn gestern **nicht** angerufen.* · *Er fährt **nicht** nach Berlin.*

**5. Given → new:** known information (pronouns, definite nouns) stands left, new information (indefinite nouns, focus) right: *Ich habe **dem Kollegen** gestern **einen langen Brief** geschrieben.*`,
    tr: `**Orta alan** (Mittelfeld), çekimli fiil (2. konum) ile cümle sonu (mastar, ortaç, ayrılabilen ön ek) arasındaki her şeydir. B2'de burada birçok öğeyi doğal biçimde yerleştirmeniz gerekir.

**1. Zamirler önce gelir** – fiilden hemen sonra – sıra **nominatif → akkusatif → datif**:
*Ich habe **es ihm** gestern gegeben.* — Onu ona dün verdim.

**2. İsimlerde: datif akkusatiften önce** – akkusatif zamir değilse:
*Ich habe **meiner Oma das Handy** geschenkt.* → *Ich habe **es meiner Oma** geschenkt.*

**3. Zarf tümleçleri: te-ka-mo-lo** – **te**mporal (ne zaman) → **ka**usal (neden) → **mo**dal (nasıl) → **lo**kal (nerede/nereye):
*Ich fahre **morgen wegen des Streiks mit dem Rad zur Arbeit**.* — Yarın grev yüzünden işe bisikletle gidiyorum.
Bu bir eğilimdir, kesin kural değil: **yeni ya da önemli** bilgi cümle sonuna doğru **sağa** kayar.

**4. nicht** olumsuzladığı öğenin önüne gelir; tüm cümleyi olumsuzluyorsa olabildiğince sağda, ama ikinci fiil parçasından ve yön/yüklem öğelerinden önce durur: *Ich habe ihn gestern **nicht** angerufen.*

**5. Bilinen → yeni:** bilinen bilgi solda, yeni bilgi sağda durur. Türkçede de yeni bilgi fiilin hemen önüne gelir – benzer bir mantık.`,
    bs: `**Srednje polje** (Mittelfeld) je sve između konjugovanog glagola (pozicija 2) i kraja rečenice (infinitiv, particip, odvojivi prefiks). Na nivou B2 trebate tu prirodno rasporediti mnogo elemenata.

**1. Zamjenice dolaze prve** – odmah iza glagola – redom **nominativ → akuzativ → dativ**:
*Ich habe **es ihm** gestern gegeben.* — Dao sam mu to juče.

**2. Imenice: dativ prije akuzativa** – osim ako je akuzativ zamjenica:
*Ich habe **meiner Oma das Handy** geschenkt.* → *Ich habe **es meiner Oma** geschenkt.*

**3. Priloške odredbe: te-ka-mo-lo** – **te**mporalno (kada) → **ka**uzalno (zašto) → **mo**dalno (kako) → **lo**kalno (gdje/kamo):
*Ich fahre **morgen wegen des Streiks mit dem Rad zur Arbeit**.* — Sutra zbog štrajka idem biciklom na posao.
To je tendencija, ne zakon: ono što je **novo ili važno** pomjera se **udesno**, prema kraju rečenice.

**4. nicht** stoji ispred elementa koji negira; kad negira cijelu rečenicu, ide što dalje udesno, ali ispred drugog dijela glagola i ispred odredbi smjera/predikata: *Ich habe ihn gestern **nicht** angerufen.*

**5. Poznato → novo:** poznata informacija stoji lijevo, nova desno. Za razliku od bosanskog, gdje su enklitike (mu, ga, je) na drugom mjestu, njemačke zamjenice stoje odmah iza glagola.`,
  },
  rules: [
    ['Pronouns: Nom → Akk → Dat // Zamirler: Nom → Akk → Dat // Zamjenice: Nom → Akk → Dat',
     'Pronouns right after the verb. // Zamirler fiilden hemen sonra. // Zamjenice odmah iza glagola.',
     [['Hast du es ihr schon gesagt?', "Have you told her yet? // Ona söyledin mi? // Jesi li joj već rekao?"]]],
    ['te – ka – mo – lo // te – ka – mo – lo // te – ka – mo – lo', 'when – why – how – where // ne zaman – neden – nasıl – nerede // kada – zašto – kako – gdje',
     [['Sie ist letztes Jahr aus gesundheitlichen Gründen schweren Herzens ins Heim gezogen.', "Last year, for health reasons, she moved into the care home with a heavy heart. // Geçen yıl sağlık nedenleriyle, ağır bir yürekle huzurevine taşındı. // Prošle godine se iz zdravstvenih razloga teška srca preselila u dom."]]],
    ['Noun objects: Dat → Akk // İsim nesneler: Dat → Akk // Imeničke dopune: Dat → Akk',
     'Unless the accusative is a pronoun. // Akkusatif zamir değilse. // Osim ako je akuzativ zamjenica.',
     [['Die Enkelin erklärt dem Großvater die App.', "The granddaughter explains the app to her grandfather. // Torun dedesine uygulamayı açıklıyor. // Unuka djedu objašnjava aplikaciju."]]],
  ],
  mist: [
    ['Ich habe gestern ihm es gegeben.', 'Ich habe es ihm gestern gegeben.', 'Pronouns first, Akk before Dat. // Önce zamirler, Akk Dat\'tan önce. // Prvo zamjenice, Akk prije Dat.'],
    ['Ich fahre zur Arbeit morgen mit dem Rad.', 'Ich fahre morgen mit dem Rad zur Arbeit.', 'Time early, place late (te-ka-mo-lo). // Zaman önde, yer sonda. // Vrijeme rano, mjesto kasno.'],
    ['Ich habe nicht ihn gestern angerufen.', 'Ich habe ihn gestern nicht angerufen.', 'Sentence negation: nicht far right. // Cümle olumsuzluğu: nicht sağda. // Negacija rečenice: nicht desno.'],
  ],
  x: [
    O('word_ordering', 'Bilden Sie den Satz.', 'Ich || habe || es || ihr || gestern || gezeigt.'),
    O('word_ordering', 'Bilden Sie den Satz (te-ka-mo-lo).', 'Wir || fahren || am Wochenende || wegen der Hitze || mit dem Zug || an die Ostsee.'),
    C('correct_sentence_selection', 'Welcher Satz ist am natürlichsten?', ['Hast du es deiner Mutter schon erzählt?', 'Hast du deiner Mutter es schon erzählt?', 'Hast du schon es deiner Mutter erzählt?'], 0),
    I('grammar_correction', 'Korrigieren Sie: Er hat gestern ihr es geschickt.', ['Er hat es ihr gestern geschickt.']),
  ],
  rel: ['de-g-word-order-objects', 'de-g-word-order-v2', 'de-g-vorfeld-emphasis'],
},
];
