const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-complex-sentence-chaining', level: 'C1', cat: 'syntax',
  t: 'Chaining complex sentences – and breaking them up // Komplexe Sätze verketten – und aufteilen // Povezivanje složenih rečenica – i njihovo razbijanje', tr: 'Zincirleme cümleler',
  e: {
    en: `## One finite verb, many converbs
Turkish can pack a whole sequence of actions into **one sentence with one finite verb at the end**. Everything before it is a converb (zarf-fiil) or a nominalised clause.

*Sabah erkenden kalkıp kahvaltımızı **yaptıktan sonra**, haritaya **bakarak** rotamızı belirledik ve hava **ısınmadan** yola çıktık.*

| converb | meaning | note |
|---|---|---|
| **-(y)Ip** | and (then) | takes tense, person and mood from the final verb; negative **-mAyIp** |
| **-(y)ArAk** | by …ing / while …ing | manner or means |
| **-DIktAn sonra** | after | clear sequence |
| **-(y)IncA** | when / as soon as | trigger |
| **-ken** | while | simultaneous; subject may differ |
| **-DIkçA** | the more / whenever | |
| **-mAdAn (önce)** | without / before | |
| **-(y)AlI** | since | *Geleli üç yıl oldu.* |

### -Ip vs. -ArAk
*Eve gidip yemek yedi.* = he went home and (then) ate (two steps).
*Gülerek cevap verdi.* = he answered laughing (manner).

### Subject consistency
With **-Ip, -ArAk, -mAdAn** the subject is normally the same as in the main clause. If it changes, use **-ken, -DIktAn sonra, -(y)IncA** or a finite verb + *ve*.
✗ *Ben eve gelip annem yemek yaptı.* ✓ *Ben eve gelince annem yemek yaptı.*

## Journalistic chaining
Newspapers like long nominal chains: *Faizlerin **artmasıyla birlikte** konut kredilerine olan talebin **düşmesi**, inşaat sektöründe **yaşanan** durgunluğu **derinleştirdi**.* Grammatically perfect – but hard to read aloud.

## Breaking up for clarity
1. Keep **one main idea per sentence**; more than three converbs is usually too many.
2. Split at a converb and add a connector: *… belirledik. **Ardından** hava ısınmadan yola çıktık.*
3. Turn a long nominal subject into its own sentence: *Faizler arttı. **Bu nedenle** …*
4. Put the subject near the verb when the sentence is long.
5. Use a semicolon (noktalı virgül) for two closely related independent clauses.`,
    de: `## Ein finites Verb, viele Konverben
Turkisch kann eine ganze Handlungsfolge in **einen Satz mit einem finiten Verb am Ende** packen: *Sabah erkenden kalkıp kahvaltımızı yaptıktan sonra, haritaya bakarak rotamızı belirledik ve hava ısınmadan yola çıktık.*
- **-(y)Ip** „und (dann)“, übernimmt Zeit/Person vom Hauptverb; Negation **-mAyIp**
- **-(y)ArAk** Art und Weise / Mittel
- **-DIktAn sonra** nachdem; **-(y)IncA** als/sobald; **-ken** während; **-DIkçA** je mehr; **-mAdAn** ohne/bevor; **-(y)AlI** seit
- **-Ip vs. -ArAk:** *Eve gidip yemek yedi* (zwei Schritte) – *Gülerek cevap verdi* (Art).
- **Subjekt:** bei -Ip/-ArAk/-mAdAn gleiches Subjekt; sonst -ken, -DIktAn sonra, -(y)IncA.

## Zeitungsstil
Lange Nominalketten: *Faizlerin artmasıyla birlikte … talebin düşmesi, … durgunluğu derinleştirdi.*

## Aufteilen
Eine Hauptidee pro Satz; höchstens drei Konverben; am Konverb teilen und *Ardından / Bu nedenle* einfügen; Subjekt nahe ans Verb; Semikolon nutzen.`,
    bs: `## Jedan finitni glagol, mnogo glagolskih priloga
Turski može čitav niz radnji spakovati u **jednu rečenicu s jednim finitnim glagolom na kraju**: *Sabah erkenden kalkıp kahvaltımızı yaptıktan sonra, haritaya bakarak rotamızı belirledik ve hava ısınmadan yola çıktık.*
- **-(y)Ip** „i (onda)“, preuzima vrijeme/lice od glavnog glagola; negacija **-mAyIp**
- **-(y)ArAk** način / sredstvo
- **-DIktAn sonra** nakon; **-(y)IncA** kad/čim; **-ken** dok; **-DIkçA** što više; **-mAdAn** bez/prije; **-(y)AlI** otkako
- **-Ip vs. -ArAk:** *Eve gidip yemek yedi* (dva koraka) – *Gülerek cevap verdi* (način).
- **Subjekt:** kod -Ip/-ArAk/-mAdAn isti subjekt; inače -ken, -DIktAn sonra, -(y)IncA.

## Novinski stil
Dugi nominalni lanci: *Faizlerin artmasıyla birlikte … talebin düşmesi, … durgunluğu derinleştirdi.*

## Razbijanje
Jedna glavna ideja po rečenici; najviše tri glagolska priloga; prelomiti kod priloga i dodati *Ardından / Bu nedenle*; subjekt blizu glagola; koristiti tačku-zarez.`,
  },
  rules: [
    ['Sequence with -(y)Ip // Abfolge mit -(y)Ip // Slijed s -(y)Ip', 'V-(y)Ip … V-finite', [
      ['Belgeleri imzalayıp postaya verdim.', 'I signed the documents and posted them. // Ich unterschrieb und schickte sie ab. // Potpisao sam dokumente i predao ih na poštu.'],
    ]],
    ['Manner with -(y)ArAk // Art mit -(y)ArAk // Način s -(y)ArAk', 'V-(y)ArAk V-finite', [
      ['Sorunu adım adım açıklayarak herkesi ikna etti.', 'She convinced everyone by explaining the problem step by step. // Sie überzeugte alle, indem sie … erklärte. // Uvjerila je sve objašnjavajući problem korak po korak.'],
    ]],
    ['Breaking up // Aufteilen // Razbijanje', 'S1. Ardından / Bu nedenle S2.', [
      ['Faizler arttı. Bu nedenle konut kredilerine olan talep düştü.', 'Interest rates rose. As a result, demand for mortgages fell. // Die Zinsen stiegen. Deshalb … // Kamate su porasle. Zbog toga je pala potražnja za stambenim kreditima.'],
    ]],
  ],
  mist: [
    ['Ben eve gelip annem yemek yaptı.', 'Ben eve gelince annem yemek yaptı.', '-Ip needs the same subject; use -(y)IncA or -ken when it changes. // Gleiches Subjekt nötig. // Potreban isti subjekt.'],
    ['Eve gitmeyip ve ders çalıştı.', 'Eve gitmeyip ders çalıştı. / Eve gitmedi ve ders çalıştı.', 'Do not combine -Ip with ve. // -Ip nicht mit ve. // Ne kombinirati -Ip s ve.'],
  ],
  x: [
    Z('fill_blank', 'Kapıyı ___ içeri girdi. · Müziği ___ çalışıyor.', ['açıp :: açıp,açarak,açınca', 'dinleyerek :: dinleyerek,dinleyip,dinleyince']),
    C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist korrekt? // Koja rečenica je ispravna?', ['Ben uyurken kardeşim televizyon izledi.', 'Ben uyuyup kardeşim televizyon izledi.', 'Ben uyuyarak kardeşim televizyon izledi.'], 0),
    I('sentence_transformation', 'Join with -(y)Ip: Markete gittim. Ekmek aldım. → … // Verbinde. // Spoji.', 'Markete gidip ekmek aldım.|Markete gidip ekmek aldım'),
    K('word_categorization', [['sequence // Abfolge // slijed', ['-(y)Ip', '-DIktAn sonra']], ['manner // Art // način', ['-(y)ArAk']], ['time / simultaneity // Gleichzeitigkeit // istovremenost', ['-ken', '-(y)IncA']]]),
    M('word_matching', [['-DIkçA', 'the more … // je mehr // što više'], ['-mAdAn', 'without // ohne // bez'], ['-(y)AlI', 'since // seit // otkako'], ['-ken', 'while // während // dok']]),
  ],
  rel: 'converb-ip converb-erek converb-ken converb-meden converb-dikce converb-ince before-after-clauses discourse-connectors academic-nominalization',
};
