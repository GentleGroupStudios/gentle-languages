const { C, Z, I, O, M, K } = require('../h');

module.exports = [
{
  id: 'de-g-temporal-clauses', cat: 'conjunctions',
  title: 'Temporal clauses: nachdem, bevor, während, seit, bis, sobald // Zaman yan cümleleri: nachdem, bevor, während, seit, bis, sobald // Vremenske rečenice: nachdem, bevor, während, seit, bis, sobald',
  exp: {
    en: `Temporal conjunctions send the verb to the **end** of their clause:

| conjunction | meaning | tense tip |
|---|---|---|
| **nachdem** | after | earlier action: Perfekt (present main clause) or **Plusquamperfekt** (past main clause) |
| **bevor** | before | same tense in both clauses |
| **während** | while | simultaneous actions |
| **seit(dem)** | since | often present tense for ongoing situations |
| **bis** | until | |
| **sobald** | as soon as | |
| **solange** | as long as | |

- ***Nachdem** ich das Update **installiert hatte**, stürzte der Computer ab.*
- ***Bevor** Sie anrufen, starten Sie das Gerät bitte neu.*
- ***Seit** ich in München **wohne**, fahre ich Fahrrad.* (English: *Since I've lived …* — German uses the present!)
- *Ich warte, **bis** du **kommst**.*

**Tense with nachdem:** Präsens ↔ Perfekt, Präteritum/Perfekt ↔ Plusquamperfekt.

Don't mix up *nachdem* (conjunction) and *nach* (preposition: *nach dem Update*), *bevor* and *vor* (*vor dem Essen*), *seit* (conj. and prep.).`,
    tr: `Zaman bağlaçları fiili yan cümlenin **sonuna** gönderir. Türkçede bunlar çoğu zaman fiile eklenen eklerle anlatılır:

| bağlaç | anlam | zaman ipucu |
|---|---|---|
| **nachdem** | -dıktan sonra | önceki eylem: Perfekt (ana cümle şimdiki) ya da **Plusquamperfekt** (ana cümle geçmiş) |
| **bevor** | -meden önce | iki cümlede aynı zaman |
| **während** | -ırken | eşzamanlı eylemler |
| **seit(dem)** | -dığından beri | süren durumlar için çoğunlukla şimdiki zaman |
| **bis** | -ene kadar | |
| **sobald** | -ır -maz | |
| **solange** | -dığı sürece | |

- ***Nachdem** ich das Update **installiert hatte**, stürzte der Computer ab.* — Güncellemeyi **yükledikten sonra** bilgisayar çöktü.
- ***Bevor** Sie anrufen, starten Sie das Gerät bitte neu.* — **Aramadan önce** cihazı yeniden başlatın.
- ***Seit** ich in München **wohne**, fahre ich Fahrrad.* — Münih'te **yaşadığımdan beri** bisiklete biniyorum.
- *Ich warte, **bis** du **kommst**.* — Sen **gelene kadar** beklerim.

Türkçede bu bilgi fiilin sonundaki ekte (*-dıktan sonra*), Almancada ise cümlenin başındaki bağlaçtadır — fiil yine de sona gider, tıpkı Türkçede olduğu gibi!`,
    bs: `Vremenski veznici šalju glagol na **kraj** svoje rečenice:

| veznik | značenje | savjet za vrijeme |
|---|---|---|
| **nachdem** | nakon što | ranija radnja: Perfekt (glavna u prezentu) ili **Plusquamperfekt** (glavna u prošlosti) |
| **bevor** | prije nego što | isto vrijeme u obje rečenice |
| **während** | dok | istovremene radnje |
| **seit(dem)** | otkad | za radnje koje traju često prezent |
| **bis** | dok (ne), sve dok | |
| **sobald** | čim | |
| **solange** | dokle god | |

- ***Nachdem** ich das Update **installiert hatte**, stürzte der Computer ab.* — **Nakon što sam** instalirao ažuriranje, računar se srušio.
- ***Bevor** Sie anrufen, starten Sie das Gerät bitte neu.* — **Prije nego što** nazovete, ponovo pokrenite uređaj.
- ***Seit** ich in München **wohne**, fahre ich Fahrrad.* — **Otkad** živim u Münchenu, vozim bicikl.
- *Ich warte, **bis** du **kommst**.* — Čekam **dok ne** dođeš.

Pazite: bosansko "dok ne dođeš" ima negaciju, njemačko *bis du kommst* **nema**! A "dok" u smislu istovremenosti je *während*.`,
  },
  rules: [
    ['nachdem: tense shift // nachdem: zaman kayması // nachdem: pomak vremena',
     'nachdem-clause is one step further in the past than the main clause. // nachdem cümlesi ana cümleden bir adım daha geçmiştedir. // nachdem-rečenica je za korak dalje u prošlosti od glavne.',
     [['Nachdem ich gegessen habe, mache ich einen Spaziergang.', 'After I have eaten, I go for a walk. // Yemek yedikten sonra yürüyüşe çıkarım. // Nakon što jedem, idem u šetnju.'],
      ['Nachdem er angerufen hatte, kam der Techniker.', 'After he had called, the technician came. // O aradıktan sonra teknisyen geldi. // Nakon što je on nazvao, došao je tehničar.']]],
    ['während, seit, bis, sobald // während, seit, bis, sobald // während, seit, bis, sobald',
     'All verb-final. // Hepsinde fiil sonda. // Svi traže glagol na kraju.',
     [['Während ich telefonierte, ging das Licht aus.', 'While I was on the phone, the light went out. // Telefonla konuşurken ışık söndü. // Dok sam telefonirao, nestalo je svjetla.'],
      ['Sobald das Ersatzteil da ist, rufen wir Sie an.', 'As soon as the spare part arrives, we\'ll call you. // Yedek parça gelir gelmez sizi arayacağız. // Čim stigne rezervni dio, nazvat ćemo vas.']]],
  ],
  mist: [
    ['Nach ich gegessen hatte, …', 'Nachdem ich gegessen hatte, …', 'Before a clause: nachdem; nach only before nouns. // Cümleden önce nachdem; nach yalnızca isimden önce. // Ispred rečenice nachdem; nach samo ispred imenice.'],
    ['Seit ich in Wien habe gewohnt, …', 'Seit ich in Wien wohne, …', 'Ongoing situation: present tense, verb at the end. // Süren durum: şimdiki zaman, fiil sonda. // Radnja koja traje: prezent, glagol na kraju.'],
    ['Ich warte, bis du nicht kommst.', 'Ich warte, bis du kommst.', 'No negation after bis. // bis\'ten sonra olumsuzluk yok. // Bez negacije poslije bis.'],
  ],
  x: [
    Z('multiple_blanks', '___ ich das neue Programm installiert hatte, funktionierte der Drucker nicht mehr. ___ ich die Hotline anrief, suchte ich im Internet nach einer Lösung. ___ ich telefonierte, löste sich das Problem plötzlich von selbst.', [['Nachdem', ['Nachdem', 'Bevor', 'Während']], ['Bevor', ['Nachdem', 'Bevor', 'Seit']], ['Während', ['Während', 'Bis', 'Seit']]]),
    C('tense_selection', 'Nachdem der Techniker das Kabel ___, lief alles wieder.', ['ausgetauscht hatte', 'austauscht', 'ausgetauscht hat'], 0),
    M('word_matching', [['nachdem', 'after // -dıktan sonra // nakon što'], ['bevor', 'before // -meden önce // prije nego što'], ['während', 'while // -ırken // dok'], ['seit', 'since // -dığından beri // otkad'], ['sobald', 'as soon as // -ır -maz // čim'], ['bis', 'until // -ene kadar // dok ne']]),
    I('sentence_transformation', 'Mit sobald: Die Reparatur ist fertig. Wir informieren Sie.', ['Sobald die Reparatur fertig ist, informieren wir Sie.', 'Wir informieren Sie, sobald die Reparatur fertig ist.']),
  ],
  rel: ['de-g-plusquamperfekt', 'de-g-als-wenn', 'de-g-subordinate-clauses'],
},
{
  id: 'de-g-consecutive-clauses', cat: 'conjunctions',
  title: 'Consequences: sodass, so … dass, deshalb, folglich // Sonuç: sodass, so … dass, deshalb, folglich // Posljedice: sodass, so … dass, deshalb, folglich',
  exp: {
    en: `To express a **consequence** (*so that / so … that / therefore*):

**sodass / so dass** (conjunction, verb at the end):
*Der Zug hatte Verspätung, **sodass** ich den Termin **verpasst habe**.* — …, so I missed the appointment.

**so + adjective/adverb … dass** (emphasis on the degree):
*Es regnete **so** stark, **dass** das Konzert **ausfiel**.* — It rained so heavily that …

**Adverbs of consequence** (verb in position 2 right after them): **deshalb, deswegen, daher, darum, also, folglich** (formal):
*Es regnete stark. **Folglich fiel** das Konzert aus.*

| sodass / so … dass | deshalb, daher, folglich |
|---|---|
| …, sodass + … + **verb** | **Deshalb + verb** + subject … |

Don't confuse **sodass** (result) with **damit** (purpose): *Ich spreche laut, **damit** alle mich hören* (I want that) vs. *Ich sprach laut, **sodass** alle mich hörten* (that was the result).`,
    tr: `**Sonuç** bildirmek için (*bu yüzden / o kadar … ki*):

**sodass / so dass** (bağlaç, fiil sonda):
*Der Zug hatte Verspätung, **sodass** ich den Termin **verpasst habe**.* — Tren gecikti, **bu yüzden** randevuyu kaçırdım.

**so + sıfat/zarf … dass** (derece vurgusu): Türkçedeki **o kadar … ki** yapısının aynısı!
*Es regnete **so** stark, **dass** das Konzert **ausfiel**.* — **O kadar** şiddetli yağmur yağdı **ki** konser iptal oldu.

**Sonuç zarfları** (hemen ardından 2. sırada fiil): **deshalb, deswegen, daher, darum, also, folglich** (resmî):
*Es regnete stark. **Folglich fiel** das Konzert aus.* — Şiddetli yağmur yağdı. **Dolayısıyla** konser iptal oldu.

| sodass / so … dass | deshalb, daher, folglich |
|---|---|
| …, sodass + … + **fiil** | **Deshalb + fiil** + özne … |

**sodass** (sonuç) ile **damit** (amaç) karıştırılmamalı: *damit alle mich hören* — herkes **duysun diye** / *sodass alle mich hörten* — **böylece** herkes duydu.`,
    bs: `Za izražavanje **posljedice** (*tako da / toliko … da / zato*):

**sodass / so dass** (veznik, glagol na kraju):
*Der Zug hatte Verspätung, **sodass** ich den Termin **verpasst habe**.* — Voz je kasnio, **tako da** sam propustio termin.

**so + pridjev/prilog … dass** (naglašava stepen), kao bosansko **toliko … da**:
*Es regnete **so** stark, **dass** das Konzert **ausfiel**.* — Padala je **toliko** jaka kiša **da** je koncert otkazan.

**Prilozi posljedice** (odmah iza njih glagol na 2. mjestu): **deshalb, deswegen, daher, darum, also, folglich** (formalno):
*Es regnete stark. **Folglich fiel** das Konzert aus.* — Padala je jaka kiša. **Prema tome / Stoga** je koncert otkazan.

| sodass / so … dass | deshalb, daher, folglich |
|---|---|
| …, sodass + … + **glagol** | **Deshalb + glagol** + subjekat … |

Ne miješajte **sodass** (posljedica) i **damit** (namjera): *damit alle mich hören* — **da bi** me svi čuli / *sodass alle mich hörten* — **tako da** su me svi čuli.

Pažnja: *also* znači "dakle, znači", ne "također" (to je *auch*).`,
  },
  rules: [
    ['sodass and so … dass // sodass ve so … dass // sodass i so … dass',
     'Comma, conjunction, verb at the end. // Virgül, bağlaç, fiil sonda. // Zarez, veznik, glagol na kraju.',
     [['Ich war so müde, dass ich im Bus eingeschlafen bin.', 'I was so tired that I fell asleep on the bus. // O kadar yorgundum ki otobüste uyuyakaldım. // Bio sam toliko umoran da sam zaspao u autobusu.']]],
    ['deshalb, daher, folglich: verb in position 2 // deshalb, daher, folglich: fiil 2. sırada // deshalb, daher, folglich: glagol na 2. mjestu',
     'They are adverbs, not conjunctions. // Bunlar bağlaç değil zarftır. // To su prilozi, ne veznici.',
     [['Das Formular war unvollständig. Daher konnten wir Ihren Antrag nicht bearbeiten.', 'The form was incomplete. Therefore we could not process your application. // Form eksikti. Bu nedenle başvurunuzu işleme alamadık. // Formular je bio nepotpun. Stoga nismo mogli obraditi vaš zahtjev.']]],
  ],
  mist: [
    ['Es war kalt, sodass wir blieben zu Hause.', 'Es war kalt, sodass wir zu Hause blieben.', 'sodass → verb at the end. // sodass → fiil sonda. // sodass → glagol na kraju.'],
    ['Ich war krank, deshalb ich bin nicht gekommen.', 'Ich war krank, deshalb bin ich nicht gekommen.', 'deshalb + verb + subject. // deshalb + fiil + özne. // deshalb + glagol + subjekat.'],
    ['Er sprach so leise, sodass niemand ihn verstand.', 'Er sprach so leise, dass niemand ihn verstand.', 'so + adjective … dass (not sodass). // so + sıfat … dass (sodass değil). // so + pridjev … dass (ne sodass).'],
  ],
  x: [
    Z('fill_blank', 'Die E-Mail war ___ unhöflich, ___ der Kunde sich beschwert hat.', [['so', ['so', 'sodass', 'deshalb']], ['dass', ['dass', 'sodass', 'damit']]]),
    I('sentence_transformation', 'Mit sodass: Mein Akku war leer. Ich konnte nicht anrufen.', ['Mein Akku war leer, sodass ich nicht anrufen konnte.', 'Mein Akku war leer, so dass ich nicht anrufen konnte.']),
    I('sentence_transformation', 'Mit folglich: Der Flug wurde gestrichen. Wir übernachteten in Frankfurt.', ['Der Flug wurde gestrichen. Folglich übernachteten wir in Frankfurt.', 'Der Flug wurde gestrichen, folglich übernachteten wir in Frankfurt.']),
    K('word_categorization', [['Verb am Ende', ['sodass', 'so … dass', 'weil']], ['Verb auf Position 2', ['deshalb', 'folglich', 'daher']]]),
  ],
  rel: ['de-g-connecting-adverbs', 'de-g-um-zu-damit', 'de-g-subordinate-clauses'],
},
{
  id: 'de-g-je-desto', cat: 'comparison',
  title: 'je … desto / umso // je … desto / umso // je … desto / umso',
  exp: {
    en: `**je + comparative …, desto/umso + comparative …** = *the more …, the more …*:
***Je länger** ich hier **lebe**, **desto besser verstehe** ich die Leute.* — The longer I live here, the better I understand people.

**Word order is the tricky part:**
1. **je** + comparative + … + **verb at the end** (subordinate clause)
2. **desto/umso** + comparative + **verb** + subject (main clause, verb in position 2 of its clause)

- *Je mehr du übst, desto sicherer wirst du.*
- *Je früher wir losfahren, umso weniger Stau gibt es.*

With nouns: *Je **mehr Zeit** ich habe, desto **mehr Bücher** lese ich.*

The short form works as in English: *Je früher, desto besser!* — The sooner, the better!`,
    tr: `**je + karşılaştırma …, desto/umso + karşılaştırma …** = *ne kadar çok …, o kadar …*:
***Je länger** ich hier **lebe**, **desto besser verstehe** ich die Leute.* — Burada **ne kadar uzun** yaşarsam, insanları **o kadar iyi** anlıyorum.

Türkçedeki **-dıkça** eki de aynı anlamı verir: *Burada yaşadıkça insanları daha iyi anlıyorum.*

**Zor olan sözcük sırasıdır:**
1. **je** + karşılaştırma + … + **fiil sonda** (yan cümle)
2. **desto/umso** + karşılaştırma + **fiil** + özne (ana cümle)

- *Je mehr du übst, desto sicherer wirst du.* — Pratik yaptıkça kendinden daha emin olursun.
- *Je früher wir losfahren, umso weniger Stau gibt es.* — Ne kadar erken çıkarsak o kadar az trafik olur.

İsimlerle: *Je **mehr Zeit** ich habe, desto **mehr Bücher** lese ich.*

Kısa biçim: *Je früher, desto besser!* — Ne kadar erken, o kadar iyi!`,
    bs: `**je + komparativ …, desto/umso + komparativ …** = *što više …, to više …*:
***Je länger** ich hier **lebe**, **desto besser verstehe** ich die Leute.* — **Što duže** živim ovdje, **to bolje** razumijem ljude.

Struktura je ista kao u bosanskom "**što … to**" — samo pazite na red riječi:
1. **je** + komparativ + … + **glagol na kraju** (zavisna rečenica)
2. **desto/umso** + komparativ + **glagol** + subjekat (glavna rečenica)

- *Je mehr du übst, desto sicherer wirst du.* — Što više vježbaš, to si sigurniji.
- *Je früher wir losfahren, umso weniger Stau gibt es.* — Što ranije krenemo, to je manje gužve.

S imenicama: *Je **mehr Zeit** ich habe, desto **mehr Bücher** lese ich.*

Kratki oblik: *Je früher, desto besser!* — Što prije, to bolje!`,
  },
  rules: [
    ['je … verb at the end, desto … verb + subject // je … fiil sonda, desto … fiil + özne // je … glagol na kraju, desto … glagol + subjekat',
     'The comparative comes directly after je and after desto/umso. // Karşılaştırma doğrudan je ve desto/umso\'dan sonra gelir. // Komparativ dolazi odmah iza je i iza desto/umso.',
     [['Je älter man wird, desto schneller vergeht die Zeit.', 'The older you get, the faster time passes. // İnsan yaşlandıkça zaman daha hızlı geçer. // Što smo stariji, to vrijeme brže prolazi.'],
      ['Je besser mein Deutsch wurde, umso mehr Freunde fand ich.', 'The better my German got, the more friends I found. // Almancam iyileştikçe daha çok arkadaş buldum. // Što mi je njemački bio bolji, to sam više prijatelja nalazio.']]],
  ],
  mist: [
    ['Je mehr ich lerne, desto ich verstehe mehr.', 'Je mehr ich lerne, desto mehr verstehe ich.', 'desto + comparative + verb. // desto + karşılaştırma + fiil. // desto + komparativ + glagol.'],
    ['Je ich mehr lerne, …', 'Je mehr ich lerne, …', 'Comparative right after je. // Karşılaştırma hemen je\'den sonra. // Komparativ odmah iza je.'],
    ['Je mehr ich lerne, je besser spreche ich.', 'Je mehr ich lerne, desto besser spreche ich.', 'Second part: desto or umso. // İkinci kısım: desto ya da umso. // Drugi dio: desto ili umso.'],
  ],
  x: [
    O('word_ordering', 'The more often I speak German, the less afraid I am. // Almanca konuştukça daha az korkuyorum. // Što češće govorim njemački, to se manje bojim.', 'Je || öfter || ich || Deutsch || spreche || , || desto || weniger || Angst || habe || ich'),
    I('sentence_transformation', 'Je … desto: Man reist viel. Man lernt viel über andere Kulturen.', ['Je mehr man reist, desto mehr lernt man über andere Kulturen.', 'Je mehr man reist, umso mehr lernt man über andere Kulturen.']),
    Z('fill_blank', 'Je ___ (gut) man eine Kultur kennt, desto ___ (wenig) Vorurteile hat man.', ['besser', 'weniger']),
    C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Je später es wird, desto müder werde ich.', 'Je später es wird, desto ich werde müder.', 'Je es später wird, desto müder werde ich.'], 0),
  ],
  rel: ['de-g-comparative-superlative', 'de-g-comparison', 'de-g-comparative-attributive'],
},
{
  id: 'de-g-comparison', cat: 'comparison',
  title: 'Comparing: als, wie, genauso … wie, anders als // Karşılaştırma: als, wie, genauso … wie, anders als // Poređenje: als, wie, genauso … wie, anders als',
  exp: {
    en: `Comparisons in German need the right **comparison word**:

| meaning | structure | example |
|---|---|---|
| more/less than | comparative + **als** | *In Spanien isst man **später als** in Deutschland.* |
| as … as | **(genau)so** + adjective + **wie** | *Die Menschen sind hier **genauso** freundlich **wie** bei uns.* |
| not as … as | **nicht so** + adjective + **wie** | *Der Winter ist **nicht so** kalt **wie** in Kanada.* |
| different from | **anders als** | *Hier feiert man Hochzeiten **anders als** in Bosnien.* |
| the same as | **derselbe/dieselbe/dasselbe wie** | *Wir haben **dasselbe** Problem **wie** ihr.* |
| similar to | **ähnlich wie** | |

Comparisons can also be **clauses** (verb at the end): *Das Essen war besser, **als** ich **gedacht hatte**.* / *Es ist nicht so einfach, **wie** es **aussieht**.*

Common mistake for English speakers: *than* = **als**, not *dann*. Colloquially you may hear *besser wie* — avoid it.`,
    tr: `Almancada karşılaştırma doğru **karşılaştırma sözcüğü** ister. Türkçede bu bilgi **-den** ekiyle (*Türkiye'den daha sıcak*) ya da **kadar** ile verilir:

| anlam | yapı | örnek |
|---|---|---|
| -den daha … | karşılaştırma + **als** | *In der Türkei isst man **später als** in Deutschland.* — Türkiye'de Almanya'**dan daha geç** yemek yenir. |
| … kadar | **(genau)so** + sıfat + **wie** | *Die Menschen sind hier **genauso** freundlich **wie** bei uns.* — Buradaki insanlar bizdekiler **kadar** cana yakın. |
| … kadar değil | **nicht so** + sıfat + **wie** | *Der Winter ist **nicht so** kalt **wie** in Erzurum.* |
| -den farklı | **anders als** | *Hier feiert man Hochzeiten **anders als** in der Türkei.* |
| … ile aynı | **derselbe/dieselbe/dasselbe wie** | *Wir haben **dasselbe** Problem **wie** ihr.* |
| … gibi, benzer | **ähnlich wie** | |

Türkçede karşılaştırılan sözcük önce gelir (*Almanya'dan daha geç*); Almancada sıfat önce, karşılaştırılan sonra: *später als in Deutschland*.

Yan cümle de olabilir: *Das Essen war besser, **als** ich **gedacht hatte**.* — Yemek düşündüğümden daha iyiydi.`,
    bs: `Poređenja u njemačkom traže pravu **riječ za poređenje**:

| značenje | struktura | primjer |
|---|---|---|
| više/manje nego | komparativ + **als** | *In Bosnien trinkt man **mehr** Kaffee **als** in England.* — U Bosni se pije više kafe **nego** u Engleskoj. |
| isto kao | **(genau)so** + pridjev + **wie** | *Die Menschen sind hier **genauso** freundlich **wie** bei uns.* — Ljudi su ovdje **jednako** ljubazni **kao** kod nas. |
| ne tako … kao | **nicht so** + pridjev + **wie** | *Der Winter ist **nicht so** kalt **wie** in Sarajevo.* |
| drugačije nego | **anders als** | *Hier feiert man Hochzeiten **anders als** in Bosnien.* |
| isti kao | **derselbe/dieselbe/dasselbe wie** | *Wir haben **dasselbe** Problem **wie** ihr.* |
| slično kao | **ähnlich wie** | |

Pravilo za pamćenje: **nego/od → als**, **kao → wie**. Česta greška: *größer wie* (razgovorno, ali nepravilno) — pravilno je *größer **als***.

I zavisne rečenice: *Das Essen war besser, **als** ich **gedacht hatte**.* — Hrana je bila bolja **nego što** sam mislio.`,
  },
  rules: [
    ['Comparative + als // Karşılaştırma + als // Komparativ + als',
     'Inequality. // Eşitsizlik. // Nejednakost.',
     [['Die Mieten in München sind höher als in Leipzig.', 'Rents in Munich are higher than in Leipzig. // Münih\'te kiralar Leipzig\'den daha yüksek. // Kirije u Münchenu su veće nego u Leipzigu.']]],
    ['(genau)so / nicht so … wie // (genau)so / nicht so … wie // (genau)so / nicht so … wie',
     'Equality or its negation: positive (basic) form. // Eşitlik ya da olumsuzu: yalın biçim. // Jednakost ili njena negacija: osnovni oblik pridjeva.',
     [['Mein Deutsch ist noch nicht so gut wie dein Türkisch.', 'My German isn\'t as good as your Turkish yet. // Almancam henüz senin Türkçen kadar iyi değil. // Moj njemački još nije tako dobar kao tvoj turski.']]],
    ['anders als, derselbe wie // anders als, derselbe wie // anders als, derselbe wie',
     'derselbe declines like der + adjective: dieselbe Meinung, denselben Fehler. // derselbe, der + sıfat gibi çekimlenir: dieselbe Meinung, denselben Fehler. // derselbe se mijenja kao der + pridjev: dieselbe Meinung, denselben Fehler.',
     [['Ich habe dieselbe Meinung wie du.', 'I have the same opinion as you. // Seninle aynı fikirdeyim. // Imam isto mišljenje kao ti.']]],
  ],
  mist: [
    ['Berlin ist größer wie Wien.', 'Berlin ist größer als Wien.', 'Comparative + als. // Karşılaştırma + als. // Komparativ + als.'],
    ['Er ist so groß als sein Bruder.', 'Er ist so groß wie sein Bruder.', 'so … wie for equality. // Eşitlik için so … wie. // Za jednakost so … wie.'],
    ['Das ist anders wie bei uns.', 'Das ist anders als bei uns.', 'anders als. // anders als. // anders als.'],
  ],
  x: [
    Z('multiple_blanks', 'In Deutschland isst man früher zu Abend ___ in der Türkei. Das Frühstück ist aber genauso wichtig ___ bei uns. Und das Brot ist ganz anders ___ zu Hause.', [['als', ['als', 'wie', 'dann']], ['wie', ['als', 'wie', 'so']], ['als', ['als', 'wie', 'von']]]),
    I('translate_sentence', 'Translate: The weather here is not as warm as in Sarajevo. // Çevirin: Buradaki hava İzmir kadar sıcak değil. // Prevedite: Vrijeme ovdje nije tako toplo kao u Sarajevu.', ['Das Wetter ist hier nicht so warm wie in Sarajevo.', 'Das Wetter hier ist nicht so warm wie in Sarajevo.', 'Das Wetter ist hier nicht so warm wie in Izmir.', 'Das Wetter hier ist nicht so warm wie in Izmir.']),
    C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Die Feier war schöner, als ich erwartet hatte.', 'Die Feier war schöner, wie ich erwartet hatte.', 'Die Feier war schöner, als ich hatte erwartet.'], 0),
    Z('fill_blank', 'Wir haben ___ Geschmack wie ihr: Wir mögen beide scharfes Essen.', [['denselben', ['denselben', 'derselbe', 'dasselbe']]]),
  ],
  rel: ['de-g-comparative-superlative', 'de-g-je-desto', 'de-g-comparative-attributive'],
},
{
  id: 'de-g-two-part-conjunctions', cat: 'conjunctions',
  title: 'Two-part conjunctions // İki parçalı bağlaçlar // Dvodijelni veznici',
  exp: {
    en: `Two-part conjunctions link two **words, phrases or clauses**:

| | meaning | example |
|---|---|---|
| **sowohl … als auch** | both … and | *Ich spreche **sowohl** Englisch **als auch** Türkisch.* |
| **weder … noch** | neither … nor | *Er hat **weder** Zeit **noch** Geld.* |
| **entweder … oder** | either … or | *Wir fahren **entweder** mit dem Zug **oder** mit dem Bus.* |
| **nicht nur … sondern auch** | not only … but also | *Das Auto ist **nicht nur** teuer, **sondern auch** unpraktisch.* |
| **zwar … aber** | admittedly … but | *Das Auto ist **zwar** bequem, **aber** teuer.* |
| **einerseits … andererseits** | on the one hand … on the other | ***Einerseits** spart man Zeit, **andererseits** …* |

**Word order:** *weder, entweder, zwar, einerseits* can stand in position 1 — then the verb follows directly: ***Entweder kommst** du mit, **oder** du bleibst hier.* / ***Einerseits ist** Homeoffice praktisch, **andererseits** fehlt der Kontakt.*

*weder … noch* is already negative — **no extra nicht/kein**! (English *neither … nor* works the same way.)`,
    tr: `İki parçalı bağlaçlar iki **sözcüğü, öbeği ya da cümleyi** bağlar:

| | anlam | örnek |
|---|---|---|
| **sowohl … als auch** | hem … hem (de) | *Ich spreche **sowohl** Englisch **als auch** Türkisch.* — **Hem** İngilizce **hem de** Türkçe konuşuyorum. |
| **weder … noch** | ne … ne | *Er hat **weder** Zeit **noch** Geld.* — **Ne** vakti **ne** parası var. |
| **entweder … oder** | ya … ya da | ***Entweder** mit dem Zug **oder** mit dem Bus.* — **Ya** trenle **ya da** otobüsle. |
| **nicht nur … sondern auch** | sadece … değil, aynı zamanda | *Das Auto ist **nicht nur** teuer, **sondern auch** unpraktisch.* |
| **zwar … aber** | gerçi … ama | *Das Auto ist **zwar** bequem, **aber** teuer.* — Araba **gerçi** rahat **ama** pahalı. |
| **einerseits … andererseits** | bir yandan … diğer yandan | |

Türkçedeki karşılıkları çok benzer — dikkat edilecek nokta sözcük sırası: *weder, entweder, zwar, einerseits* 1. sırada olabilir, o zaman fiil hemen ardından gelir: ***Einerseits ist** Homeoffice praktisch, **andererseits** fehlt der Kontakt.*

Türkçedeki *ne … ne* fiili olumlu tutar (*ne vakti ne parası var*); Almancada da *weder … noch* ile **ayrıca nicht/kein kullanılmaz**!`,
    bs: `Dvodijelni veznici povezuju dvije **riječi, grupe riječi ili rečenice**:

| | značenje | primjer |
|---|---|---|
| **sowohl … als auch** | i … i | *Ich spreche **sowohl** Englisch **als auch** Bosnisch.* — Govorim **i** engleski **i** bosanski. |
| **weder … noch** | ni … ni | *Er hat **weder** Zeit **noch** Geld.* — Nema **ni** vremena **ni** novca. |
| **entweder … oder** | ili … ili | ***Entweder** mit dem Zug **oder** mit dem Bus.* |
| **nicht nur … sondern auch** | ne samo … nego i | *Das Auto ist **nicht nur** teuer, **sondern auch** unpraktisch.* |
| **zwar … aber** | doduše … ali | *Das Auto ist **zwar** bequem, **aber** teuer.* — Auto **jeste** udobno, **ali** je skupo. |
| **einerseits … andererseits** | s jedne strane … s druge strane | |

Pažnja, velika razlika: bosanski "ni … ni" traži i negaciju glagola (*Nema ni vremena ni novca*), a njemački *weder … noch* **ne smije** imati dodatni *nicht/kein*: ~~Er hat weder keine Zeit noch Geld~~.

Red riječi: *weder, entweder, zwar, einerseits* mogu stajati na 1. mjestu — tada odmah slijedi glagol: ***Einerseits ist** Homeoffice praktisch, **andererseits** fehlt der Kontakt.*`,
  },
  rules: [
    ['Adding and excluding // Ekleme ve dışlama // Dodavanje i isključivanje',
     'sowohl … als auch (both), weder … noch (neither), nicht nur … sondern auch (not only). // sowohl … als auch (hem … hem), weder … noch (ne … ne), nicht nur … sondern auch (sadece … değil). // sowohl … als auch (i … i), weder … noch (ni … ni), nicht nur … sondern auch (ne samo … nego i).',
     [['Auf dem Land gibt es weder ein Kino noch ein Theater.', 'In the countryside there is neither a cinema nor a theatre. // Kırsalda ne sinema ne tiyatro var. // Na selu nema ni kina ni pozorišta.']]],
    ['Alternatives and contrast // Seçenek ve karşıtlık // Alternativa i suprotnost',
     'entweder … oder, zwar … aber, einerseits … andererseits. // entweder … oder, zwar … aber, einerseits … andererseits. // entweder … oder, zwar … aber, einerseits … andererseits.',
     [['Einerseits ist die Stadt laut, andererseits ist dort immer etwas los.', 'On the one hand the city is noisy, on the other there is always something going on. // Bir yandan şehir gürültülü, diğer yandan orada hep bir şeyler oluyor. // S jedne strane grad je bučan, s druge strane uvijek se nešto dešava.']]],
  ],
  mist: [
    ['Ich habe weder keine Zeit noch kein Geld.', 'Ich habe weder Zeit noch Geld.', 'weder … noch is already negative. // weder … noch zaten olumsuzdur. // weder … noch je već negacija.'],
    ['Einerseits die Stadt ist laut, …', 'Einerseits ist die Stadt laut, …', 'einerseits in position 1 → verb follows. // einerseits 1. sıradaysa → fiil gelir. // einerseits na 1. mjestu → slijedi glagol.'],
    ['Sowohl er als auch sie kommt.', 'Sowohl er als auch sie kommen.', 'sowohl … als auch with two subjects → plural verb. // İki özneyle → çoğul fiil. // Dva subjekta → glagol u množini.'],
  ],
  x: [
    M('word_matching', [['sowohl', 'als auch'], ['weder', 'noch'], ['entweder', 'oder'], ['nicht nur', 'sondern auch'], ['zwar', 'aber'], ['einerseits', 'andererseits']]),
    I('sentence_transformation', 'Mit weder … noch: Ich spreche kein Französisch. Ich spreche kein Spanisch.', ['Ich spreche weder Französisch noch Spanisch.']),
    Z('fill_blank', 'Homeoffice ist ___ praktisch, ___ man fühlt sich manchmal einsam.', [['zwar', ['zwar', 'weder', 'sowohl']], ['aber', ['aber', 'oder', 'noch']]]),
    C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Entweder rufst du an, oder du schreibst eine Mail.', 'Entweder du rufst an, oder schreibst du eine Mail.', 'Entweder rufst du an, noch du schreibst eine Mail.'], 0),
  ],
  rel: ['de-g-coordinating-conjunctions', 'de-g-concessive-obwohl', 'de-g-connecting-adverbs'],
},
{
  id: 'de-g-statt-ohne-zu', cat: 'clauses',
  title: 'ohne … zu, (an)statt … zu, ohne dass, statt dass // ohne … zu, (an)statt … zu, ohne dass, statt dass // ohne … zu, (an)statt … zu, ohne dass, statt dass',
  exp: {
    en: `**ohne … zu + infinitive** — *without doing*:
*Er ging, **ohne** sich **zu verabschieden**.* — He left without saying goodbye.

**(an)statt … zu + infinitive** — *instead of doing*:
***Statt** zu diskutieren, sollten wir handeln.* — Instead of discussing, we should act.

These work like *um … zu*: **same subject**, infinitive at the end, separable verbs with *zu* inside (*ohne an**zu**rufen*).

With **different subjects** use **ohne dass / statt dass** + clause (verb at the end):
*Er hat das Foto gepostet, **ohne dass** ich es **wusste**.* — … without me knowing.
***Statt dass** die Politik **handelt**, wird nur geredet.*

English uses *-ing* (*without saying*); German needs *zu + infinitive* — never a participle.`,
    tr: `**ohne … zu + mastar** — *-meden / -meksizin*:
*Er ging, **ohne** sich **zu verabschieden**.* — Vedalaş**madan** gitti.

**(an)statt … zu + mastar** — *-ecek yerde / -mek yerine*:
***Statt** zu diskutieren, sollten wir handeln.* — Tartış**mak yerine** harekete geçmeliyiz.

Bunlar *um … zu* gibi çalışır: **aynı özne**, mastar sonda, ayrılabilen fiillerde *zu* ortada (*ohne an**zu**rufen* — ara**madan**).

**Özneler farklıysa** **ohne dass / statt dass** + yan cümle (fiil sonda):
*Er hat das Foto gepostet, **ohne dass** ich es **wusste**.* — **Benim haberim olmadan** fotoğrafı paylaştı.
***Statt dass** die Politik **handelt**, wird nur geredet.* — Siyasetçilerin harekete geç**mesi yerine** sadece konuşuluyor.

Türkçede ek fiilin sonuna gelir (*-meden*); Almancada *ohne* başa, *zu + mastar* sona gelir.`,
    bs: `**ohne … zu + infinitiv** — *a da ne / bez da*:
*Er ging, **ohne** sich **zu verabschieden**.* — Otišao je **a da se nije** pozdravio / **bez** pozdrava.

**(an)statt … zu + infinitiv** — *umjesto da*:
***Statt** zu diskutieren, sollten wir handeln.* — **Umjesto da** raspravljamo, trebali bismo djelovati.

Funkcionišu kao *um … zu*: **isti subjekat**, infinitiv na kraju, kod odvojivih glagola *zu* u sredini (*ohne an**zu**rufen*).

Kad su **subjekti različiti**: **ohne dass / statt dass** + rečenica (glagol na kraju):
*Er hat das Foto gepostet, **ohne dass** ich es **wusste**.* — Objavio je sliku, **a da ja** to nisam znala.
***Statt dass** die Politik **handelt**, wird nur geredet.* — **Umjesto da** političari djeluju, samo se priča.

Pazite: bosansko "a da **ne**…" ima negaciju, njemačko *ohne … zu* je **bez** *nicht*: ~~ohne nicht zu fragen~~ → *ohne zu fragen*.`,
  },
  rules: [
    ['ohne … zu / statt … zu (same subject) // ohne … zu / statt … zu (aynı özne) // ohne … zu / statt … zu (isti subjekat)',
     'Comma, ohne/statt, …, zu + infinitive at the end. // Virgül, ohne/statt, …, sonda zu + mastar. // Zarez, ohne/statt, …, na kraju zu + infinitiv.',
     [['Sie hat unterschrieben, ohne den Vertrag genau zu lesen.', 'She signed without reading the contract carefully. // Sözleşmeyi dikkatlice okumadan imzaladı. // Potpisala je, a da nije pažljivo pročitala ugovor.'],
      ['Anstatt zu streiten, sollten wir einen Kompromiss suchen.', 'Instead of arguing, we should look for a compromise. // Tartışmak yerine bir uzlaşma aramalıyız. // Umjesto da se svađamo, trebali bismo tražiti kompromis.']]],
    ['ohne dass / statt dass (different subjects) // ohne dass / statt dass (farklı özne) // ohne dass / statt dass (različiti subjekti)',
     'Normal subordinate clause. // Normal yan cümle. // Obična zavisna rečenica.',
     [['Die Firma hat die Preise erhöht, ohne dass die Kunden informiert wurden.', 'The company raised prices without the customers being informed. // Şirket müşterilere haber verilmeden fiyatları artırdı. // Firma je povećala cijene, a da kupci nisu bili obaviješteni.']]],
  ],
  mist: [
    ['Er ging ohne zu sagen etwas.', 'Er ging, ohne etwas zu sagen.', 'zu + infinitive at the end. // zu + mastar sonda. // zu + infinitiv na kraju.'],
    ['Sie ging, ohne nicht zu fragen.', 'Sie ging, ohne zu fragen.', 'No negation with ohne. // ohne ile olumsuzluk yok. // Bez negacije uz ohne.'],
    ['Er kam, ohne ich ihn eingeladen habe.', 'Er kam, ohne dass ich ihn eingeladen habe.', 'Different subject → ohne dass. // Farklı özne → ohne dass. // Različit subjekat → ohne dass.'],
  ],
  x: [
    I('sentence_transformation', 'Mit ohne … zu: Er hat das Zimmer verlassen. Er hat nichts gesagt.', ['Er hat das Zimmer verlassen, ohne etwas zu sagen.']),
    I('sentence_transformation', 'Mit statt … zu: Wir diskutieren stundenlang. Wir sollten eine Lösung suchen. → Statt …', ['Statt stundenlang zu diskutieren, sollten wir eine Lösung suchen.', 'Anstatt stundenlang zu diskutieren, sollten wir eine Lösung suchen.']),
    Z('fill_blank', 'Mein Mitbewohner hat meine Milch getrunken, ___ mich zu fragen. Und er hat meinen Laptop benutzt, ___ ich es wusste.', [['ohne', ['ohne', 'ohne dass', 'statt']], ['ohne dass', ['ohne', 'ohne dass', 'statt']]]),
    K('word_categorization', [['ohne … zu', ['Sie ging, … sich zu verabschieden.', 'Er unterschrieb, … zu lesen.']], ['ohne dass', ['Er ging, … jemand es merkte.', 'Sie kaufte es, … ihr Mann es wusste.']]]),
  ],
  rel: ['de-g-infinitive-with-zu', 'de-g-um-zu-damit'],
},
];
