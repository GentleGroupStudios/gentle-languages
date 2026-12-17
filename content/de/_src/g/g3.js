const { C, Z, I, O, M, K } = require('../h');

module.exports = [
{
  id: 'de-g-konjunktiv-ii-present', cat: 'mood',
  title: 'Konjunktiv II (present): wishes, unreal conditions, advice // Konjunktiv II (şimdiki): dilek, gerçek dışı koşul, tavsiye // Konjunktiv II (sadašnji): želje, nestvarni uslovi, savjeti',
  exp: {
    en: `**Konjunktiv II** is the German **conditional/subjunctive** — used for wishes, unreal situations, polite requests and advice. It corresponds to English *would / could / were*.

**Most verbs:** *würde* + infinitive at the end: *Ich **würde** gern im Ausland **arbeiten**.*

**Frequent verbs have their own forms** (use them instead of *würde*):
| | sein | haben | können | müssen | sollen | dürfen | wissen |
|---|---|---|---|---|---|---|---|
| ich/er | **wäre** | **hätte** | **könnte** | **müsste** | **sollte** | **dürfte** | **wüsste** |
| wir/sie | wären | hätten | könnten | müssten | sollten | dürften | wüssten |
(du wärst, hättest, könntest …)

**Unreal conditions:** *Wenn ich mehr Zeit **hätte**, **würde** ich einen Kurs **machen**.* — If I **had** more time, I **would** take a course. (In German, Konjunktiv appears in **both** clauses — not like English *if I had*.)

**Wishes:** *Ich **wünschte**, ich **wäre** …* / ***Wenn** ich doch … **hätte**!*
**Advice:** *Du **solltest** mehr schlafen. An deiner Stelle **würde** ich …*
**Politeness:** ***Könnten** Sie mir helfen? **Hätten** Sie kurz Zeit?*`,
    tr: `**Konjunktiv II**, Almancanın **dilek-şart kipidir**: dilekler, gerçek dışı durumlar, kibar rica ve tavsiyeler için kullanılır. Türkçedeki **-se/-sa … -ırdı** yapısına (*zamanım olsa giderdim*) ve **-meli** (tavsiye) yapısına karşılık gelir.

**Çoğu fiil:** *würde* + sonda mastar: *Ich **würde** gern im Ausland **arbeiten**.* — Yurt dışında çalışmak **isterdim**.

**Sık fiillerin kendi biçimleri vardır:**
| | sein | haben | können | müssen | sollen | dürfen | wissen |
|---|---|---|---|---|---|---|---|
| ich/er | **wäre** | **hätte** | **könnte** | **müsste** | **sollte** | **dürfte** | **wüsste** |
| wir/sie | wären | hätten | könnten | müssten | sollten | dürften | wüssten |

**Gerçek dışı koşul:** *Wenn ich mehr Zeit **hätte**, **würde** ich einen Kurs **machen**.* — Daha çok vaktim **olsa** bir kursa **giderdim**. Türkçedeki gibi iki cümlede de kip işareti var: *olsa* → *hätte*, *giderdim* → *würde … machen*.

**Dilek:** *Ich wünschte, ich **wäre** …* — Keşke … olsaydım.
**Tavsiye:** *Du **solltest** mehr schlafen.* — Daha çok uyuman**ı** gerek / uyumalısın. *An deiner Stelle **würde** ich …* — Senin yerinde olsam …
**Nezaket:** ***Könnten** Sie mir helfen?* — Bana yardım edebilir misiniz?`,
    bs: `**Konjunktiv II** je njemački **kondicional** — za želje, nestvarne situacije, ljubazne molbe i savjete. Odgovara bosanskom **kondicionalu** (*išao bih, bio bih, imao bih*).

**Većina glagola:** *würde* + infinitiv na kraju: *Ich **würde** gern im Ausland **arbeiten**.* — Rado **bih radio** u inostranstvu.

**Česti glagoli imaju vlastite oblike** (koristite ih umjesto *würde*):
| | sein | haben | können | müssen | sollen | dürfen | wissen |
|---|---|---|---|---|---|---|---|
| ich/er | **wäre** | **hätte** | **könnte** | **müsste** | **sollte** | **dürfte** | **wüsste** |
| wir/sie | wären | hätten | könnten | müssten | sollten | dürften | wüssten |

**Nestvarni uslov:** *Wenn ich mehr Zeit **hätte**, **würde** ich einen Kurs **machen**.* — Kad **bih imao** više vremena, **upisao bih** kurs. Kao u bosanskom, kondicional je u **obje** rečenice.

**Želje:** *Ich wünschte, ich **wäre** …* — Volio bih da sam …
**Savjeti:** *Du **solltest** mehr schlafen.* — Trebao bi više spavati. *An deiner Stelle **würde** ich …* — Na tvom mjestu ja bih …
**Ljubaznost:** ***Könnten** Sie mir helfen?* — Biste li mi mogli pomoći?

Pazite na red riječi: *würde* je na 2. mjestu, infinitiv na **kraju**: *Ich würde das nicht machen.*`,
  },
  rules: [
    ['würde + infinitive // würde + mastar // würde + infinitiv',
     'For most verbs; the infinitive goes to the end. // Çoğu fiil için; mastar sona gider. // Za većinu glagola; infinitiv ide na kraj.',
     [['Ich würde gern in einem internationalen Team arbeiten.', 'I would like to work in an international team. // Uluslararası bir ekipte çalışmak isterdim. // Rado bih radio u međunarodnom timu.']]],
    ['wäre, hätte, könnte … // wäre, hätte, könnte … // wäre, hätte, könnte …',
     'sein, haben and modal verbs use their own forms. // sein, haben ve modal fiillerin kendi biçimleri kullanılır. // sein, haben i modalni glagoli imaju vlastite oblike.',
     [['Wenn ich einen Führerschein hätte, könnte ich die Stelle bekommen.', 'If I had a driving licence, I could get the job. // Ehliyetim olsa o işi alabilirdim. // Da imam vozačku dozvolu, mogao bih dobiti posao.']]],
    ['Advice: sollte, würde an deiner Stelle // Tavsiye: sollte, an deiner Stelle // Savjet: sollte, an deiner Stelle',
     'Du solltest … / Sie sollten … / An Ihrer Stelle würde ich … / Wie wäre es mit …? // Du solltest … / Sie sollten … / An Ihrer Stelle würde ich … / Wie wäre es mit …? // Du solltest … / Sie sollten … / An Ihrer Stelle würde ich … / Wie wäre es mit …?',
     [['An deiner Stelle würde ich mit dem Chef sprechen.', 'If I were you, I would talk to the boss. // Senin yerinde olsam patronla konuşurdum. // Na tvom mjestu ja bih razgovarao sa šefom.']]],
  ],
  mist: [
    ['Wenn ich reich würde sein, …', 'Wenn ich reich wäre, …', 'sein → wäre (no würde). // sein → wäre (würde yok). // sein → wäre (bez würde).'],
    ['Ich würde gern arbeiten im Ausland.', 'Ich würde gern im Ausland arbeiten.', 'Infinitive at the end. // Mastar sonda. // Infinitiv na kraju.'],
    ['Wenn ich Zeit habe, würde ich kommen.', 'Wenn ich Zeit hätte, würde ich kommen.', 'Unreal condition → Konjunktiv in both clauses. // Gerçek dışı koşul → iki cümlede de Konjunktiv. // Nestvarni uslov → konjunktiv u obje rečenice.'],
    ['Du solltest mehr schlafen gehen zu.', 'Du solltest mehr schlafen.', 'No zu after sollte. // sollte\'den sonra zu yok. // Bez zu poslije sollte.'],
  ],
  x: [
    Z('verb_conjugation', 'Wenn ich mehr Geld ___ (haben), ___ (sein) ich jetzt in Urlaub. Dann ___ (können) ich jeden Tag schwimmen.', ['hätte', 'wäre', 'könnte'],
      'If I had more money, I would be on holiday now. Then I could swim every day. // Daha çok param olsa şimdi tatilde olurdum. O zaman her gün yüzebilirdim. // Da imam više novca, sad bih bio na odmoru. Onda bih mogao svaki dan plivati.'),
    I('sentence_transformation', 'Irreal: Ich habe keine Zeit. Ich komme nicht. → Wenn ich Zeit …', ['Wenn ich Zeit hätte, würde ich kommen.', 'Wenn ich Zeit hätte, käme ich.']),
    C('correct_sentence_selection', 'Polite request — which is best? // Kibar rica — hangisi en iyi? // Ljubazna molba — šta je najbolje?', ['Könnten Sie mir bitte den Weg erklären?', 'Erklären Sie mir den Weg!', 'Sie können mir den Weg erklären.'], 0),
    O('word_ordering', 'If I were you, I would apply. // Senin yerinde olsam başvururdum. // Na tvom mjestu ja bih se prijavio.', 'An || deiner || Stelle || würde || ich || mich || bewerben'),
  ],
  rel: ['de-g-konjunktiv-ii-polite', 'de-g-konjunktiv-ii-past', 'de-g-wenn-clauses'],
},
{
  id: 'de-g-prepositional-adverbs', cat: 'pronouns',
  title: 'da- and wo-compounds (darauf, worauf …) // da- ve wo- bileşikleri (darauf, worauf …) // Spojevi s da- i wo- (darauf, worauf …)',
  exp: {
    en: `With verbs that take a preposition (*warten auf, sich freuen über, denken an*), German refers to **things and ideas** with **da(r) + preposition** and asks with **wo(r) + preposition**:
- *Ich freue mich **auf das Gespräch**. → Ich freue mich **darauf**.* (I'm looking forward to it.)
- ***Worauf** freust du dich?* — What are you looking forward to?

Add **-r-** if the preposition starts with a vowel: *dar**an**, dar**über**, wor**auf**, wor**um*** — but *da**mit**, wo**von**, da**für***.

**For people**, use preposition + pronoun: *Ich warte **auf ihn**. **Auf wen** wartest du?*

*da*-words can also point forward to a whole clause: *Ich freue mich **darauf**, **dass** du kommst / Sie **zu** sehen.*

English often uses *it* or *that* at the end (*I'm looking forward to it / What are you thinking about?*). In German the preposition can never stand alone at the end.`,
    tr: `Edatlı fiillerde (*warten auf, sich freuen über, denken an*) Almanca **şeylere ve fikirlere** **da(r) + edat** ile gönderme yapar, sorarken de **wo(r) + edat** kullanır:
- *Ich freue mich **auf das Gespräch**. → Ich freue mich **darauf**.* — **Onu** dört gözle bekliyorum.
- ***Worauf** freust du dich?* — **Neyi** dört gözle bekliyorsun?

Edat ünlüyle başlıyorsa araya **-r-** girer: *dar**an**, dar**über**, wor**auf*** — ama *da**mit**, wo**von**, da**für***.

**İnsanlar için** edat + zamir kullanılır: *Ich warte **auf ihn**.* — **Onu** bekliyorum. ***Auf wen** wartest du?* — **Kimi** bekliyorsun?

Türkçede bu ayrım yoktur (*onu* hem kişi hem şey için); Almancada şey → *darauf*, kişi → *auf ihn*.

*da*-sözcükleri ardından gelen bir yan cümleye de işaret edebilir: *Ich freue mich **darauf**, **dass** du kommst.* — Gelmeni dört gözle bekliyorum.`,
    bs: `Kod glagola s prijedlogom (*warten auf, sich freuen über, denken an*) njemački za **stvari i ideje** koristi **da(r) + prijedlog**, a pita se sa **wo(r) + prijedlog**:
- *Ich freue mich **auf das Gespräch**. → Ich freue mich **darauf**.* — Radujem se **tome**.
- ***Worauf** freust du dich?* — **Čemu** se raduješ?

Ako prijedlog počinje samoglasnikom, dodaje se **-r-**: *dar**an**, dar**über**, wor**auf*** — ali *da**mit**, wo**von**, da**für***.

**Za osobe** se koristi prijedlog + zamjenica: *Ich warte **auf ihn**.* — Čekam **njega**. ***Auf wen** wartest du?* — **Koga** čekaš?

To je slično bosanskom: *O čemu misliš?* (stvar) / *O kome misliš?* (osoba) — njemački: ***Woran** denkst du? / **An wen** denkst du?*

*da*-riječi mogu najavljivati i cijelu rečenicu: *Ich freue mich **darauf**, **dass** du kommst.* — Radujem se **tome što** dolaziš.`,
  },
  rules: [
    ['da(r) + preposition for things // Şeyler için da(r) + edat // da(r) + prijedlog za stvari',
     'damit, dafür, davon, dazu, daran, darauf, darüber, darum … // damit, dafür, davon, dazu, daran, darauf, darüber, darum … // damit, dafür, davon, dazu, daran, darauf, darüber, darum …',
     [['Hast du an den Termin gedacht? – Ja, ich habe daran gedacht.', 'Did you remember the appointment? – Yes, I remembered it. // Randevuyu hatırladın mı? – Evet, hatırladım. // Jesi li mislio na termin? – Da, mislio sam na to.']]],
    ['wo(r) + preposition in questions // Sorularda wo(r) + edat // wo(r) + prijedlog u pitanjima',
     'Womit? Wofür? Worüber? Woran? Worauf? // Womit? Wofür? Worüber? Woran? Worauf? // Womit? Wofür? Worüber? Woran? Worauf?',
     [['Wofür interessieren Sie sich?', 'What are you interested in? // Neye ilgi duyuyorsunuz? // Za šta se zanimate?']]],
    ['People: preposition + pronoun // Kişiler: edat + zamir // Osobe: prijedlog + zamjenica',
     'Mit wem? – Mit ihr. Über wen? – Über ihn. // Mit wem? – Mit ihr. Über wen? – Über ihn. // Mit wem? – Mit ihr. Über wen? – Über ihn.',
     [['Über wen sprecht ihr? – Über unseren neuen Chef.', 'Who are you talking about? – About our new boss. // Kimden bahsediyorsunuz? – Yeni patronumuzdan. // O kome pričate? – O našem novom šefu.']]],
  ],
  mist: [
    ['Ich freue mich auf es.', 'Ich freue mich darauf.', 'For things use da(r)- + preposition. // Şeyler için da(r)- + edat. // Za stvari: da(r)- + prijedlog.'],
    ['Wo denkst du an?', 'Woran denkst du?', 'wo + r + an as one word. // wo + r + an tek sözcük. // wo + r + an kao jedna riječ.'],
    ['Ich warte darauf. (= on my friend)', 'Ich warte auf ihn.', 'For people: preposition + pronoun. // Kişiler için: edat + zamir. // Za osobe: prijedlog + zamjenica.'],
    ['Daauf …', 'Darauf …', 'Add -r- before vowels. // Ünlüden önce -r- eklenir. // Ispred samoglasnika dodaje se -r-.'],
  ],
  x: [
    Z('fill_blank', '___ haben Sie in Ihrer letzten Stelle gearbeitet? – Mit Kunden aus der ganzen Welt. Ich habe mich ___ immer gefreut.', [['Womit', ['Womit', 'Mit was', 'Mit wem']], ['darüber', ['darüber', 'über es', 'worüber']]]),
    C('correct_sentence_selection', 'Which answer is correct? Denkst du an deine Familie? // Hangi cevap doğru? // Koji odgovor je tačan?', ['Ja, ich denke oft an sie.', 'Ja, ich denke oft daran.', 'Ja, ich denke oft woran.'], 0),
    I('sentence_transformation', 'Ersetzen Sie: Ich interessiere mich für die Stelle. → Ich interessiere mich …', ['Ich interessiere mich dafür.']),
    M('word_matching', [['warten auf', 'Worauf? – Darauf.'], ['sprechen über', 'Worüber? – Darüber.'], ['denken an', 'Woran? – Daran.'], ['träumen von', 'Wovon? – Davon.'], ['zufrieden sein mit', 'Womit? – Damit.']]),
  ],
  rel: ['de-g-verbs-with-prepositions', 'de-g-w-questions'],
},
{
  id: 'de-g-um-zu-damit', cat: 'clauses',
  title: 'Purpose: um … zu and damit // Amaç: um … zu ve damit // Namjera: um … zu i damit',
  exp: {
    en: `To express **purpose** (*in order to / so that*):

**um … zu + infinitive** — when the subject is the **same**:
*Ich rufe an, **um** einen Termin **zu vereinbaren**.* — I'm calling (in order) to make an appointment.

**damit + clause (verb at the end)** — when the subjects are **different** (also possible with the same subject):
*Ich schicke dir die Datei, **damit** du sie **prüfst**.* — so that **you** check it.

Separable verbs: *um … an**zu**rufen*. Modal verbs are **not** used in *um … zu* or usually in *damit* clauses — the meaning "want" is already included:
~~damit du es lesen kannst~~ → *damit du es liest* (both are possible, the second is more elegant).

Question: ***Wozu**?* / ***Wofür**?* — What for?

English *to* = *um … zu*, but German needs *um* and a comma: *Ich lerne Deutsch, **um** in Deutschland **zu** studieren.*`,
    tr: `**Amaç** bildirmek için (*-mek için / -sin diye*):

**um … zu + mastar** — özne **aynıysa**:
*Ich rufe an, **um** einen Termin **zu vereinbaren**.* — Randevu **almak için** arıyorum.

**damit + yan cümle (fiil sonda)** — özneler **farklıysa** (aynı özneyle de olabilir):
*Ich schicke dir die Datei, **damit** du sie **prüfst**.* — Kontrol **etmen için** / **edesin diye** dosyayı sana gönderiyorum.

Türkçedeki *-mek için* ≈ *um … zu*, *-sın diye / -mesi için* ≈ *damit*.

Ayrılabilen fiiller: *um … an**zu**rufen*. *um … zu* içinde modal fiil kullanılmaz; *damit* içinde de genellikle gerekmez — "istemek" anlamı zaten içinde vardır.

Soru: ***Wozu**? / **Wofür**?* — Ne için?

Sıra yine Türkçenin tersi: önce ana cümle, sonra amaç: *Ich lerne Deutsch, um in Deutschland zu studieren.* — Almanya'da **okumak için** Almanca öğreniyorum.`,
    bs: `Za izražavanje **namjere** (*da bi, kako bi, radi*):

**um … zu + infinitiv** — kad je subjekat **isti**:
*Ich rufe an, **um** einen Termin **zu vereinbaren**.* — Zovem **da bih** dogovorio termin.

**damit + rečenica (glagol na kraju)** — kad su subjekti **različiti** (moguće i s istim):
*Ich schicke dir die Datei, **damit** du sie **prüfst**.* — Šaljem ti datoteku **da je** provjeriš / **kako bi** je provjerio.

Bosanski koristi "da (bi)" za oba slučaja — u njemačkom morate provjeriti subjekat: isti → *um … zu*, različit → *damit*.

Odvojivi glagoli: *um … an**zu**rufen*. U *um … zu* ne koriste se modalni glagoli (~~um … zu können~~), a ni uz *damit* obično nisu potrebni.

Pitanje: ***Wozu**? / **Wofür**?* — Zašto? Čemu? Za šta?

Pažnja: ne miješajte *damit* (da bi) i *damit* (s tim): *Was machst du **damit**?* — Šta radiš s tim?`,
  },
  rules: [
    ['Same subject: um … zu // Aynı özne: um … zu // Isti subjekat: um … zu',
     'No subject and no modal verb in the um-clause. // um cümlesinde özne ve modal fiil yok. // U um-rečenici nema subjekta ni modalnog glagola.',
     [['Ich gehe zur Bank, um ein Konto zu eröffnen.', 'I\'m going to the bank to open an account. // Hesap açmak için bankaya gidiyorum. // Idem u banku da otvorim račun.']]],
    ['Different subjects: damit // Farklı özneler: damit // Različiti subjekti: damit',
     'damit + subject + … + verb at the end. // damit + özne + … + fiil sonda. // damit + subjekat + … + glagol na kraju.',
     [['Ich spreche langsam, damit alle mich verstehen.', 'I speak slowly so that everyone understands me. // Herkes beni anlasın diye yavaş konuşuyorum. // Govorim polako da me svi razumiju.']]],
  ],
  mist: [
    ['Ich lerne Deutsch für in Deutschland zu arbeiten.', 'Ich lerne Deutsch, um in Deutschland zu arbeiten.', 'Purpose with infinitive: um … zu, not für. // Mastar ile amaç: um … zu, für değil. // Namjera s infinitivom: um … zu, ne für.'],
    ['Ich schreibe dir, um du antwortest.', 'Ich schreibe dir, damit du antwortest.', 'Different subject → damit. // Farklı özne → damit. // Različit subjekat → damit.'],
    ['Ich spare, um ein Auto kaufen zu können zu.', 'Ich spare, um ein Auto zu kaufen.', 'Keep it simple: um … zu + infinitive. // Basit tutun: um … zu + mastar. // Jednostavno: um … zu + infinitiv.'],
  ],
  x: [
    K('word_categorization', [['um … zu', ['Ich rufe an, … einen Termin zu machen.', 'Sie lernt abends, … die Prüfung zu bestehen.']], ['damit', ['Ich erkläre es noch einmal, … du es verstehst.', 'Wir schreiben ein Protokoll, … alle informiert sind.']]]),
    I('sentence_transformation', 'Verbinden Sie mit um … zu: Ich gehe zum Amt. Ich melde mich an.', ['Ich gehe zum Amt, um mich anzumelden.']),
    I('sentence_transformation', 'Verbinden Sie mit damit: Ich schicke die Tagesordnung. Alle können sich vorbereiten.', ['Ich schicke die Tagesordnung, damit alle sich vorbereiten können.', 'Ich schicke die Tagesordnung, damit sich alle vorbereiten können.', 'Ich schicke die Tagesordnung, damit alle sich vorbereiten.', 'Ich schicke die Tagesordnung, damit sich alle vorbereiten.']),
    Z('fill_blank', 'Die Chefin schreibt eine Mail, ___ niemand den Termin vergisst. Ich stehe früher auf, ___ pünktlich ___ sein.', [['damit', ['damit', 'um', 'dass']], ['um', ['um', 'damit', 'für']], ['zu', ['zu', 'damit', 'für']]]),
  ],
  rel: ['de-g-infinitive-with-zu', 'de-g-subordinate-clauses'],
},
{
  id: 'de-g-concessive-obwohl', cat: 'conjunctions',
  title: 'obwohl and trotzdem: concession // obwohl ve trotzdem: karşıtlık // obwohl i trotzdem: dopuštanje',
  exp: {
    en: `To say something happens **in spite of** something else:

**obwohl** (*although*) is a subordinating conjunction → **verb at the end**:
*Ich gehe zur Arbeit, **obwohl** ich krank **bin**.*
***Obwohl** ich krank **bin**, gehe ich zur Arbeit.* (then: verb–subject!)

**trotzdem** (*nevertheless, still*) is an **adverb** → it occupies position 1 or sits in the middle field, the verb stays in **position 2**:
*Ich bin krank. **Trotzdem gehe** ich zur Arbeit.* / *Ich gehe **trotzdem** zur Arbeit.*

The preposition **trotz + genitive** expresses the same idea in nominal style: ***Trotz** meiner Krankheit gehe ich zur Arbeit.*

| obwohl + clause | trotzdem + main clause | trotz + noun |
|---|---|---|
| although | nevertheless | despite |`,
    tr: `Bir şeyin başka bir şeye **rağmen** olduğunu söylemek için:

**obwohl** (*-dığı halde, -masına rağmen*) bir yan cümle bağlacıdır → **fiil sonda**:
*Ich gehe zur Arbeit, **obwohl** ich krank **bin**.* — Hasta **olmama rağmen** işe gidiyorum.
***Obwohl** ich krank **bin**, gehe ich zur Arbeit.* (ardından: fiil–özne!)

**trotzdem** (*yine de, buna rağmen*) bir **zarftır** → 1. yerde ya da cümle ortasında durur; fiil **2. sırada** kalır:
*Ich bin krank. **Trotzdem gehe** ich zur Arbeit.* — Hastayım. **Yine de** işe gidiyorum.

**trotz + Genitiv** aynı fikri isimle anlatır: ***Trotz** meiner Krankheit …* — Hastalığım**a rağmen** …

Türkçede *-e rağmen* hem isimle hem fiille kullanılır; Almancada üç ayrı yapı vardır:
| obwohl + yan cümle | trotzdem + ana cümle | trotz + isim |
|---|---|---|
| -dığı halde | yine de | -e rağmen |`,
    bs: `Da kažemo da se nešto dešava **uprkos** nečemu:

**obwohl** (*iako, mada*) je veznik zavisne rečenice → **glagol na kraju**:
*Ich gehe zur Arbeit, **obwohl** ich krank **bin**.* — Idem na posao **iako sam** bolestan.
***Obwohl** ich krank **bin**, gehe ich zur Arbeit.* (zatim: glagol–subjekat!)

**trotzdem** (*ipak, uprkos tome*) je **prilog** → stoji na 1. mjestu ili u sredini, glagol ostaje na **2. mjestu**:
*Ich bin krank. **Trotzdem gehe** ich zur Arbeit.* — Bolestan sam. **Ipak** idem na posao.

Prijedlog **trotz + genitiv** izražava istu ideju imenicom: ***Trotz** meiner Krankheit …* — **Uprkos** svojoj bolesti …

| obwohl + rečenica | trotzdem + glavna rečenica | trotz + imenica |
|---|---|---|
| iako | ipak | uprkos |

Česta greška: bosansko "iako" ne mijenja red riječi, ali *obwohl* šalje glagol na kraj.`,
  },
  rules: [
    ['obwohl → verb at the end // obwohl → fiil sonda // obwohl → glagol na kraju',
     'If the obwohl-clause comes first, the main clause starts with the verb. // obwohl cümlesi önce gelirse ana cümle fiille başlar. // Ako obwohl-rečenica dolazi prva, glavna počinje glagolom.',
     [['Obwohl sie wenig Erfahrung hatte, bekam sie die Stelle.', 'Although she had little experience, she got the job. // Az deneyimi olmasına rağmen işi aldı. // Iako je imala malo iskustva, dobila je posao.']]],
    ['trotzdem → verb in position 2 // trotzdem → fiil 2. sırada // trotzdem → glagol na 2. mjestu',
     'trotzdem refers back to the previous sentence. // trotzdem önceki cümleye gönderme yapar. // trotzdem se odnosi na prethodnu rečenicu.',
     [['Das Team hatte viel Stress. Trotzdem war die Stimmung gut.', 'The team was very stressed. Nevertheless the atmosphere was good. // Ekip çok stresliydi. Yine de hava iyiydi. // Tim je bio pod velikim stresom. Ipak je atmosfera bila dobra.']]],
  ],
  mist: [
    ['Obwohl ich bin müde, arbeite ich.', 'Obwohl ich müde bin, arbeite ich.', 'obwohl sends the verb to the end. // obwohl fiili sona gönderir. // obwohl šalje glagol na kraj.'],
    ['Ich bin müde, trotzdem ich arbeite.', 'Ich bin müde, trotzdem arbeite ich.', 'After trotzdem: verb in position 2. // trotzdem\'den sonra fiil 2. sırada. // Poslije trotzdem glagol na 2. mjestu.'],
    ['Trotzdem dem Regen …', 'Trotz des Regens …', 'Before a noun use trotz. // İsimden önce trotz. // Ispred imenice: trotz.'],
  ],
  x: [
    Z('fill_blank', '___ ich Überstunden mache, schaffe ich nicht alles. Ich bin oft erschöpft. ___ gehe ich gern zur Arbeit.', [['Obwohl', ['Obwohl', 'Trotzdem', 'Trotz']], ['Trotzdem', ['Obwohl', 'Trotzdem', 'Trotz']]]),
    I('sentence_transformation', 'Mit obwohl: Es regnet. Wir machen einen Ausflug. → Wir machen …', ['Wir machen einen Ausflug, obwohl es regnet.']),
    I('sentence_transformation', 'Mit trotzdem: Er hat wenig Zeit. Er hilft mir. → Er hat wenig Zeit. Trotzdem …', ['Trotzdem hilft er mir.']),
    C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Obwohl der Chef nett ist, gibt es oft Konflikte.', 'Obwohl der Chef ist nett, gibt es oft Konflikte.', 'Obwohl der Chef nett ist, es gibt oft Konflikte.'], 0),
  ],
  rel: ['de-g-connecting-adverbs', 'de-g-genitive-prepositions', 'de-g-subordinate-clauses'],
},
{
  id: 'de-g-adjectives-as-nouns', cat: 'adjectives',
  title: 'Adjectives used as nouns // İsim olarak kullanılan sıfatlar // Pridjevi kao imenice',
  exp: {
    en: `Many German nouns for people are **adjectives or participles** used as nouns: *der Kranke* (the sick man), *die Angestellte* (the employee), *die Deutschen*, *ein Bekannter* (an acquaintance), *die Verletzten* (the injured).

They are written with a **capital letter** but keep **adjective endings** — so the ending changes with the article:
| | with der/die/das | with ein/kein |
|---|---|---|
| m | **der** Kranke | **ein** Kranker |
| f | **die** Kranke | **eine** Kranke |
| pl | **die** Kranken | — Kranke / **keine** Kranken |
| Dat. | **dem** Kranken | **einem** Kranken |

Typical words: *der/die Angehörige* (relative), *Erwachsene, Jugendliche, Verwandte, Bekannte, Deutsche, Angestellte, Arbeitslose, Verletzte, Versicherte*.

Neuter for abstract ideas: *das Gute, etwas Neues, nichts Besonderes, alles Gute*.

English uses *the sick* only for groups; German uses these forms for individuals too: *ein Deutscher* = a German (man).`,
    tr: `Almancada insanlar için kullanılan birçok isim aslında **isimleşmiş sıfat ya da ortaçtır**: *der Kranke* (hasta adam), *die Angestellte* (kadın çalışan), *die Deutschen* (Almanlar), *ein Bekannter* (bir tanıdık).

Türkçede de sıfatlar isim gibi kullanılır (*hastalar, yaşlılar, gençler*), ama ek almaz. Almancada ise bu isimler **büyük harfle** yazılır ve **sıfat çekim eklerini** korur:
| | der/die/das ile | ein/kein ile |
|---|---|---|
| m | **der** Kranke | **ein** Kranker |
| f | **die** Kranke | **eine** Kranke |
| pl | **die** Kranken | — Kranke / **keine** Kranken |
| Dat. | **dem** Kranken | **einem** Kranken |

Sık sözcükler: *der/die Angehörige* (yakın, akraba), *Erwachsene, Jugendliche, Verwandte, Bekannte, Deutsche, Angestellte, Arbeitslose, Verletzte, Versicherte*.

Soyut anlamlar için nötr: *das Gute* (iyi olan), *etwas Neues* (yeni bir şey), *nichts Besonderes* (özel bir şey değil), *alles Gute* (her şey gönlünce olsun).`,
    bs: `Mnoge njemačke imenice za osobe su **pridjevi ili participi** upotrijebljeni kao imenice: *der Kranke* (bolesnik), *die Angestellte* (službenica), *die Deutschen* (Nijemci), *ein Bekannter* (poznanik).

I bosanski to poznaje: *bolesni, mladi, zaposleni, poznati* — i oni se mijenjaju kao pridjevi (*bolesnome, zaposlenima*). U njemačkom je isto: pišu se **velikim slovom**, ali zadržavaju **pridjevske nastavke**:
| | s der/die/das | s ein/kein |
|---|---|---|
| m | **der** Kranke | **ein** Kranker |
| ž | **die** Kranke | **eine** Kranke |
| mn | **die** Kranken | — Kranke / **keine** Kranken |
| Dat. | **dem** Kranken | **einem** Kranken |

Česte riječi: *der/die Angehörige* (član porodice), *Erwachsene, Jugendliche, Verwandte, Bekannte, Deutsche, Angestellte, Arbeitslose, Verletzte, Versicherte*.

Srednji rod za apstraktno: *das Gute* (dobro), *etwas Neues* (nešto novo), *nichts Besonderes* (ništa posebno), *alles Gute* (sve najbolje).

Pazite: *ein Deutscher* (Nijemac), ali *der Deutsche* — nastavak zavisi od člana!`,
  },
  rules: [
    ['Endings like adjectives // Sıfat gibi ekler // Nastavci kao kod pridjeva',
     'der Angestellte – ein Angestellter – die Angestellten – mit einem Angestellten. // der Angestellte – ein Angestellter – die Angestellten – mit einem Angestellten. // der Angestellte – ein Angestellter – die Angestellten – mit einem Angestellten.',
     [['Mein Nachbar ist Angestellter bei der Krankenkasse.', 'My neighbour is an employee at the health insurance company. // Komşum sağlık sigortası şirketinde çalışan. // Moj komšija je službenik u zdravstvenom osiguranju.'],
      ['Die Angehörigen dürfen bis 20 Uhr bleiben.', 'Relatives may stay until 8 p.m. // Yakınlar saat 20\'ye kadar kalabilir. // Članovi porodice smiju ostati do 20 sati.']]],
    ['etwas/nichts + neuter noun in -es // etwas/nichts + -es ile nötr isim // etwas/nichts + imenica srednjeg roda na -es',
     'etwas Neues, nichts Schlimmes, viel Gutes; but: alles Gute. // etwas Neues, nichts Schlimmes, viel Gutes; ama: alles Gute. // etwas Neues, nichts Schlimmes, viel Gutes; ali: alles Gute.',
     [['Der Arzt sagt, es ist nichts Ernstes.', 'The doctor says it\'s nothing serious. // Doktor ciddi bir şey olmadığını söylüyor. // Doktor kaže da nije ništa ozbiljno.']]],
  ],
  mist: [
    ['Er ist ein Angestellte.', 'Er ist ein Angestellter.', 'After ein (masc. nom.) → -er. // ein\'dan sonra (eril yalın) → -er. // Poslije ein (m. nom.) → -er.'],
    ['Die Verletzte wurden ins Krankenhaus gebracht.', 'Die Verletzten wurden ins Krankenhaus gebracht.', 'Plural after die → -en. // die\'den sonra çoğul → -en. // Množina poslije die → -en.'],
    ['etwas neues', 'etwas Neues', 'Nominalized adjectives are capitalized. // İsimleşmiş sıfatlar büyük harfle yazılır. // Poimeničeni pridjevi pišu se velikim slovom.'],
  ],
  x: [
    Z('fill_blank', 'Im Krankenhaus dürfen nur Angehörig___ die Patienten besuchen. Ein Bekannt___ von mir arbeitet dort.', [['e', ['e', 'en', 'er']], ['er', ['e', 'en', 'er']]]),
    C('case_selection', 'Der Arzt spricht mit ___ Kranken.', ['dem', 'den', 'der'], 0),
    M('word_matching', [['krank', 'der Kranke'], ['erwachsen', 'die Erwachsenen'], ['verletzt', 'ein Verletzter'], ['versichert', 'die Versicherte']]),
    I('translate_sentence', 'Translate: Nothing new. // Çevirin: Yeni bir şey yok. // Prevedite: Ništa novo.', ['Nichts Neues.']),
  ],
  rel: ['de-g-adjective-declension-full', 'de-g-indefinite-pronouns'],
},
{
  id: 'de-g-adjective-declension-full', cat: 'adjectives',
  title: 'Adjective endings: the complete system // Sıfat ekleri: tam sistem // Pridjevski nastavci: cijeli sistem',
  exp: {
    en: `German adjectives before a noun take one of **three sets of endings**, depending on what comes before:

**1. Weak (after der, dieser, jeder, welcher, alle):** only **-e** or **-en**
*der frische Salat, mit dem frischen Salat, die frischen Salate*

**2. Mixed (after ein, kein, mein …):** like weak, but where *ein* has no ending, the adjective shows the gender: *ein frisch**er** Salat* (m Nom.), *ein frisch**es** Brot* (n Nom./Akk.)

**3. Strong (no article, or after numbers/viele/einige):** the adjective takes the **article ending**:
| | m | f | n | pl |
|---|---|---|---|---|
| Nom. | frisch**er** Saft | frisch**e** Milch | frisch**es** Obst | frisch**e** Eier |
| Akk. | frisch**en** Saft | frisch**e** Milch | frisch**es** Obst | frisch**e** Eier |
| Dat. | frisch**em** Saft | frisch**er** Milch | frisch**em** Obst | frisch**en** Eiern |
| Gen. | frisch**en** Saft(e)s | frisch**er** Milch | frisch**en** Obst(e)s | frisch**er** Eier |

**The golden rule:** the gender/case signal (-r, -s, -m, -e) appears **once** — on the article or, if the article has none, on the adjective. All other slots: -e/-en.

English adjectives never change — so this needs regular practice. Start with the most common patterns: *mit + Dativ* (*mit frischem Obst*), plural without article (*gute Ideen*).`,
    tr: `Almancada isimden önce gelen sıfatlar, önündeki sözcüğe göre **üç farklı ek dizisinden** birini alır. Türkçede sıfatlar hiç değişmez (*taze meyve, taze meyveyle*), bu yüzden bu sistem düzenli pratik ister.

**1. Zayıf (der, dieser, jeder, welcher, alle'den sonra):** yalnızca **-e** ya da **-en**
*der frische Salat, mit dem frischen Salat, die frischen Salate*

**2. Karma (ein, kein, mein …'den sonra):** zayıf gibi, ama *ein* ek göstermiyorsa cinsiyeti sıfat gösterir: *ein frisch**er** Salat* (eril yalın), *ein frisch**es** Brot* (nötr)

**3. Güçlü (artikel yoksa ya da sayı/viele/einige'den sonra):** sıfat **artikelin ekini** alır:
| | m | f | n | pl |
|---|---|---|---|---|
| Nom. | frisch**er** Saft | frisch**e** Milch | frisch**es** Obst | frisch**e** Eier |
| Akk. | frisch**en** Saft | frisch**e** Milch | frisch**es** Obst | frisch**e** Eier |
| Dat. | frisch**em** Saft | frisch**er** Milch | frisch**em** Obst | frisch**en** Eiern |
| Gen. | frisch**en** Saft(e)s | frisch**er** Milch | frisch**en** Obst(e)s | frisch**er** Eier |

**Altın kural:** cinsiyet/hâl işareti (-r, -s, -m, -e) **bir kez** görünür — ya artikelde ya da artikel göstermiyorsa sıfatta. Diğer yerler: -e/-en.

Önce en sık kalıplarla başlayın: *mit + Dativ* (*mit frischem Obst*), artikelsiz çoğul (*gute Ideen*).`,
    bs: `Njemački pridjevi ispred imenice dobijaju jedan od **tri niza nastavaka**, zavisno od onoga što stoji ispred. Kao govornik bosanskog već znate da se pridjevi slažu s imenicom u rodu, broju i padežu — u njemačkom postoji još i zavisnost od **člana**.

**1. Slaba deklinacija (poslije der, dieser, jeder, welcher, alle):** samo **-e** ili **-en**
*der frische Salat, mit dem frischen Salat, die frischen Salate*

**2. Mješovita (poslije ein, kein, mein …):** kao slaba, ali gdje *ein* nema nastavka, rod pokazuje pridjev: *ein frisch**er** Salat* (m. nom.), *ein frisch**es** Brot* (s. rod)

**3. Jaka (bez člana, ili poslije brojeva/viele/einige):** pridjev preuzima **nastavak člana**:
| | m | ž | s | mn |
|---|---|---|---|---|
| Nom. | frisch**er** Saft | frisch**e** Milch | frisch**es** Obst | frisch**e** Eier |
| Akk. | frisch**en** Saft | frisch**e** Milch | frisch**es** Obst | frisch**e** Eier |
| Dat. | frisch**em** Saft | frisch**er** Milch | frisch**em** Obst | frisch**en** Eiern |
| Gen. | frisch**en** Saft(e)s | frisch**er** Milch | frisch**en** Obst(e)s | frisch**er** Eier |

**Zlatno pravilo:** signal roda/padeža (-r, -s, -m, -e) pojavljuje se **jednom** — na članu, ili na pridjevu ako ga član ne pokazuje. Sva ostala mjesta: -e/-en.

Uporedite: *s **toplim** mlijekom* — *mit warm**er** Milch*: i bosanski pridjev nosi padež kad nema člana!`,
  },
  rules: [
    ['Weak: after der-words // Zayıf: der-sözcüklerinden sonra // Slaba: poslije der-riječi',
     'Nominative singular and feminine/neuter accusative: -e; everything else: -en. // Tekil yalın ve dişil/nötr belirtme: -e; geri kalan her şey: -en. // Nominativ jednine i akuzativ ženskog/srednjeg roda: -e; sve ostalo: -en.',
     [['Ich nehme den grünen Tee mit dem braunen Zucker.', 'I\'ll take the green tea with the brown sugar. // Esmer şekerli yeşil çayı alıyorum. // Uzimam zeleni čaj sa smeđim šećerom.']]],
    ['Strong: no article // Güçlü: artikelsiz // Jaka: bez člana',
     'The adjective takes the ending of der/die/das (except genitive m/n: -en). // Sıfat der/die/das\'ın ekini alır (eril/nötr Genitiv hariç: -en). // Pridjev dobija nastavak od der/die/das (osim genitiva m/s: -en).',
     [['Zum Frühstück esse ich griechischen Joghurt mit frischem Obst.', 'For breakfast I eat Greek yoghurt with fresh fruit. // Kahvaltıda taze meyveli Yunan yoğurdu yiyorum. // Za doručak jedem grčki jogurt sa svježim voćem.'],
      ['Viele junge Leute trinken zu wenig Wasser.', 'Many young people drink too little water. // Birçok genç çok az su içiyor. // Mnogi mladi ljudi piju premalo vode.']]],
    ['Mixed: after ein-words // Karma: ein-sözcüklerinden sonra // Mješovita: poslije ein-riječi',
     'ein großer Apfel, ein großes Glas, mit einem großen Glas. // ein großer Apfel, ein großes Glas, mit einem großen Glas. // ein großer Apfel, ein großes Glas, mit einem großen Glas.',
     [['Sie hat einen gesunden Lebensstil und ein aktives Leben.', 'She has a healthy lifestyle and an active life. // Sağlıklı bir yaşam tarzı ve aktif bir hayatı var. // Ima zdrav način života i aktivan život.']]],
  ],
  mist: [
    ['mit frischen Obst', 'mit frischem Obst', 'No article + dative neuter → -em. // Artikelsiz + Dativ nötr → -em. // Bez člana + dativ srednjeg roda → -em.'],
    ['ein gesunde Frühstück', 'ein gesundes Frühstück', 'ein shows no gender → the adjective must: -es. // ein cinsiyet göstermiyor → sıfat göstermeli: -es. // ein ne pokazuje rod → pridjev mora: -es.'],
    ['die gesunde Lebensmittel', 'die gesunden Lebensmittel', 'Plural after die → -en. // die\'den sonra çoğul → -en. // Množina poslije die → -en.'],
    ['kalter Wasser', 'kaltes Wasser', 'das Wasser → strong ending -es. // das Wasser → güçlü ek -es. // das Wasser → jaki nastavak -es.'],
  ],
  x: [
    Z('multiple_blanks', 'Für ein gesund___ Frühstück brauchen Sie frisch___ Obst, natürlich___ Joghurt und ein Glas kalt___ Wasser.', [['es', ['e', 'es', 'en']], ['es', ['e', 'es', 'em']], ['en', ['en', 'er', 'em']], ['es', ['es', 'em', 'en']]],
      'For a healthy breakfast you need fresh fruit, natural yoghurt and a glass of cold water. // Sağlıklı bir kahvaltı için taze meyve, doğal yoğurt ve bir bardak soğuk su gerekir. // Za zdrav doručak trebate svježe voće, prirodni jogurt i čašu hladne vode.'),
    C('correct_sentence_selection', 'Which is correct? // Hangisi doğru? // Šta je tačno?', ['Ich trinke gern heißen Tee mit frischer Minze.', 'Ich trinke gern heiße Tee mit frische Minze.', 'Ich trinke gern heißer Tee mit frischen Minze.'], 0),
    K('word_categorization', [['-er', ['ein voll… Teller', 'mit frisch… Milch']], ['-es', ['frisch… Brot', 'ein klein… Glas']], ['-en', ['den gesund… Salat', 'mit den neu… Rezepten']]]),
    I('complete_sentence', 'Ergänzen Sie: Bei warm___ Wetter trinke ich viel kalt___ Wasser.', ['Bei warmem Wetter trinke ich viel kaltes Wasser.']),
  ],
  rel: ['de-g-adjective-declension-basic', 'de-g-adjective-endings-dative', 'de-g-comparative-attributive'],
},
];
