const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-converb-ip', level: 'B1', cat: 'converbs',
  t: 'Linking actions with -(y)Ip: kalkıp kahvaltı yaptım // Handlungen verbinden mit -(y)Ip // Povezivanje radnji s -(y)Ip', tr: '-(y)ıp zarf-fiili',
  e: {
    en: `## -(y)Ip: "and (then)" between two verbs

**-(y)Ip** (*-ıp, -ip, -up, -üp*; after a vowel *-yıp …*) joins two actions that happen **one after the other** and share the **same subject, tense and person**. Only the **last verb** carries tense and person; the -(y)Ip verb "borrows" them.

| two sentences | with -(y)Ip |
|---|---|
| Kalktım. Kahvaltı yaptım. | Kalk**ıp** kahvaltı yaptım. – I got up and had breakfast. |
| Eve gideceğiz, dinleneceğiz. | Eve gid**ip** dinleneceğiz. – We'll go home and rest. |
| Otur! Bekle! | Otur**up** bekle. – Sit down and wait. |
| Markete uğra, ekmek al. | Markete uğra**yıp** ekmek al. |

### Negation
Negation on the last verb usually covers both: *Gelip görmedi.* – He didn't come and see. To negate only the first action, use **-mAdAn** (*without*): *Kahvaltı yapmadan çıktım.*

### Typical uses
- In stories, to move quickly: *Kapıyı açıp içeri girdi, çantasını masaya koyup oturdu.*
- Fixed pairs: *gidip gelmek* (to go back and forth), *oturup konuşmak*, *kalkıp gitmek* (to just get up and leave).
- **-Ip -mAdIğI** = whether (see noun clauses): *gelip gelmediğini.*
- **-Ip durmak** = keep doing: *Bağırıp duruyor.* – He keeps shouting.

### -(y)Ip vs. ve
*Kalktım ve kahvaltı yaptım* is possible, but -(y)Ip is more natural for closely connected actions. Use *ve* between nouns: *ekmek ve peynir.*`,
    de: `## -(y)Ip: „und (dann)“ zwischen zwei Verben

**-(y)Ip** verbindet zwei aufeinanderfolgende Handlungen mit **gleichem Subjekt, Tempus und Person**. Nur das **letzte Verb** trägt Zeit und Person.

*Kalkıp kahvaltı yaptım.* – Ich stand auf und frühstückte. *Eve gidip dinleneceğiz.* *Oturup bekle.* *Markete uğrayıp ekmek al.*

**Verneinung:** am letzten Verb, gilt meist für beide: *Gelip görmedi.* Nur die erste Handlung verneinen: **-mAdAn** (*ohne*): *Kahvaltı yapmadan çıktım.*

**Typisch:** in Erzählungen (*Kapıyı açıp içeri girdi*), feste Paare (*gidip gelmek, kalkıp gitmek*), **-Ip durmak** = ständig tun (*Bağırıp duruyor*), **-Ip -mAdIğI** = ob.

*ve* zwischen Nomen, -(y)Ip zwischen eng verbundenen Handlungen.`,
    bs: `## -(y)Ip: „i (onda)“ između dva glagola

**-(y)Ip** povezuje dvije uzastopne radnje s **istim subjektom, vremenom i licem**. Samo **zadnji glagol** nosi vrijeme i lice.

*Kalkıp kahvaltı yaptım.* – Ustao sam i doručkovao. *Eve gidip dinleneceğiz.* *Oturup bekle.* *Markete uğrayıp ekmek al.*

**Negacija:** na zadnjem glagolu, obično važi za oba: *Gelip görmedi.* Samo prvu radnju negirati: **-mAdAn** (*bez*): *Kahvaltı yapmadan çıktım.*

**Tipično:** u pričama (*Kapıyı açıp içeri girdi*), ustaljeni parovi (*gidip gelmek, kalkıp gitmek*), **-Ip durmak** = stalno raditi (*Bağırıp duruyor*), **-Ip -mAdIğI** = da li.

*ve* između imenica, -(y)Ip između blisko povezanih radnji.`,
  },
  rules: [
    ['-(y)Ip + final verb // + letztes Verb // + zadnji glagol', 'Same subject; last verb has tense and person. // Gleiches Subjekt. // Isti subjekat.', [
      ['Eve gelip duş aldım.', 'I came home and had a shower. // Ich kam heim und duschte. // Došao sam kući i istuširao se.'],
      ['Yarın erken kalkıp yola çıkacağız.', 'Tomorrow we\'ll get up early and set off. // Morgen stehen wir früh auf und fahren los. // Sutra ćemo rano ustati i krenuti.'],
    ]],
    ['-Ip durmak: keep doing // ständig tun // stalno raditi', 'ağlayıp duruyor, sorup duruyor', [
      ['Çocuk aynı soruyu sorup duruyor.', 'The child keeps asking the same question. // Das Kind stellt ständig dieselbe Frage. // Dijete stalno postavlja isto pitanje.'],
    ]],
  ],
  mist: [
    ['Kalktımıp kahvaltı yaptım.', 'Kalkıp kahvaltı yaptım.', 'No tense/person on the -(y)Ip verb. // Kein Tempus am -(y)Ip-Verb. // Bez vremena na -(y)Ip glagolu.'],
    ['Ben kalkıp sen kahvaltı yaptın.', 'Ben kalktım, sen kahvaltı yaptın.', 'Same subject needed. // Gleiches Subjekt nötig. // Potreban isti subjekat.'],
  ],
  x: [
    Z('affix_exercise', 'Kalk___ kahvaltı yaptım. · Markete uğra___ süt al. · Otur___ biraz dinlenelim.', ['ıp :: ıp,tım,arak', 'yıp :: yıp,ıp,yarak', 'up :: up,ur,arak']),
    I('sentence_transformation', 'Combine: Kapıyı açtı. İçeri girdi. → … // Verbinde. // Spoji.', 'Kapıyı açıp içeri girdi.'),
    C('correct_sentence_selection', 'We\'ll go out and eat something. // Wir gehen raus und essen etwas. // Izaći ćemo i nešto pojesti.', ['Dışarı çıkıp bir şey yiyeceğiz.', 'Dışarı çıkacağızıp bir şey yiyeceğiz.', 'Dışarı çıkıp bir şey yiyip.'], 0),
    M('word_matching', [['gidip gelmek', 'to go back and forth // hin und her fahren // ići tamo-amo'], ['kalkıp gitmek', 'to just get up and leave // einfach aufstehen und gehen // ustati i otići'], ['sorup durmak', 'to keep asking // ständig fragen // stalno pitati']]),
  ],
  rel: 'converb-erek converb-meden before-after-clauses',
};
