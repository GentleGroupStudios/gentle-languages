// B1 grammar topics for chapters 15–19
const { C, Z, I, O, M, K } = require('../x');
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';

module.exports = [
  {
    id: 'bs-g-verbal-adjectives-intro', level: 'B1', cat: 'adjectives',
    t: 'Adjectives from verbs: uzbudljiv, iznenađujući, rasprodan // Adjektive aus Verben: uzbudljiv, iznenađujući, rasprodan // Fiilden sıfatlar: uzbudljiv, iznenađujući, rasprodan',
    e: [
      'Many useful adjectives are formed from verbs. At B1 you should recognise three groups:\n\n| type | verb → adjective | meaning |\n|---|---|---|\n| **-ljiv / -iv** | uzbuditi → **uzbudljiv**, razumjeti → **razumljiv**, predvidjeti → **predvidljiv**, čitati → **čitljiv** | that can be …, that causes … |\n| **-ći** (from the present tense) | iznenađivati → **iznenađujući**, slijediti → **sljedeći**, letjeti → **leteći** | that is doing … |\n| **passive participle** | rasprodati → **rasprodan**, zatvoriti → **zatvoren**, poznati → **poznat** | that has been done |\n\nAll of them behave like normal adjectives: *uzbudljiv film, uzbudljiva predstava, uzbudljivo veče*.\n\nThe -ći adjectives come from the 3rd person plural of the present: *iznenađuju → iznenađujući*, *lete → leteći*.',
      'Viele Adjektive werden aus Verben gebildet:\n\n- **-ljiv / -iv**: uzbuditi → *uzbudljiv* (aufregend), razumjeti → *razumljiv* (verständlich), predvidjeti → *predvidljiv* (vorhersehbar)\n- **-ći** (vom Präsens): iznenađivati → *iznenađujući* (überraschend), *sljedeći*, *leteći*\n- **Partizip Passiv**: *rasprodan* (ausverkauft), *zatvoren*, *poznat*\n\nSie werden wie normale Adjektive dekliniert. Die -ći-Formen kommen von der 3. Person Plural Präsens: *iznenađuju → iznenađujući*.',
      'Birçok sıfat fiillerden türetilir:\n\n- **-ljiv / -iv**: uzbuditi → *uzbudljiv* (heyecan verici), razumjeti → *razumljiv* (anlaşılır), predvidjeti → *predvidljiv* (tahmin edilebilir)\n- **-ći** (şimdiki zamandan): iznenađivati → *iznenađujući* (şaşırtıcı), *sljedeći*, *leteći*\n- **edilgen ortaç**: *rasprodan* (tükenmiş), *zatvoren*, *poznat*\n\nNormal sıfatlar gibi çekimlenirler. -ći biçimleri şimdiki zamanın 3. çoğul kişisinden gelir: *iznenađuju → iznenađujući*.',
    ],
    rules: [
      ['-ljiv / -iv', 'Possibility or effect. // Möglichkeit oder Wirkung. // Olasılık ya da etki.', [['Uputstvo je kratko i razumljivo.', 'The instructions are short and understandable. // Die Anleitung ist kurz und verständlich. // Talimat kısa ve anlaşılır.']]],
      ['-ći', 'An ongoing quality. // Eine andauernde Eigenschaft. // Süren bir nitelik.', [['To je bila iznenađujuća vijest.', 'That was surprising news. // Das war eine überraschende Nachricht. // Bu şaşırtıcı bir haberdi.']]],
      ['Passive participle // Partizip Passiv // Edilgen ortaç', 'Result of an action. // Ergebnis einer Handlung. // Bir eylemin sonucu.', [['Prodavnica je zatvorena zbog renoviranja.', 'The shop is closed for renovation. // Das Geschäft ist wegen Renovierung geschlossen. // Dükkân tadilat nedeniyle kapalı.']]],
    ],
    mist: [
      ['uzbudiv film', 'uzbudljiv film', 'The suffix is -ljiv here. // Hier -ljiv. // Burada ek -ljiv.'],
      ['iznenađujuća kraj', 'iznenađujući kraj', 'kraj is masculine. // kraj ist maskulin. // kraj eril.'],
    ],
    x: [
      C('case_selection', 'Ovo je bila jako ___ utakmica. // … // …', ['uzbudljiva', 'uzbudljiv', 'uzbudljivo'], 0, { i: FORM }),
      Z('affix_exercise', 'Njegov rukopis nije čit___.', ['ljiv :: ljiv,an,ajući'], 'His handwriting isn’t legible. // Seine Handschrift ist nicht lesbar. // El yazısı okunaklı değil.'),
      C('correct_sentence_selection', WHICH, ['Sljedeći voz polazi u devet.', 'Slijedeći voz polazi u devet.', 'Sljedeća voz polazi u devet.'], 0),
    ],
    rel: ['bs-g-passive-participle', 'bs-g-verbal-adverb-present'],
  },
  {
    id: 'bs-g-collective-numbers', level: 'B1', cat: 'numbers',
    t: 'Collective numbers: dvoje, troje, dvojica, trojica // Sammelzahlen: dvoje, troje, dvojica, trojica // Topluluk sayıları: dvoje, troje, dvojica, trojica',
    e: [
      'Bosnian has special number words for **groups of people**:\n\n| | for | example |\n|---|---|---|\n| **dvoje, troje, četvero (četvoro), petero (petoro) …** | mixed groups (men + women), children (*djeca*), young animals | *Imamo **dvoje** djece.* / *Došlo je **troje** studenata* (men and women). |\n| **dvojica, trojica, četvorica, petorica …** | groups of men only | *Došla su **dvojica** radnika.* |\n\nBoth are followed by the **genitive plural**: *dvoje djece, troje prijatelja, dvojica braće*.\n\n**Agreement:** with *dvoje, troje* … the verb is usually neuter singular: *Dvoje djece **se igra** vani.* (The plural *igraju* is also heard.) With *dvojica, trojica* the l-participle standardly takes the form *-a*: *Dvojica su **došla*** (colloquially also *došli*).\n\nFor women only, use the ordinary numbers: *dvije žene, tri studentice*.\n\nVery common: *Imam **dvoje** djece.* – *Nas **troje** idemo zajedno.* – *Vas **dvoje** ste divni.*',
      'Für **Personengruppen** gibt es besondere Zahlwörter:\n\n- **dvoje, troje, četvero/četvoro …** – gemischte Gruppen, Kinder (*djeca*): *Imamo **dvoje** djece.*\n- **dvojica, trojica, četvorica …** – nur Männer: *Došla su **dvojica** radnika.*\n\nDanach Genitiv Plural: *dvoje djece, troje prijatelja*. Verb bei *dvoje* meist Neutrum Singular: *Dvoje djece se igra.* Bei *dvojica*: *Dvojica su došla* (ugs. auch *došli*). Nur Frauen: normale Zahlen (*dvije žene*). Häufig: *nas troje* (wir drei), *vas dvoje* (ihr zwei).',
      '**İnsan grupları** için özel sayı sözcükleri vardır:\n\n- **dvoje, troje, četvero/četvoro …** – karma gruplar, çocuklar (*djeca*): *Imamo **dvoje** djece.* (İki çocuğumuz var.)\n- **dvojica, trojica, četvorica …** – yalnızca erkekler: *Došla su **dvojica** radnika.*\n\nArdından çoğul tamlayan gelir: *dvoje djece, troje prijatelja*. *dvoje* ile fiil genellikle nötr tekil: *Dvoje djece se igra.* *dvojica* ile: *Dvojica su došla* (konuşmada *došli* de). Yalnızca kadınlar için normal sayılar: *dvije žene*. Sık: *nas troje* (biz üçümüz), *vas dvoje* (siz ikiniz).',
    ],
    rules: [
      ['dvoje, troje … + gen. pl.', 'Mixed groups, children. // Gemischte Gruppen, Kinder. // Karma gruplar, çocuklar.', [['Moja sestra ima troje djece.', 'My sister has three children. // Meine Schwester hat drei Kinder. // Kız kardeşimin üç çocuğu var.']]],
      ['dvojica, trojica … + gen. pl.', 'Men only. // Nur Männer. // Yalnızca erkekler.', [['Trojica braće rade u istoj firmi.', 'Three brothers work in the same company. // Drei Brüder arbeiten in derselben Firma. // Üç erkek kardeş aynı şirkette çalışıyor.']]],
      ['nas/vas/njih + dvoje', 'we/you/they two (mixed) // wir/ihr/sie zwei // biz/siz/onlar ikimiz', [['Nas dvoje se znamo od škole.', 'The two of us have known each other since school. // Wir zwei kennen uns seit der Schule. // İkimiz okuldan beri tanışıyoruz.']]],
    ],
    mist: [
      ['Imam dva djeca.', 'Imam dvoje djece.', 'djeca takes collective numbers. // djeca mit Sammelzahl. // djeca topluluk sayısıyla.'],
      ['dvojica žene', 'dvije žene', 'dvojica is for men only. // dvojica nur für Männer. // dvojica yalnızca erkekler için.'],
    ],
    x: [
      C('case_selection', 'Djed i baka imaju ___ unučadi. // … // …', ['petero', 'pet', 'petorica'], 0, { i: FORM }),
      C('case_selection', 'Na vratima su ___ policajaca. // … // …', ['dvojica', 'dvoje', 'dvije'], 0, { i: FORM, x: 'Two male police officers. // Zwei Polizisten. // İki erkek polis.' }),
      I('translate_sentence', 'Translate: “We have two children.” // Übersetze: „Wir haben zwei Kinder.“ // Çevirin: “İki çocuğumuz var.”', 'Imamo dvoje djece.|Mi imamo dvoje djece.'),
    ],
    rel: ['bs-g-numbers-large', 'bs-g-genitive-plural'],
  },
  {
    id: 'bs-g-habitual-past', level: 'B1', cat: 'verbs',
    t: 'We used to …: habitual past (nekad smo, znao je, bismo) // Früher pflegten wir …: Gewohnheiten in der Vergangenheit // Eskiden …ırdık: geçmiş alışkanlıklar',
    e: [
      'To talk about **habits in the past** (*we used to …, he would …*), Bosnian has three common options:\n\n1. **imperfective perfekat + time word**: *Nekad **smo se igrali** vani do mraka. Ljeti **smo išli** kod djeda.*\n2. **znati + infinitive** (= used to, would often): *Djed **je znao** pričati satima.* – *Baka **je znala** reći …*\n3. **conditional (bih, bi …) in narration**: *Svake nedjelje **bismo išli** kod bake, a ona **bi** nam **spremila** pitu.* This is typical of storytelling and memories.\n\nUseful time words: *nekad, nekada, ranije, prije, u to vrijeme, kao djeca, svakog ljeta, obično*.\n\nUse **imperfective** verbs for repeated actions: *išli smo* (not *otišli smo*), *pričao je* (not *ispričao je*) – except in the conditional, where a perfective verb can describe a repeated complete event: *Došao bi s posla i odmah bi zaspao.*',
      'Für **Gewohnheiten in der Vergangenheit** gibt es drei Möglichkeiten:\n\n1. **imperfektives Perfekt + Zeitangabe**: *Nekad smo se igrali vani do mraka.*\n2. **znati + Infinitiv** (pflegte zu): *Djed je znao pričati satima.*\n3. **Konditional in Erzählungen**: *Svake nedjelje bismo išli kod bake, a ona bi nam spremila pitu.*\n\nZeitwörter: *nekad, ranije, u to vrijeme, kao djeca, svakog ljeta*. Für Wiederholung meist imperfektive Verben; im erzählenden Konditional auch perfektive (*Došao bi s posla i odmah bi zaspao*).',
      '**Geçmişteki alışkanlıklar** için üç yol vardır:\n\n1. **bitmemiş görünüşlü perfekat + zaman sözcüğü**: *Nekad smo se igrali vani do mraka.* (Eskiden hava kararana kadar dışarıda oynardık.)\n2. **znati + mastar** (-ardı, -mayı âdet edinmişti): *Djed je znao pričati satima.*\n3. **anlatımda şart kipi**: *Svake nedjelje bismo išli kod bake, a ona bi nam spremila pitu.*\n\nZaman sözcükleri: *nekad, ranije, u to vrijeme, kao djeca, svakog ljeta*. Tekrar için genellikle bitmemiş görünüşlü fiiller; anlatı şart kipinde bitmiş görünüşlü de olur (*Došao bi s posla i odmah bi zaspao*).',
    ],
    rules: [
      ['nekad + perfekat (imperf.)', 'Simple habitual past. // Einfache Gewohnheit. // Basit alışkanlık.', [['Kao djeca smo svako ljeto provodili na selu.', 'As children we spent every summer in the village. // Als Kinder verbrachten wir jeden Sommer auf dem Dorf. // Çocukken her yazı köyde geçirirdik.']]],
      ['znao je + infinitive', 'Characteristic habit. // Typische Gewohnheit. // Karakteristik alışkanlık.', [['Baka je znala pjevati dok kuha.', 'Grandma used to sing while cooking. // Oma sang oft beim Kochen. // Büyükannem yemek yaparken şarkı söylerdi.']]],
      ['bi + l-participle (narration)', 'Memories, storytelling. // Erinnerungen, Erzählen. // Anılar, anlatım.', [['Uveče bi se cijela porodica okupila oko peći.', 'In the evenings the whole family would gather around the stove. // Abends versammelte sich die ganze Familie um den Ofen. // Akşamları bütün aile sobanın etrafında toplanırdı.']]],
    ],
    mist: [
      ['Nekad smo otišli na more svako ljeto.', 'Nekad smo išli na more svako ljeto.', 'Repeated action: imperfective. // Wiederholung: imperfektiv. // Tekrar: bitmemiş görünüş.'],
      ['Djed je znao da priča satima.', 'Djed je znao pričati satima. / … je znao da priča …', 'Both occur; the infinitive is more typical in this meaning. // Beides kommt vor; Infinitiv typischer. // İkisi de olur; mastar daha tipik.'],
    ],
    x: [
      C('tense_selection', 'Kad sam bio mali, svaki dan ___ fudbal ispred zgrade. // … // …', ['sam igrao', 'sam odigrao', 'ću igrati'], 0, { i: FORM }),
      Z('fill_blank', 'Svake subote bismo ___ (ići) na pijacu s mamom.', ['išli'], 'Every Saturday we would go to the market with Mum. // Jeden Samstag gingen wir mit Mama auf den Markt. // Her cumartesi annemle pazara giderdik.', { i: FORM }),
      I('sentence_transformation', 'Use znati: “Djed je često pričao o ratu.” → // Mit znati: // znati ile:', 'Djed je znao pričati o ratu.|Djed je znao da priča o ratu.'),
    ],
    rel: ['bs-g-perfekat-review', 'bs-g-aspect-advanced', 'bs-g-conditional-present'],
  },
  {
    id: 'bs-g-instrumental-advanced', level: 'B1', cat: 'cases',
    t: 'Instrumental: means, manner, time and verbs // Instrumental: Mittel, Art, Zeit und Verben // Araç hâli: araç, tarz, zaman ve fiiller',
    e: [
      'The **instrumental** (*s kim? s čim? čime?*) is used for more than “with somebody”:\n\n| use | example |\n|---|---|\n| **means / tool** (no preposition!) | Plaćam **karticom**. Pišem **olovkom**. Idem **autobusom**. |\n| **company** (s/sa + instr.) | Idem **s prijateljima**. |\n| **time** (regular) | **Nedjeljom** ne radim. **Ljeti** idemo na more. |\n| **way, route** | Išli smo **glavnom cestom**. |\n| **prepositions of place** | **pod** stolom, **nad** gradom, **pred** kućom, **za** stolom, **među** ljudima |\n| **verbs** | baviti se **sportom**, služiti se **računarom**, upravljati **firmom**, ponositi se **djecom**, biti zadovoljan **poslom** |\n\nImportant contrast: *pišem **olovkom*** (tool – no *s*) vs. *pišem **s prijateljem*** (company – with *s*).\n\nEndings: m./n. **-om/-em** (*autobusom, perom, mužem*), f. **-om** (*karticom*), plural **-ima/-ama** (*s prijateljima, rukama*).',
      'Der **Instrumental** (*čime? s kim?*) hat mehrere Funktionen:\n\n- **Mittel** (ohne Präposition!): *Plaćam karticom. Idem autobusom.*\n- **Begleitung** (s + Instr.): *Idem s prijateljima.*\n- **Zeit** (regelmäßig): *Nedjeljom ne radim.*\n- **Weg**: *Išli smo glavnom cestom.*\n- **Präpositionen**: *pod, nad, pred, za, među*\n- **Verben**: *baviti se sportom, služiti se računarom, upravljati firmom, ponositi se djecom*\n\nKontrast: *pišem olovkom* (Werkzeug) – *pišem s prijateljem* (Begleitung).',
      '**Araç hâli** (*čime? s kim?*) birçok işlevde kullanılır:\n\n- **araç** (edatsız!): *Plaćam karticom.* (Kartla ödüyorum.) *Idem autobusom.*\n- **birliktelik** (s + araç hâli): *Idem s prijateljima.*\n- **zaman** (düzenli): *Nedjeljom ne radim.* (Pazarları çalışmam.)\n- **yol**: *Išli smo glavnom cestom.*\n- **edatlar**: *pod, nad, pred, za, među*\n- **fiiller**: *baviti se sportom, služiti se računarom, upravljati firmom, ponositi se djecom*\n\nKarşıtlık: *pišem olovkom* (araç) – *pišem s prijateljem* (birliktelik).',
    ],
    rules: [
      ['Means without s // Mittel ohne s // s olmadan araç', 'čime? – karticom, telefonom, vozom // … // …', [['Prijavila sam se mobitelom, preko aplikacije.', 'I logged in with my phone, through the app. // Ich habe mich mit dem Handy über die App angemeldet. // Telefonla, uygulama üzerinden giriş yaptım.']]],
      ['Time: nedjeljom, ljeti, noću', 'Regular time. // Regelmäßige Zeit. // Düzenli zaman.', [['Subotom ujutro idem na bazen.', 'On Saturday mornings I go to the pool. // Samstagmorgens gehe ich ins Schwimmbad. // Cumartesi sabahları havuza giderim.']]],
      ['Verbs with instrumental // Verben mit Instrumental // Araç hâli alan fiiller', 'baviti se, služiti se, upravljati, ponositi se // … // …', [['Moj brat se bavi programiranjem.', 'My brother does programming. // Mein Bruder beschäftigt sich mit Programmieren. // Erkek kardeşim programlamayla uğraşıyor.']]],
    ],
    mist: [
      ['Plaćam s karticom.', 'Plaćam karticom.', 'Tool/means: no s. // Mittel: ohne s. // Araç: s yok.'],
      ['Bavim se sport.', 'Bavim se sportom.', 'baviti se + instrumental. // + Instrumental. // + araç hâli.'],
    ],
    x: [
      C('case_selection', 'Možete li platiti ___? // … // …', ['gotovinom', 's gotovinom', 'gotovina'], 0, { i: FORM }),
      Z('fill_blank', 'Čime se baviš? – Bavim se ___ (fotografija).', ['fotografijom'], 'What do you do (as a hobby)? – I do photography. // Womit beschäftigst du dich? – Mit Fotografie. // Ne ile uğraşıyorsun? – Fotoğrafçılıkla.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Ponedjeljkom radim od kuće.', 'U ponedjeljkom radim od kuće.', 'Ponedjeljak radim od kuće svaki.'], 0),
    ],
    rel: ['bs-g-instrumental', 'bs-g-verbal-nouns'],
  },
  {
    id: 'bs-g-genitive-advanced', level: 'B1', cat: 'cases',
    t: 'Genitive: lack, quantity, negation and verbs // Genitiv: Mangel, Menge, Verneinung und Verben // Tamlayan: eksiklik, miktar, olumsuzluk ve fiiller',
    e: [
      'The **genitive** is the most frequent case after the nominative. At B1 these uses are important:\n\n| use | example |\n|---|---|\n| **lack / need** | *Nedostaje mi **novca**. Nema **vremena**. Treba mi malo **mira**.* |\n| **quantity** | *mnogo **para**, malo **šećera**, nekoliko **dana**, puno **ljudi**, dosta **posla*** |\n| **part of something** (partitive) | *Daj mi **hljeba**. Kupio sam **mlijeka**.* |\n| **dates** | *Rođena sam **petog maja**.* |\n| **verbs** | bojati se **mraka**, sjećati se **djetinjstva**, stidjeti se **greške**, plašiti se **ispita**, ticati se **nas** |\n| **prepositions** | bez, kod, od, do, iz, osim, pored, zbog, tokom, umjesto, prije, poslije, oko, iznad, ispod, preko |\n\n*Nedostaje mi novca* (genitive – some money) vs. *Nedostaje mi novac* (nominative – the money as a whole thing): both exist; the genitive stresses “not enough of it”.',
      'Der **Genitiv** ist sehr häufig. Wichtige B1-Verwendungen:\n\n- **Mangel/Bedarf**: *Nedostaje mi novca. Nema vremena.*\n- **Menge**: *mnogo para, malo šećera, nekoliko dana*\n- **Teilmenge**: *Kupio sam mlijeka.*\n- **Datum**: *petog maja*\n- **Verben**: *bojati se mraka, sjećati se djetinjstva, stidjeti se, plašiti se*\n- **Präpositionen**: bez, kod, od, do, iz, osim, pored, zbog, tokom, umjesto, prije, poslije …',
      '**Tamlayan hâli** çok sık kullanılır. Önemli B1 kullanımları:\n\n- **eksiklik/ihtiyaç**: *Nedostaje mi novca. Nema vremena.*\n- **miktar**: *mnogo para, malo šećera, nekoliko dana*\n- **bir kısım**: *Kupio sam mlijeka.*\n- **tarih**: *petog maja*\n- **fiiller**: *bojati se mraka, sjećati se djetinjstva, stidjeti se, plašiti se*\n- **edatlar**: bez, kod, od, do, iz, osim, pored, zbog, tokom, umjesto, prije, poslije …',
    ],
    rules: [
      ['Lack: nema, nedostaje // Mangel // Eksiklik', 'nema + gen., nedostaje mi + gen. // … // …', [['Na kraju mjeseca uvijek nam nedostaje novca.', 'At the end of the month we’re always short of money. // Am Monatsende fehlt uns immer Geld. // Ay sonunda hep paramız yetmiyor.']]],
      ['Quantity // Menge // Miktar', 'mnogo, malo, puno, dosta, nekoliko + gen. // … // …', [['U banci je bilo puno ljudi.', 'There were a lot of people in the bank. // In der Bank waren viele Leute. // Bankada çok insan vardı.']]],
      ['Verbs // Verben // Fiiller', 'bojati se, sjećati se, plašiti se + gen. // … // …', [['Sjećaš li se našeg prvog stana?', 'Do you remember our first flat? // Erinnerst du dich an unsere erste Wohnung? // İlk dairemizi hatırlıyor musun?']]],
    ],
    mist: [
      ['Nema novac.', 'Nema novca.', 'nema + genitive. // nema + Genitiv. // nema + tamlayan.'],
      ['Bojim se pas.', 'Bojim se psa.', 'bojati se + genitive. // + Genitiv. // + tamlayan.'],
    ],
    x: [
      C('case_selection', 'Trenutno nemam ___ za novi auto. // … // …', ['para', 'pare', 'parama'], 0, { i: FORM }),
      Z('fill_blank', 'Sjećam se ___ (taj dan) kao da je bilo juče.', ['tog dana|toga dana'], 'I remember that day as if it were yesterday. // Ich erinnere mich an diesen Tag, als wäre es gestern gewesen. // O günü dün gibi hatırlıyorum.', { i: FORM }),
      C('correct_sentence_selection', WHICH, ['Tokom sedmice nemam mnogo vremena.', 'Tokom sedmica nemam mnogo vrijeme.', 'Tokom sedmice nemam mnogo vremenom.'], 0),
    ],
    rel: ['bs-g-genitive', 'bs-g-genitive-plural', 'bs-g-genitive-partitive'],
  },
  {
    id: 'bs-g-numbers-large', level: 'B1', cat: 'numbers',
    t: 'Large numbers, percent and decimals // Große Zahlen, Prozent und Dezimalzahlen // Büyük sayılar, yüzde ve ondalıklar',
    e: [
      '**Thousands and millions** behave like nouns:\n\n| | |\n|---|---|\n| 1.000 | (jedna) **hiljada** / hiljadu (acc.) |\n| 2.000 | dvije **hiljade** |\n| 5.000 | pet **hiljada** |\n| 1.000.000 | (jedan) **milion** |\n| 3.000.000 | tri **miliona** |\n| 10.000.000 | deset **miliona** |\n| 1.000.000.000 | **milijarda** |\n\nThe thing counted is in the **genitive**: *hiljadu **maraka**, dva miliona **stanovnika**.*\n\n**Writing:** thousands are separated with a dot (*1.500*), decimals with a comma (*2,5 – dva zarez pet*).\n\n**Percent:** *posto* does not change: *pet **posto**, dvadeset **posto** građana*. The noun **procenat** (pl. *procenti*) is also used: *Kamata je tri procenta.*\n\n**Money in BiH:** *konvertibilna marka (KM)*; 1 KM = 100 *feninga*: *jedna marka, dvije marke, pet maraka; deset feninga.*\n\nAfter numbers ending in 1 → nominative singular (*dvadeset i jedna marka*); 2–4 → *-e/-a* (*dvije marke, tri miliona*); 5+ → genitive plural (*pet maraka*).',
      '**Tausend und Millionen** verhalten sich wie Nomen: *hiljada, dvije hiljade, pet hiljada; milion, tri miliona, deset miliona; milijarda*. Das Gezählte steht im Genitiv: *hiljadu maraka*.\n\n**Schreibweise:** Tausender mit Punkt (*1.500*), Dezimalen mit Komma (*2,5 – dva zarez pet*).\n\n**Prozent:** *posto* ist unveränderlich: *pet posto*. Auch: *procenat* (*tri procenta*).\n\n**Geld:** *konvertibilna marka (KM)*, 1 KM = 100 *feninga*: *jedna marka, dvije marke, pet maraka*.',
      '**Bin ve milyonlar** isim gibi davranır: *hiljada, dvije hiljade, pet hiljada; milion, tri miliona, deset miliona; milijarda*. Sayılan şey tamlayan hâlindedir: *hiljadu maraka*.\n\n**Yazım:** binler noktayla (*1.500*), ondalıklar virgülle (*2,5 – dva zarez pet*).\n\n**Yüzde:** *posto* değişmez: *pet posto*. Ayrıca: *procenat* (*tri procenta*).\n\n**Para:** *konvertibilna marka (KM)*, 1 KM = 100 *fening*: *jedna marka, dvije marke, pet maraka*.',
    ],
    rules: [
      ['hiljada / milion + genitive', 'Thousands and millions + gen. pl. // … // …', [['Stan košta sto pedeset hiljada maraka.', 'The flat costs one hundred and fifty thousand marks. // Die Wohnung kostet hundertfünfzigtausend Mark. // Daire yüz elli bin mark.']]],
      ['posto', 'Indeclinable. // Unveränderlich. // Çekimsiz.', [['Cijene su porasle deset posto.', 'Prices have risen by ten percent. // Die Preise sind um zehn Prozent gestiegen. // Fiyatlar yüzde on arttı.']]],
      ['Decimal comma // Dezimalkomma // Ondalık virgül', '2,5 = dva zarez pet // … // …', [['Kamata je dva zarez pet posto.', 'The interest rate is two point five percent. // Der Zins beträgt zweikommafünf Prozent. // Faiz yüzde iki virgül beş.']]],
    ],
    mist: [
      ['pet hiljade', 'pet hiljada', '5+ → genitive plural. // Ab 5: Gen. Pl. // 5 ve üstü: çoğul tamlayan.'],
      ['deset postoa', 'deset posto', 'posto never changes. // posto ist unveränderlich. // posto değişmez.'],
    ],
    x: [
      C('case_selection', 'Auto košta dvanaest ___ maraka. // … // …', ['hiljada', 'hiljade', 'hiljadu'], 0, { i: FORM }),
      C('case_selection', 'Grad ima oko tri ___ stanovnika. // … // …', ['stotine hiljada', 'stotina hiljada', 'stotinu hiljade'], 0, { i: FORM }),
      I('translate_sentence', 'Write in words: 20 % // In Worten: 20 % // Yazıyla: %20', 'dvadeset posto|dvadeset procenata'),
    ],
    rel: ['bs-g-numbers-genitive', 'bs-g-collective-numbers'],
  },
  {
    id: 'bs-g-reciprocal-se', level: 'B1', cat: 'verbs',
    t: 'Each other: reciprocal se and jedan drugog // Einander: reziprokes se und jedan drugog // Birbirini: karşılıklı se ve jedan drugog',
    e: [
      'With a plural subject, **se** can mean **each other**:\n\n*Volimo **se**.* – We love each other.\n*Poznaju **se** od djetinjstva.* – They have known each other since childhood.\n*Često **se** svađaju.* – They often quarrel (with each other).\n\nWhen a **preposition** or a case other than the accusative is needed, use **jedan drugog / jedni druge** (declined):\n\n| | |\n|---|---|\n| razgovarati **jedan s drugim** | to talk to each other |\n| pomagati **jedni drugima** (dat.) | to help each other |\n| misliti **jedno na drugo** | to think of each other (m.+f.) |\n\nWith *si/sebi* (dative): *Pišemo **si** poruke svaki dan.* (also: *pišemo jedno drugom*).\n\nCareful: not every *se* is reciprocal. *Ona se češlja* = she combs her hair (reflexive); *Oni se češljaju* can mean both “they comb themselves” and – rarely – “each other”; context decides.',
      'Bei Pluralsubjekt kann **se** **einander** bedeuten: *Volimo se.* (Wir lieben uns/einander.) *Poznaju se od djetinjstva.*\n\nMit Präposition oder anderem Kasus: **jedan drugog / jedni druge**: *razgovarati jedan s drugim, pomagati jedni drugima, misliti jedno na drugo* (gemischt).\n\nDativ: *Pišemo si poruke.* Nicht jedes *se* ist reziprok – der Kontext entscheidet.',
      'Çoğul özneyle **se** **birbirini** anlamına gelebilir: *Volimo se.* (Birbirimizi seviyoruz.) *Poznaju se od djetinjstva.*\n\nEdat ya da başka bir hâl gerekiyorsa **jedan drugog / jedni druge**: *razgovarati jedan s drugim* (birbiriyle konuşmak), *pomagati jedni drugima* (birbirine yardım etmek), *misliti jedno na drugo* (karma).\n\nYönelme hâli: *Pišemo si poruke.* Her *se* karşılıklı değildir – bağlam belirler.',
    ],
    rules: [
      ['se = each other', 'Plural subject + se. // Pluralsubjekt + se. // Çoğul özne + se.', [['Selma i Haris se vide svaki dan.', 'Selma and Haris see each other every day. // Selma und Haris sehen sich jeden Tag. // Selma ile Haris her gün görüşüyor.']]],
      ['jedan drugog', 'With prepositions / other cases. // Mit Präpositionen. // Edatlarla.', [['Komšije u našoj zgradi pomažu jedni drugima.', 'The neighbours in our building help each other. // Die Nachbarn in unserem Haus helfen einander. // Binamızdaki komşular birbirine yardım ediyor.']]],
    ],
    mist: [
      ['Mi volimo jedan drugog se.', 'Volimo se. / Volimo jedno drugo.', 'Use either se or jedan drugog, not both. // Entweder se oder jedan drugog. // Ya se ya jedan drugog.'],
      ['Razgovaraju se.', 'Razgovaraju jedan s drugim. / Razgovaraju.', 'razgovarati needs s + instr. // razgovarati braucht s + Instr. // razgovarati s + araç hâli ister.'],
    ],
    x: [
      C('correct_sentence_selection', WHICH, ['Znamo se već deset godina.', 'Znamo se jedan drugog već deset godina.', 'Znamo sebe već deset godina.'], 0),
      Z('fill_blank', 'Braća često razgovaraju jedan s ___.', ['drugim'], 'The brothers often talk to each other. // Die Brüder sprechen oft miteinander. // Kardeşler sık sık birbiriyle konuşuyor.', { i: FORM }),
      I('translate_sentence', 'Translate: “They help each other.” // Übersetze: „Sie helfen einander.“ // Çevirin: “Birbirlerine yardım ediyorlar.”', 'Pomažu jedni drugima.|Oni pomažu jedni drugima.|Pomažu jedno drugom.|Pomažu jedan drugom.|Pomažu si.'),
    ],
    rel: ['bs-g-reflexive-verbs', 'bs-g-conditional-present'],
  },
];
