const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-concessive-clauses', level: 'B2', cat: 'clauses',
  t: 'Concessive clauses: -sA dA, her ne kadar, -DIğI hâlde, -mAklA birlikte, -sA bile, gerçi // Konzessivsätze // Dopusne rečenice', tr: 'karşıtlık ve kabul bildiren yapılar',
  e: {
    en: `## Saying "although", "even if" and "admittedly"

B1 introduced **-mAsInA rağmen**. At B2 you need a whole family of concessive structures and the feel for their register.

| structure | meaning | register | example |
|---|---|---|---|
| **-sA dA** | although / even though | everyday | Yorgun **olsam da** geleceğim. |
| **her ne kadar … -sA dA** | although (stronger) | neutral–formal | **Her ne kadar** pahalı **olsa da** alacağım. |
| **-DIğI hâlde** | even though (a fact; surprise) | neutral | Söz **verdiği hâlde** gelmedi. |
| **-mAsInA rağmen** | despite the fact that | neutral | Yağmur **yağmasına rağmen** çıktık. |
| **-mAklA birlikte / beraber** | although, while | formal, written | Önemli **olmakla birlikte** yeterli değildir. |
| **-sA bile** | even if | everyday | Para **verseler bile** gitmem. |
| **gerçi … (ama)** | admittedly … (but) | everyday | **Gerçi** ucuz, **ama** kalitesiz. |
| **oysa / hâlbuki** | whereas, but in fact | neutral | Herkes biliyor sandım, **oysa** kimse bilmiyordu. |
| **ne var ki** | however | literary/formal | Plan iyiydi, **ne var ki** uygulanmadı. |

### "No matter …": question word + -sA + same verb + -sIn
*ne olursa olsun* (whatever happens), *kim gelirse gelsin* (whoever comes), *ne kadar çalışırsa çalışsın* (however hard he works), *nereye gidersen git* (wherever you go).

### Typical argument pattern
Claim → **concession** (*Kabul etmek gerekir ki … / Gerçi …*) → **counter-argument** (*ama, buna rağmen, yine de*) → conclusion.

### Note on -sA dA
The particle **da/de** is written separately and follows vowel harmony: *olsa da, gelse de*. The person goes on -sA: *olsam da, olsan da, olsak da*.`,
    de: `## „obwohl“, „selbst wenn“, „zwar“

- **-sA dA** (alltäglich): *Yorgun olsam da geleceğim.*
- **her ne kadar … -sA dA** (stärker, förmlicher): *Her ne kadar pahalı olsa da alacağım.*
- **-DIğI hâlde** (Tatsache, oft mit Erstaunen): *Söz verdiği hâlde gelmedi.*
- **-mAsInA rağmen**: *Yağmur yağmasına rağmen çıktık.*
- **-mAklA birlikte** (förmlich, schriftlich): *Önemli olmakla birlikte yeterli değildir.*
- **-sA bile** (selbst wenn): *Para verseler bile gitmem.*
- **gerçi … ama** (zwar … aber), **oysa / hâlbuki** (dabei, wohingegen), **ne var ki** (jedoch, literarisch).
- „Egal …“: *ne olursa olsun, kim gelirse gelsin, ne kadar çalışırsa çalışsın.*
- Argumentationsmuster: Behauptung → Einräumung (*Gerçi …*) → Gegenargument (*ama, yine de*) → Schluss.
- *da/de* wird getrennt geschrieben: *olsa da, gelse de*; Person an -sA: *olsam da*.`,
    bs: `## „iako“, „čak i ako“, „doduše“

- **-sA dA** (svakodnevno): *Yorgun olsam da geleceğim.*
- **her ne kadar … -sA dA** (jače, formalnije): *Her ne kadar pahalı olsa da alacağım.*
- **-DIğI hâlde** (činjenica, često s čuđenjem): *Söz verdiği hâlde gelmedi.*
- **-mAsInA rağmen**: *Yağmur yağmasına rağmen çıktık.*
- **-mAklA birlikte** (formalno, pisano): *Önemli olmakla birlikte yeterli değildir.*
- **-sA bile** (čak i ako): *Para verseler bile gitmem.*
- **gerçi … ama** (doduše … ali), **oysa / hâlbuki** (a zapravo, dok), **ne var ki** (međutim, književno).
- „Bez obzira …“: *ne olursa olsun, kim gelirse gelsin, ne kadar çalışırsa çalışsın.*
- Obrazac argumenta: tvrdnja → dopuštanje (*Gerçi …*) → protuargument (*ama, yine de*) → zaključak.
- *da/de* se piše odvojeno: *olsa da, gelse de*; lice na -sA: *olsam da*.`,
  },
  rules: [
    ['-sA dA and her ne kadar … -sA dA // obwohl // iako', 'olsam da · her ne kadar istesem de', [
      ['Her ne kadar haklı olsan da bu şekilde konuşmamalıydın.', 'Although you may be right, you shouldn\'t have spoken like that. // Auch wenn du recht hast, hättest du nicht so reden sollen. // Iako si možda u pravu, nisi trebao tako govoriti.'],
    ]],
    ['-DIğI hâlde: a surprising fact // überraschende Tatsache // iznenađujuća činjenica', 'bildiği hâlde söylemedi', [
      ['Cevabı bildiği hâlde söylemedi.', 'Even though he knew the answer, he didn\'t say it. // Obwohl er die Antwort wusste, sagte er nichts. // Iako je znao odgovor, nije ga rekao.'],
    ]],
    ['Formal: -mAklA birlikte, ne var ki // förmlich // formalno', 'artmakla birlikte · ne var ki', [
      ['Satışlar artmakla birlikte kâr düşmüştür.', 'Although sales have risen, profit has fallen. // Obgleich der Umsatz stieg, sank der Gewinn. // Iako je prodaja porasla, profit je pao.'],
    ]],
    ['No matter …: -sA … -sIn // egal … // bez obzira …', 'ne olursa olsun · kim arasa arasın', [
      ['Kim ararsa arasın, toplantıdayım de.', 'Whoever calls, say I\'m in a meeting. // Egal, wer anruft, sag, ich bin im Meeting. // Ko god nazove, reci da sam na sastanku.'],
    ]],
  ],
  mist: [
    ['Yorgun olsamda geldim.', 'Yorgun olsam da geldim.', 'da/de is a separate word here. // da/de getrennt. // da/de se piše odvojeno.'],
    ['Her ne kadar yorgunum, geldim.', 'Her ne kadar yorgun olsam da geldim.', 'her ne kadar needs -sA dA. // her ne kadar braucht -sA dA. // her ne kadar traži -sA dA.'],
    ['Yağmur yağdığına rağmen çıktık.', 'Yağmur yağmasına rağmen çıktık. / Yağmur yağdığı hâlde çıktık.', 'rağmen goes with -mAsInA; hâlde with -DIğI. // rağmen + -mAsInA, hâlde + -DIğI. // rağmen + -mAsInA, hâlde + -DIğI.'],
  ],
  x: [
    C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist korrekt? // Koja je rečenica tačna?', ['Söz verdiği hâlde gelmedi.', 'Söz vermesi hâlde gelmedi.', 'Söz verse hâlde gelmedi.'], 0),
    Z('affix_exercise', 'Pahalı ol___ da alacağım. · Ne kadar çalışırsa çalış___, yetişemiyor. · Önemli ol___ birlikte yeterli değil.', ['sa :: sa,ması,duğu', 'sın :: sın,sa,ıp', 'makla :: makla,ması,duğu']),
    I('sentence_transformation', 'Rewrite with her ne kadar … -sA dA: Bu iş zor ama bitireceğim. → // Umformen. // Preoblikuj.', 'Her ne kadar bu iş zor olsa da bitireceğim.|Bu iş her ne kadar zor olsa da bitireceğim.'),
    M('word_matching', [['-sA bile', 'even if // selbst wenn // čak i ako'], ['gerçi', 'admittedly // zwar // doduše'], ['oysa', 'whereas // dabei // a zapravo'], ['-mAklA birlikte', 'although (formal) // obgleich // iako (formalno)']]),
  ],
  rel: 'concessive-ragmen conditional-se discourse-connectors discourse-markers-advanced',
};
