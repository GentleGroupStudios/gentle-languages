const { C, Z, I, O, M, K } = require('../h');

module.exports = [
{
  id: 'de-g-lassen', cat: 'verbs',
  title: 'lassen // lassen fiili // Glagol lassen',
  exp: {
    en: `**lassen** (*lässt – ließ – hat gelassen*) has three main uses:

**1. Have something done (by someone else):** *lassen* + infinitive at the end
*Ich **lasse** mein Handy **reparieren**.* — I'm having my phone repaired.
*Sie **lässt** sich die Haare **schneiden**.* — She's having her hair cut.

**2. Let / allow:** *Meine Eltern **lassen** mich nicht allein **reisen**.* — My parents don't let me travel alone.
***Lass** mich das **machen**!* / ***Lassen** Sie mich kurz **erklären**.*

**3. Leave (something somewhere / as it is):** *Ich habe meinen Schirm im Bus **gelassen**.* / ***Lass** das!* — Stop it!

With an infinitive, the Perfekt uses **lassen**, not *gelassen*: *Ich **habe** das Auto **reparieren lassen**.* (double infinitive).

English needs two different verbs (*have/get sth done* vs. *let*); German uses one.`,
    tr: `**lassen** (*lässt – ließ – hat gelassen*) üç temel anlamda kullanılır:

**1. Bir işi başkasına yaptırmak:** *lassen* + sonda mastar — Türkçedeki **ettirgen çatı** (*-tır/-dır*)
*Ich **lasse** mein Handy **reparieren**.* — Telefonumu tamir **ettiriyorum**.
*Sie **lässt** sich die Haare **schneiden**.* — Saçlarını **kestiriyor**.

**2. İzin vermek, bırakmak:** *Meine Eltern **lassen** mich nicht allein **reisen**.* — Ailem yalnız seyahat etmeme **izin vermiyor**.
***Lass** mich das **machen**!* — Bırak ben yapayım!

**3. Bir yerde bırakmak / olduğu gibi bırakmak:** *Ich habe meinen Schirm im Bus **gelassen**.* — Şemsiyemi otobüste **bıraktım**. ***Lass** das!* — Yapma şunu!

Mastarla birlikte Perfekt'te *gelassen* değil **lassen** kullanılır: *Ich **habe** das Auto **reparieren lassen**.* — Arabayı tamir ettirdim.

Türkçede *-tır* eki fiile eklenir; Almancada ayrı bir fiil (*lassen*) ve sonda mastar gerekir.`,
    bs: `**lassen** (*lässt – ließ – hat gelassen*) ima tri glavna značenja:

**1. Dati da se nešto uradi (neko drugi radi):** *lassen* + infinitiv na kraju
*Ich **lasse** mein Handy **reparieren**.* — **Dajem** mobitel **na popravku** / Popravljam mobitel (u servisu).
*Sie **lässt** sich die Haare **schneiden**.* — **Šiša se** (kod frizera).

Bosanski često kaže samo "popravila sam auto" iako je to uradio mehaničar — njemački to jasno razlikuje: *Ich habe das Auto repariert* (sama) / *Ich habe das Auto reparieren lassen* (u servisu).

**2. Pustiti, dozvoliti:** *Meine Eltern **lassen** mich nicht allein **reisen**.* — Roditelji me ne **puštaju** da putujem sam.
***Lass** mich das **machen**!* — Pusti mene da to uradim!

**3. Ostaviti:** *Ich habe meinen Schirm im Bus **gelassen**.* — **Ostavio** sam kišobran u autobusu. ***Lass** das!* — Prestani!

S infinitivom Perfekt glasi **lassen**, ne *gelassen*: *Ich **habe** das Auto **reparieren lassen**.*`,
  },
  rules: [
    ['lassen + infinitive: have sth done // lassen + mastar: yaptırmak // lassen + infinitiv: dati uraditi',
     'lassen in position 2, infinitive at the end. // lassen 2. sırada, mastar sonda. // lassen na 2. mjestu, infinitiv na kraju.',
     [['Wir lassen die Waschmaschine vom Techniker reparieren.', 'We\'re having the washing machine repaired by the technician. // Çamaşır makinesini teknisyene tamir ettiriyoruz. // Dajemo da serviser popravi veš-mašinu.']]],
    ['lassen = let // lassen = izin vermek // lassen = pustiti',
     'Lass mich …! / Lassen Sie mich …! for offers and requests. // Teklif ve ricalarda Lass mich …! / Lassen Sie mich …! // Za ponude i molbe: Lass mich …! / Lassen Sie mich …!',
     [['Lassen Sie mich kurz nachsehen.', 'Let me have a quick look. // Bir bakayım. // Dozvolite da pogledam.']]],
    ['Perfekt: double infinitive // Perfekt: çift mastar // Perfekt: dvostruki infinitiv',
     'hat … reparieren lassen; but without infinitive: hat … gelassen. // hat … reparieren lassen; mastarsız: hat … gelassen. // hat … reparieren lassen; bez infinitiva: hat … gelassen.',
     [['Ich habe mein Fahrrad reparieren lassen.', 'I had my bike repaired. // Bisikletimi tamir ettirdim. // Dao sam bicikl na popravku.']]],
  ],
  mist: [
    ['Ich lasse mein Handy zu reparieren.', 'Ich lasse mein Handy reparieren.', 'No zu after lassen. // lassen\'dan sonra zu yok. // Bez zu poslije lassen.'],
    ['Ich habe das Auto reparieren gelassen.', 'Ich habe das Auto reparieren lassen.', 'With an infinitive: lassen, not gelassen. // Mastarla: gelassen değil lassen. // S infinitivom: lassen, ne gelassen.'],
    ['Er lasst mich nicht gehen.', 'Er lässt mich nicht gehen.', 'du lässt, er lässt (umlaut). // du lässt, er lässt (Umlaut). // du lässt, er lässt (preglas).'],
  ],
  x: [
    Z('verb_conjugation', 'Mein Laptop ist kaputt. Ich ___ ihn im Fachgeschäft reparieren. Mein Bruder ___ seinen nie reparieren, er kauft immer einen neuen.', ['lasse', 'lässt']),
    I('sentence_transformation', 'Perfekt: Ich lasse die Brille reparieren.', ['Ich habe die Brille reparieren lassen.']),
    K('word_categorization', [['etwas machen lassen', ['Ich lasse die Haare schneiden.', 'Sie lässt das Auto waschen.']], ['erlauben', ['Lass mich mitkommen!', 'Er lässt die Kinder spielen.']], ['zurücklassen', ['Ich habe die Jacke im Büro gelassen.', 'Lass den Schlüssel auf dem Tisch.']]]),
    C('correct_sentence_selection', 'Which sentence means: I had the screen replaced? // Hangisi "Ekranı değiştirttim" demek? // Šta znači: Dao sam zamijeniti ekran?', ['Ich habe den Bildschirm austauschen lassen.', 'Ich habe den Bildschirm ausgetauscht.', 'Ich lasse den Bildschirm.'], 0),
  ],
  rel: ['de-g-modal-verbs', 'de-g-passive-present'],
},
{
  id: 'de-g-relative-clauses-was-wo', cat: 'clauses',
  title: 'Relative clauses with was and wo // was ve wo ile ilgi cümleleri // Relativne rečenice s was i wo',
  exp: {
    en: `Besides *der/die/das*, German uses two more relative words:

**was** refers to
- indefinite pronouns: ***alles, was** ich poste* — everything (that) I post; *etwas, was …; nichts, was …; vieles, was …*
- neuter superlatives: ***das Beste, was** mir passiert ist*
- a **whole clause**: *Er hat mir nicht geantwortet, **was** mich geärgert hat.* — …, which annoyed me.

**wo** refers to **places** (instead of *in dem / in der*): *die Stadt, **wo** ich lebe* = *die Stadt, **in der** ich lebe*. With cities and countries without article you must use *wo*: *Berlin, **wo** ich studiert habe*. *woher/wohin* work the same way.

**was** + preposition becomes a **wo-word**: *Das ist etwas, **worüber** ich nicht sprechen möchte.*

English *which* referring to a whole clause = German **was**, never *das*.`,
    tr: `*der/die/das*'ın yanında Almancada iki ilgi sözcüğü daha vardır:

**was** şunlara gönderme yapar:
- belgisiz zamirler: ***alles, was** ich poste* — paylaştığım **her şey**; *etwas, was …; nichts, was …; vieles, was …*
- nötr en üstünlük: ***das Beste, was** mir passiert ist* — başıma gelen **en iyi şey**
- **bütün bir cümle**: *Er hat mir nicht geantwortet, **was** mich geärgert hat.* — Bana cevap vermedi, **bu da** beni kızdırdı.

**wo** **yerlere** gönderme yapar (*in dem / in der* yerine): *die Stadt, **wo** ich lebe* — **yaşadığım** şehir. Artikelsiz şehir ve ülke adlarında *wo* zorunludur: *Berlin, **wo** ich studiert habe*. *woher/wohin* da aynı şekilde kullanılır.

**was** + edat → **wo-sözcüğü** olur: *Das ist etwas, **worüber** ich nicht sprechen möchte.* — Bu, **hakkında** konuşmak istemediğim bir şey.

Türkçede bunların hepsi *-dığı* ile karşılanır; Almancada nitelenen sözcüğün türüne bakmalısınız.`,
    bs: `Osim *der/die/das*, njemački koristi još dvije relativne riječi:

**was** (= **što**) se odnosi na
- neodređene zamjenice: ***alles, was** ich poste* — sve **što** objavim; *etwas, was …; nichts, was …*
- superlativ srednjeg roda: ***das Beste, was** mir passiert ist* — najbolje **što** mi se desilo
- **cijelu rečenicu**: *Er hat mir nicht geantwortet, **was** mich geärgert hat.* — Nije mi odgovorio, **što** me naljutilo.

Ovo se lijepo poklapa s bosanskim "**sve što**", "**ništa što**", "…, **što** me naljutilo".

**wo** (= **gdje**) za **mjesta** (umjesto *in dem / in der*): *die Stadt, **wo** ich lebe* — grad **gdje** / u kojem živim. Uz gradove i države bez člana mora se koristiti *wo*: *Sarajevo, **wo** ich geboren bin*. Isto vrijedi za *woher/wohin*.

**was** + prijedlog postaje **wo-riječ**: *Das ist etwas, **worüber** ich nicht sprechen möchte.* — To je nešto **o čemu** ne želim pričati.

Pazite: poslije *alles, etwas, nichts* **nikad** ne ide *das*: ~~alles, das~~ → *alles, was*.`,
  },
  rules: [
    ['was after alles, etwas, nichts, vieles, das Beste // alles, etwas, nichts, vieles, das Beste\'den sonra was // was poslije alles, etwas, nichts, vieles, das Beste',
     'The verb goes to the end. // Fiil sona gider. // Glagol ide na kraj.',
     [['Nicht alles, was im Internet steht, ist wahr.', 'Not everything that is on the internet is true. // İnternette yazan her şey doğru değil. // Nije sve što piše na internetu istina.']]],
    ['was for a whole clause // Bütün cümle için was // was za cijelu rečenicu',
     'Comma + was + … + verb. // Virgül + was + … + fiil. // Zarez + was + … + glagol.',
     [['Mein Video hatte 10.000 Klicks, was mich sehr überrascht hat.', 'My video had 10,000 clicks, which surprised me a lot. // Videom 10.000 tıklama aldı, bu da beni çok şaşırttı. // Moj video je imao 10.000 klikova, što me jako iznenadilo.']]],
    ['wo / woher / wohin for places // Yerler için wo / woher / wohin // wo / woher / wohin za mjesta',
     'Obligatory with names of cities and countries. // Şehir ve ülke adlarında zorunlu. // Obavezno uz imena gradova i država.',
     [['Ich vermisse Izmir, wo meine Familie wohnt.', 'I miss Izmir, where my family lives. // Ailemin yaşadığı İzmir\'i özlüyorum. // Nedostaje mi Izmir, gdje živi moja porodica.']]],
  ],
  mist: [
    ['Alles, das ich poste, ist öffentlich.', 'Alles, was ich poste, ist öffentlich.', 'After alles → was. // alles\'ten sonra → was. // Poslije alles → was.'],
    ['Er kam zu spät, das mich geärgert hat.', 'Er kam zu spät, was mich geärgert hat.', 'Referring to a whole clause → was. // Bütün cümleye gönderme → was. // Za cijelu rečenicu → was.'],
    ['Wien, in dem ich wohne, …', 'Wien, wo ich wohne, …', 'Cities without article → wo. // Artikelsiz şehirler → wo. // Gradovi bez člana → wo.'],
  ],
  x: [
    Z('fill_blank', 'Das ist das Lustigste, ___ ich je gesehen habe. Ich zeige es dir im Café, ___ wir uns immer treffen.', [['was', ['was', 'das', 'wo']], ['wo', ['wo', 'was', 'das']]]),
    C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Es gibt nichts, was ich lieber mache.', 'Es gibt nichts, das ich lieber mache.', 'Es gibt nichts, wo ich lieber mache.'], 0),
    I('sentence_transformation', 'Verbinden Sie mit was: Sie hat mein Foto ohne Frage geteilt. Das fand ich nicht gut.', ['Sie hat mein Foto ohne Frage geteilt, was ich nicht gut fand.']),
    Z('fill_blank', 'Das ist etwas, ___ ich mich wirklich freue.', [['worüber', ['worüber', 'was', 'über das']]]),
  ],
  rel: ['de-g-relative-clauses', 'de-g-prepositional-adverbs', 'de-g-indefinite-pronouns'],
},
{
  id: 'de-g-passive-past', cat: 'verbs',
  title: 'The passive in the past: wurde, ist … worden // Geçmiş zamanda edilgen: wurde, ist … worden // Pasiv u prošlosti: wurde, ist … worden',
  exp: {
    en: `In news and reports, the **past passive** is everywhere.

**Präteritum passive:** *wurde* + participle (= English *was/were done*)
*Die Brücke **wurde** 1990 **gebaut**.* — The bridge was built in 1990.
*Zwei Personen **wurden** **verletzt**.*
| ich wurde | du wurdest | er/sie/es **wurde** | wir wurden | ihr wurdet | sie wurden |

**Perfekt passive:** *ist* + participle + **worden** (not *geworden*!)
*Der Täter **ist** gestern **gefasst worden**.* — The suspect was caught yesterday.

**worden** only appears in the passive; *geworden* means *became*: *Er ist Arzt geworden.*

With modal verbs in the past: *Das Konzert **musste abgesagt werden**.* — The concert had to be cancelled.

The agent (*by*) uses **von + dative** for people and **durch + accusative** for causes: *durch einen Sturm zerstört*.`,
    tr: `Haberlerde ve raporlarda **geçmiş zaman edilgeni** her yerdedir.

**Präteritum edilgen:** *wurde* + ortaç — Türkçe **-ıldı / -ındı**
*Die Brücke **wurde** 1990 **gebaut**.* — Köprü 1990'da **inşa edildi**.
*Zwei Personen **wurden** **verletzt**.* — İki kişi **yaralandı**.
| ich wurde | du wurdest | er/sie/es **wurde** | wir wurden | ihr wurdet | sie wurden |

**Perfekt edilgen:** *ist* + ortaç + **worden** (*geworden* değil!)
*Der Täter **ist** gestern **gefasst worden**.* — Fail dün **yakalandı**.

**worden** yalnızca edilgende kullanılır; *geworden* "olmak" demektir: *Er ist Arzt geworden.* — Doktor oldu.

Modal fiillerle geçmiş: *Das Konzert **musste abgesagt werden**.* — Konserin iptal **edilmesi gerekti**.

Eylemi yapan: kişiler için **von + Dativ** (*tarafından*), sebepler için **durch + Akkusativ**: *durch einen Sturm zerstört* — bir fırtına **nedeniyle** yıkıldı.`,
    bs: `U vijestima i izvještajima **pasiv prošlog vremena** je svuda.

**Pasiv u Präteritumu:** *wurde* + particip — bosanski *je izgrađen / se izgradio*
*Die Brücke **wurde** 1990 **gebaut**.* — Most je **izgrađen** 1990.
*Zwei Personen **wurden** **verletzt**.* — Dvije osobe su **povrijeđene**.
| ich wurde | du wurdest | er/sie/es **wurde** | wir wurden | ihr wurdet | sie wurden |

**Pasiv u Perfektu:** *ist* + particip + **worden** (ne *geworden*!)
*Der Täter **ist** gestern **gefasst worden**.* — Počinilac je jučer **uhapšen**.

**worden** se javlja samo u pasivu; *geworden* znači "postao": *Er ist Arzt geworden.*

S modalnim glagolima: *Das Konzert **musste abgesagt werden**.* — Koncert je **morao biti otkazan**.

Vršilac radnje: za osobe **von + dativ** (*od strane*), za uzroke **durch + akuzativ**: *durch einen Sturm zerstört* — uništen **u** oluji.

Pazite: bosanski pasiv *je izgrađen* podsjeća na *ist gebaut* — ali to je stanje (Zustandspassiv). Za događaj u prošlosti njemački koristi *wurde gebaut*.`,
  },
  rules: [
    ['wurde + participle // wurde + ortaç // wurde + particip',
     'Standard in written news. // Yazılı haberlerde standarttır. // Standard u pisanim vijestima.',
     [['Das Rathaus wurde im 16. Jahrhundert gebaut.', 'The town hall was built in the 16th century. // Belediye binası 16. yüzyılda inşa edildi. // Gradska vijećnica izgrađena je u 16. stoljeću.'],
      ['Bei dem Unfall wurde niemand verletzt.', 'Nobody was injured in the accident. // Kazada kimse yaralanmadı. // U nesreći niko nije povrijeđen.']]],
    ['ist + participle + worden // ist + ortaç + worden // ist + particip + worden',
     'Typical in spoken news and conversation. // Sözlü haberlerde ve sohbette tipiktir. // Tipično u govoru i razgovoru.',
     [['Mein Fahrrad ist gestohlen worden!', 'My bike has been stolen! // Bisikletim çalındı! // Ukraden mi je bicikl!']]],
  ],
  mist: [
    ['Der Dieb ist gefasst geworden.', 'Der Dieb ist gefasst worden.', 'Passive Perfekt uses worden. // Edilgen Perfekt worden ile kurulur. // Pasiv u Perfektu koristi worden.'],
    ['Das Haus hat gebaut worden.', 'Das Haus ist gebaut worden.', 'The passive Perfekt always takes sein. // Edilgen Perfekt her zaman sein alır. // Pasiv u Perfektu uvijek ide sa sein.'],
    ['Die Straße wurde von den Sturm zerstört.', 'Die Straße wurde durch den Sturm zerstört.', 'Causes: durch + accusative. // Sebepler: durch + Akkusativ. // Uzroci: durch + akuzativ.'],
  ],
  x: [
    Z('verb_conjugation', 'Gestern ___ in der Innenstadt eine Bank überfallen. Zwei Verdächtige ___ kurz danach festgenommen.', ['wurde', 'wurden'],
      'Yesterday a bank in the city centre was robbed. Two suspects were arrested shortly afterwards. // Dün şehir merkezinde bir banka soyuldu. İki şüpheli kısa süre sonra gözaltına alındı. // Jučer je u centru grada opljačkana banka. Dvojica osumnjičenih uhapšena su ubrzo nakon toga.'),
    I('sentence_transformation', 'Passiv Präteritum: Man eröffnete den Flughafen 2020.', ['Der Flughafen wurde 2020 eröffnet.']),
    I('sentence_transformation', 'Passiv Perfekt: Man hat die Straße gesperrt.', ['Die Straße ist gesperrt worden.']),
    C('tense_selection', 'Er ___ mit 30 Jahren Bürgermeister ___.', ['ist … geworden', 'ist … worden', 'wurde … worden'], 0),
  ],
  rel: ['de-g-passive-present', 'de-g-praeteritum'],
},
{
  id: 'de-g-futur-i-assumptions', cat: 'tenses',
  title: 'Futur I for assumptions // Tahmin için Futur I // Futur I za pretpostavke',
  exp: {
    en: `**werden + infinitive** (Futur I) is not only for the future. Very often it expresses an **assumption about the present**, usually with **wohl, sicher, bestimmt, wahrscheinlich**:
- *Lena ist noch nicht da. Sie **wird wohl** im Stau **stehen**.* — She's probably stuck in traffic.
- *Das **wird** schon **stimmen**.* — That'll be right / I'm sure that's right.

Compare English *That'll be the postman* or *She must be stuck in traffic*.

**For the future**, Germans usually use the **present tense + time expression** (*Morgen regnet es*). Futur I is used for:
- **predictions** (especially in writing): *In 30 Jahren **wird** es in Europa deutlich wärmer **sein**.*
- **promises and intentions** with emphasis: *Ich **werde** dir helfen, versprochen!*
- **warnings/requests**: *Du **wirst** jetzt dein Zimmer aufräumen!*

Word order: *werden* in position 2, infinitive at the end; in subordinate clauses *werden* goes last: *…, dass es wärmer **sein wird**.*`,
    tr: `**werden + mastar** (Futur I) yalnızca gelecek için değildir. Çok sık **şimdiki an hakkında tahmin** bildirir, genellikle **wohl, sicher, bestimmt, wahrscheinlich** ile:
- *Lena ist noch nicht da. Sie **wird wohl** im Stau **stehen**.* — Lena henüz gelmedi. Herhalde trafikte **kalmıştır** / **kalmış olmalı**.
- *Das **wird** schon **stimmen**.* — Doğru**dur** herhalde.

Türkçedeki tahmin bildiren **-dır** ekine (*evdedir, yorgundur*) ya da **herhalde / -mıştır** yapısına benzer.

**Gelecek için** Almanlar genellikle **şimdiki zaman + zaman ifadesi** kullanır (*Morgen regnet es*). Futur I şunlar için kullanılır:
- **öngörüler** (özellikle yazıda): *In 30 Jahren **wird** es deutlich wärmer **sein**.* — 30 yıl sonra hava belirgin şekilde daha sıcak olacak.
- **vaatler ve niyetler**: *Ich **werde** dir helfen, versprochen!* — Sana yardım **edeceğim**, söz!
- **uyarılar**: *Du **wirst** jetzt dein Zimmer aufräumen!*

Sıra: *werden* 2. sırada, mastar sonda; yan cümlede *werden* en sonda: *…, dass es wärmer **sein wird**.*`,
    bs: `**werden + infinitiv** (Futur I) nije samo za budućnost. Vrlo često izražava **pretpostavku o sadašnjosti**, obično s **wohl, sicher, bestimmt, wahrscheinlich**:
- *Lena ist noch nicht da. Sie **wird wohl** im Stau **stehen**.* — Lena još nije tu. **Mora da je** u gužvi / **Vjerovatno je** u gužvi.
- *Das **wird** schon **stimmen**.* — To će biti tačno / Valjda je tačno.

Bosanski ima sličnu upotrebu budućeg vremena za pretpostavku: *Bit će da je u gužvi.* / *To će biti poštar.*

**Za budućnost** Nijemci obično koriste **prezent + vremensku odrednicu** (*Morgen regnet es*). Futur I služi za:
- **prognoze** (posebno u pisanju): *In 30 Jahren **wird** es deutlich wärmer **sein**.*
- **obećanja i namjere**: *Ich **werde** dir helfen, versprochen!* — Pomoći ću ti, obećavam!
- **upozorenja**: *Du **wirst** jetzt dein Zimmer aufräumen!*

Red riječi: *werden* na 2. mjestu, infinitiv na kraju; u zavisnoj rečenici *werden* je posljednji: *…, dass es wärmer **sein wird**.*`,
  },
  rules: [
    ['Assumption: werden + wohl/sicher + infinitive // Tahmin: werden + wohl/sicher + mastar // Pretpostavka: werden + wohl/sicher + infinitiv',
     'About the present, not the future. // Gelecek değil, şimdiki an hakkında. // O sadašnjosti, ne o budućnosti.',
     [['Das Paket wird wohl beim Nachbarn sein.', 'The parcel is probably at the neighbour\'s. // Paket herhalde komşudadır. // Paket će vjerovatno biti kod komšije.']]],
    ['Prediction, promise // Öngörü, vaat // Prognoza, obećanje',
     'In writing and for emphasis. // Yazıda ve vurgu için. // U pisanju i za naglašavanje.',
     [['Der Meeresspiegel wird weiter steigen.', 'Sea levels will continue to rise. // Deniz seviyesi yükselmeye devam edecek. // Nivo mora će i dalje rasti.'],
      ['Ich werde ab morgen weniger Auto fahren.', 'From tomorrow I will drive less. // Yarından itibaren daha az araba kullanacağım. // Od sutra ću manje voziti auto.']]],
  ],
  mist: [
    ['Sie wird wohl im Stau stehen sein.', 'Sie wird wohl im Stau stehen.', 'Only one infinitive at the end. // Sonda tek mastar. // Samo jedan infinitiv na kraju.'],
    ['Ich glaube, dass es morgen wird regnen.', 'Ich glaube, dass es morgen regnen wird.', 'Subordinate clause: werden at the very end. // Yan cümlede werden en sonda. // Zavisna rečenica: werden na samom kraju.'],
    ['Er wird krank. (= He is probably ill)', 'Er wird wohl krank sein.', 'Er wird krank = he is getting ill. // Er wird krank = hastalanıyor. // Er wird krank = razbolijeva se.'],
  ],
  x: [
    K('word_categorization', [['Vermutung', ['Er wird wohl noch schlafen.', 'Das wird sicher teuer sein.']], ['Vorhersage', ['Im Jahr 2050 wird es mehr Elektroautos geben.', 'Morgen wird es in ganz Deutschland regnen.']], ['Versprechen', ['Ich werde dich nie vergessen.', 'Wir werden das Problem lösen, versprochen.']]]),
    I('sentence_transformation', 'Vermutung mit wohl: Wahrscheinlich ist er krank.', ['Er wird wohl krank sein.']),
    O('word_ordering', 'She is probably still at work. // Herhalde hâlâ iştedir. // Vjerovatno je još na poslu.', 'Sie || wird || wohl || noch || bei || der || Arbeit || sein'),
    C('scenario_decision', 'Es klingelt um 10 Uhr. Was sagen Sie?', ['Das wird der Paketbote sein.', 'Das wurde der Paketbote.', 'Das wird der Paketbote gewesen werden.'], 0),
  ],
  rel: ['de-g-futur-i', 'de-g-modal-verbs'],
},
{
  id: 'de-g-n-declension', cat: 'nouns',
  title: 'n-declension (der Kollege – den Kollegen) // n-çekimi (der Kollege – den Kollegen) // n-deklinacija (der Kollege – den Kollegen)',
  exp: {
    en: `A group of **masculine nouns** adds **-(e)n in every case except the nominative singular**:
| | singular | plural |
|---|---|---|
| Nom. | der Kolleg**e** | die Kolleg**en** |
| Akk. | den Kolleg**en** | die Kolleg**en** |
| Dat. | dem Kolleg**en** | den Kolleg**en** |
| Gen. | des Kolleg**en** | der Kolleg**en** |

**Which nouns?**
- masculine nouns ending in **-e** (mostly people/animals): *der Kunde, Kollege, Junge, Neffe, Löwe, Türke*
- nouns from Latin/Greek ending in **-ent, -ant, -ist, -at, -oge, -graf**: *der Student, Praktikant, Journalist, Kandidat, Psychologe, Fotograf*
- some others: *der Mensch, Herr (den Herr**n**), Nachbar, Bauer, Held, Bär*

Note: *der Name* has the genitive *des Namens*. And careful: *der Türke* is an n-noun, but *der Bosnier* is regular.

English has nothing similar — notice the -n especially after **Herr**: *Ich schreibe Herr**n** Weber.*`,
    tr: `Bir grup **eril isim**, **tekil yalın hâl (Nominativ) dışındaki her hâlde -(e)n** alır:
| | tekil | çoğul |
|---|---|---|
| Nom. | der Kolleg**e** | die Kolleg**en** |
| Akk. | den Kolleg**en** | die Kolleg**en** |
| Dat. | dem Kolleg**en** | den Kolleg**en** |
| Gen. | des Kolleg**en** | der Kolleg**en** |

**Hangi isimler?**
- **-e** ile biten eril isimler (çoğunlukla insan/hayvan): *der Kunde, Kollege, Junge, Neffe, Löwe, Türke*
- Latince/Yunanca kökenli **-ent, -ant, -ist, -at, -oge, -graf** ile bitenler: *der Student, Praktikant, Journalist, Kandidat, Psychologe, Fotograf*
- bazı diğerleri: *der Mensch, Herr (den Herr**n**), Nachbar, Bauer, Held, Bär*

Not: *der Name* Genitiv'de -ns alır: *des Namens*.

Türkçede de hâl ekleri vardır (*müşteriyi, müşteriye*), bu yüzden mantık tanıdık gelecektir — yalnızca burada artikelin yanında ismin kendisi de değişir. Özellikle **Herr**'e dikkat: *Ich schreibe Herr**n** Weber.* — Bay Weber'e yazıyorum.`,
    bs: `Grupa **imenica muškog roda** dobija **-(e)n u svim padežima osim nominativa jednine**:
| | jednina | množina |
|---|---|---|
| Nom. | der Kolleg**e** | die Kolleg**en** |
| Akk. | den Kolleg**en** | die Kolleg**en** |
| Dat. | dem Kolleg**en** | den Kolleg**en** |
| Gen. | des Kolleg**en** | der Kolleg**en** |

**Koje imenice?**
- muške imenice na **-e** (uglavnom osobe/životinje): *der Kunde, Kollege, Junge, Neffe, Löwe, Türke*
- imenice latinskog/grčkog porijekla na **-ent, -ant, -ist, -at, -oge, -graf**: *der Student, Praktikant, Journalist, Kandidat, Psychologe, Fotograf*
- neke druge: *der Mensch, Herr (den Herr**n**), Nachbar, Bauer, Held, Bär*

Napomena: *der Name* u genitivu: *des Namens*.

Kao govornik bosanskog navikli ste da se imenice mijenjaju po padežima (*kolega – kolegu – kolegi*) — ovdje je princip sličan, samo jednostavniji: jedan nastavak **-(e)n** za sve. Posebno pazite na **Herr**: *Ich schreibe Herr**n** Weber.* — Pišem gospodinu Weberu.`,
  },
  rules: [
    ['-(e)n everywhere except Nominative singular // Tekil yalın hariç her yerde -(e)n // -(e)n svuda osim u nominativu jednine',
     'der Kunde – den/dem/des Kunden. // der Kunde – den/dem/des Kunden. // der Kunde – den/dem/des Kunden.',
     [['Ich habe den Kunden zurückgerufen.', 'I called the customer back. // Müşteriyi geri aradım. // Nazvao sam kupca.'],
      ['Kannst du dem Praktikanten helfen?', 'Can you help the intern? // Stajyere yardım edebilir misin? // Možeš li pomoći pripravniku?']]],
    ['Herr → Herrn // Herr → Herrn // Herr → Herrn',
     'In letters: Sehr geehrter Herr Weber, … ; an Herrn Weber. // Mektuplarda: Sehr geehrter Herr Weber, … ; an Herrn Weber. // U pismima: Sehr geehrter Herr Weber, … ; an Herrn Weber.',
     [['Ich habe Herrn Becker nach seiner Meinung gefragt.', 'I asked Mr Becker for his opinion. // Bay Becker\'e fikrini sordum. // Pitao sam gospodina Beckera za mišljenje.']]],
  ],
  mist: [
    ['Ich frage den Nachbar.', 'Ich frage den Nachbarn.', 'Nachbar is an n-noun. // Nachbar bir n-ismidir. // Nachbar je n-imenica.'],
    ['Ich spreche mit dem Student.', 'Ich spreche mit dem Studenten.', '-ent nouns take -en. // -ent ile bitenler -en alır. // Imenice na -ent dobijaju -en.'],
    ['Der Kollegen ist nett.', 'Der Kollege ist nett.', 'Nominative singular has no -n. // Tekil yalında -n yok. // Nominativ jednine nema -n.'],
  ],
  x: [
    Z('fill_blank', 'Ich habe ein Problem mit meinem Nachbar___. Ich will morgen mit Herr___ Schulz sprechen, dem Hausmeister.', [['n', ['n', 'en', '—']], ['n', ['n', 'en', '—']]]),
    C('case_selection', 'Hast du den neuen ___ schon kennengelernt?', ['Kollegen', 'Kollege', 'Kolleges'], 0),
    K('word_categorization', [['n-Deklination', ['der Kunde', 'der Journalist', 'der Mensch', 'der Herr']], ['normal', ['der Lehrer', 'der Freund', 'der Arzt', 'der Vater']]]),
    I('grammar_correction', 'Korrigieren Sie: Wir haben dem Patient alles erklärt.', ['Wir haben dem Patienten alles erklärt.']),
  ],
  rel: ['de-g-genitive-case', 'de-g-accusative-case', 'de-g-dative-case'],
},
{
  id: 'de-g-konjunktiv-ii-past', cat: 'mood',
  title: 'Konjunktiv II past: hätte/wäre + participle // Geçmiş Konjunktiv II: hätte/wäre + ortaç // Konjunktiv II prošli: hätte/wäre + particip',
  exp: {
    en: `To talk about **unreal situations in the past** — regrets, criticism, missed chances — use **hätte/wäre + past participle** (= English *would have done / had done*):
- *Ich **hätte** das Hotel nicht **buchen** sollen.* — I shouldn't have booked the hotel.
- ***Wenn** ich das **gewusst hätte**, **wäre** ich nicht **gekommen**.* — If I had known that, I wouldn't have come.
- *Fast **wäre** ich zu spät **gekommen**.* — I almost came too late.

*hätte* or *wäre*: the same choice as in the Perfekt (*ist gekommen → wäre gekommen; hat gewusst → hätte gewusst*).

**With modal verbs** (double infinitive): ***hätte** … **machen sollen/müssen/können***:
*Sie **hätten** mich **informieren müssen**!* — You should have informed me!

Typical for **complaints**: *Ich **hätte erwartet**, dass … / Das **hätte** nicht **passieren dürfen**.*`,
    tr: `**Geçmişteki gerçek dışı durumlar** — pişmanlık, eleştiri, kaçırılmış fırsatlar — için **hätte/wäre + Partizip II** kullanılır. Türkçede **-seydi … -ırdı** / **-meliydi** yapısına karşılık gelir:
- *Ich **hätte** das Hotel nicht **buchen** sollen.* — O oteli **ayırtmamalıydım**.
- ***Wenn** ich das **gewusst hätte**, **wäre** ich nicht **gekommen**.* — Bunu **bilseydim gelmezdim**.
- *Fast **wäre** ich zu spät **gekommen**.* — Az kalsın geç **kalıyordum**.

*hätte* mı *wäre* mi: Perfekt'teki seçimle aynı (*ist gekommen → wäre gekommen; hat gewusst → hätte gewusst*).

**Modal fiillerle** (çift mastar): ***hätte** … **machen sollen/müssen/können***:
*Sie **hätten** mich **informieren müssen**!* — Bana **haber vermeniz gerekirdi**!

**Şikâyetlerde** tipiktir: *Ich **hätte erwartet**, dass …* — …-mesini beklerdim. *Das **hätte** nicht **passieren dürfen**.* — Bu olmamalıydı.`,
    bs: `Za **nestvarne situacije u prošlosti** — žaljenje, kritiku, propuštene prilike — koristi se **hätte/wäre + particip**. Odgovara bosanskom **prošlom kondicionalu** (*bio bih došao*) ili, češće u govoru, *da sam znao, ne bih došao*:
- *Ich **hätte** das Hotel nicht **buchen** sollen.* — **Nisam trebao** rezervisati taj hotel.
- ***Wenn** ich das **gewusst hätte**, **wäre** ich nicht **gekommen**.* — **Da sam** to **znao**, ne **bih došao**.
- *Fast **wäre** ich zu spät **gekommen**.* — Umalo nisam zakasnio.

*hätte* ili *wäre*: isti izbor kao u Perfektu (*ist gekommen → wäre gekommen; hat gewusst → hätte gewusst*).

**S modalnim glagolima** (dvostruki infinitiv): ***hätte** … **machen sollen/müssen/können***:
*Sie **hätten** mich **informieren müssen**!* — **Trebali ste** me obavijestiti!

Tipično u **žalbama**: *Ich **hätte erwartet**, dass …* — Očekivao bih da … *Das **hätte** nicht **passieren dürfen**.* — To se nije smjelo desiti.`,
  },
  rules: [
    ['hätte/wäre + participle // hätte/wäre + ortaç // hätte/wäre + particip',
     'Unreal past in both clauses of a wenn-sentence. // wenn cümlesinin iki yanında da gerçek dışı geçmiş. // Nestvarna prošlost u obje rečenice.',
     [['Wenn der Zug pünktlich gewesen wäre, hätte ich den Anschluss bekommen.', 'If the train had been on time, I would have made the connection. // Tren zamanında olsaydı aktarmaya yetişirdim. // Da je voz bio tačan, stigao bih na presjedanje.']]],
    ['hätte + infinitive + modal infinitive // hätte + mastar + modal mastar // hätte + infinitiv + modalni infinitiv',
     'Criticism and regret: hätte … sollen / müssen / können. // Eleştiri ve pişmanlık: hätte … sollen / müssen / können. // Kritika i žaljenje: hätte … sollen / müssen / können.',
     [['Du hättest mich anrufen können!', 'You could have called me! // Beni arayabilirdin! // Mogao si me nazvati!']]],
  ],
  mist: [
    ['Wenn ich das gewusst habe, wäre ich nicht gekommen.', 'Wenn ich das gewusst hätte, wäre ich nicht gekommen.', 'Konjunktiv in both clauses. // İki cümlede de Konjunktiv. // Konjunktiv u obje rečenice.'],
    ['Ich hätte gekommen.', 'Ich wäre gekommen.', 'kommen takes sein → wäre. // kommen sein alır → wäre. // kommen ide sa sein → wäre.'],
    ['Sie hätten mich informieren gemusst.', 'Sie hätten mich informieren müssen.', 'Modal verb: infinitive, not participle. // Modal fiil: ortaç değil mastar. // Modalni glagol: infinitiv, ne particip.'],
  ],
  x: [
    Z('fill_blank', 'Wenn ich früher losgefahren ___, ___ ich den Flug nicht verpasst.', [['wäre', ['wäre', 'hätte', 'würde']], ['hätte', ['wäre', 'hätte', 'habe']]],
      'If I had left earlier, I wouldn\'t have missed the flight. // Daha erken yola çıksaydım uçağı kaçırmazdım. // Da sam ranije krenuo, ne bih propustio let.'),
    I('sentence_transformation', 'Bedauern: Ich habe nicht gelernt. → Ich hätte …', ['Ich hätte lernen sollen.', 'Ich hätte mehr lernen sollen.', 'Ich hätte gelernt.']),
    I('sentence_transformation', 'Irreal: Das Wetter war schlecht. Wir sind nicht gewandert. → Wenn das Wetter gut …', ['Wenn das Wetter gut gewesen wäre, wären wir gewandert.']),
    C('correct_sentence_selection', 'Which complaint is correct? // Hangi şikâyet doğru? // Koja žalba je tačna?', ['Sie hätten mir das vorher sagen müssen.', 'Sie hätten mir das vorher sagen gemusst.', 'Sie wären mir das vorher sagen müssen.'], 0),
  ],
  rel: ['de-g-konjunktiv-ii-present', 'de-g-perfekt-sein', 'de-g-perfekt-haben'],
},
];
