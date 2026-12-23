// C1 c33 Jezik i misao – Philosophy of language: complex subordination, abstract nouns. Experts and families are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Vocabulary of language and thought: concept, perception, cognition, linguistic relativity. // Wortschatz Sprache und Denken. // Dil ve düşünce kelimeleri.',
    r: 'misao misljenje dvojezicnost maternji-jezik mozak spoznaja',
    v: [
      n('pojam', 'm', 'pojmovi', 'concept|notion // der Begriff // kavram'),
      n('percepcija', 'f', null, 'perception // die Wahrnehmung // algı'),
      n('kategorizacija', 'f', null, 'categorisation // die Kategorisierung // sınıflandırma'),
      n('jezički relativizam', 'm', null, 'linguistic relativity // die sprachliche Relativität // dilsel görelilik'),
      n('svijest', 'f', null, 'consciousness|awareness // das Bewusstsein // bilinç'),
      v('kognitivni', 'adjective', 'cognitive // kognitiv // bilişsel', { f: { f: 'kognitivna', n: 'kognitivno' } }),
      v('apstraktan', 'adjective', 'abstract // abstrakt // soyut', { f: { f: 'apstraktna', n: 'apstraktno' } }),
      n('višejezičnost', 'f', null, 'multilingualism // die Mehrsprachigkeit // çok dillilik'),
      n('unutrašnji govor', 'm', null, 'inner speech // die innere Sprache // iç konuşma'),
    ],
    s: [
      s('Jezički relativizam je ideja da jezik koji govorimo utiče na način na koji opažamo svijet.', 'Linguistic relativity is the idea that the language we speak influences how we perceive the world. // … dass die Sprache die Wahrnehmung beeinflusst. // Dilsel görelilik, konuştuğumuz dilin dünyayı algılayışımızı etkilediği fikridir.', 'Jezički relativizam'),
      s('Mnogi ljudi opisuju unutrašnji govor kao tihi glas kojim razgovaraju sami sa sobom.', 'Many people describe inner speech as a quiet voice with which they talk to themselves. // Viele beschreiben die innere Sprache als leise Stimme … // Birçok insan iç konuşmayı kendi kendileriyle konuştukları sessiz bir ses olarak tanımlar.', 'unutrašnji govor'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['pojam', 'misaona predstava o nekoj stvari ili pojavi'], ['percepcija', 'opažanje svijeta čulima'], ['kategorizacija', 'svrstavanje pojava u grupe'], ['svijest', 'stanje u kojem znamo za sebe i okolinu']], { i: I3.def }),
      C('vocabulary_in_context', 'Djeca koja od rođenja govore tri jezika primjer su ___.', ['višejezičnosti', 'percepcije', 'kategorizacije'], 0),
      C('antonym_selection', 'apstraktan ↔ ?', ['konkretan', 'kognitivan', 'svjestan'], 0, { i: I3.ant }),
      K('word_categorization', [['mind // Geist // zihin', ['svijest', 'spoznaja', 'percepcija']], ['language // Sprache // dil', ['višejezičnost', 'unutrašnji govor', 'jezički relativizam']]]),
    ],
  },
  2: {
    i: 'Read an academic essay: do we think in words? // Lies einen Essay: Denken wir in Wörtern? // Kelimelerle mi düşünürüz?',
    v: [
      v('jaka verzija', 'phrase', 'strong version (of a hypothesis) // die starke Version // güçlü versiyon'),
      n('dokaz', 'm', 'dokazi', 'evidence|proof // der Beweis|Beleg // kanıt', { id: 'dokaz-c1' }),
    ],
    rd: rd2('Mislimo li riječima?', 'academic',
      'Pitanje da li mislimo riječima staro je koliko i filozofija, ali je u dvadesetom stoljeću dobilo novi oblik. Ideja koja se u literaturi često povezuje s imenima lingvista Edwarda Sapira i Benjamina Leeja Whorfa – takozvana Sapir-Whorfova hipoteza – tvrdi da jezik koji govorimo oblikuje način na koji mislimo i opažamo svijet.\n\nVećina savremenih istraživača razlikuje dvije verzije te hipoteze. Prema jakoj verziji, jezik određuje mišljenje: ono za šta nemamo riječ ne možemo ni zamisliti. Ta verzija danas se uglavnom smatra neodrživom, jer ljudi mogu razumjeti pojmove za koje njihov jezik nema poseban izraz, a mala djeca i životinje pokazuju složeno ponašanje i prije govora. Prema slaboj verziji, jezik utiče na mišljenje: olakšava neke razlike, a druge čini manje upadljivim.\n\nZa slabu verziju postoje zanimljivi, iako ne uvijek jednoznačni dokazi. Istraživanja upućuju na to da govornici jezika koji razlikuju više nijansi neke boje te nijanse nešto brže razlikuju, te da način na koji jezik izražava prostor ili vrijeme može uticati na to kako ljudi rješavaju određene zadatke. Efekti su, međutim, često mali i zavise od situacije.\n\nUmjesto pitanja „da li jezik određuje misao“, danas se zato češće postavlja pitanje kada, kako i u kojoj mjeri jezik oblikuje ono na šta obraćamo pažnju. Odgovor koji se nazire nije ni potpuni determinizam ni potpuna nezavisnost, nego složena interakcija u kojoj jezik, kultura i iskustvo djeluju zajedno.',
      [['neodrživ', 'untenable // unhaltbar // savunulamaz'], ['upadljiv', 'conspicuous|noticeable // auffällig // göze çarpan'], ['jednoznačan', 'unambiguous // eindeutig // tek anlamlı|kesin'], ['nazirati se', 'to be emerging|discernible // sich abzeichnen // belirmek'], ['determinizam', 'determinism // der Determinismus // determinizm']],
      [
        qi('Šta je glavna teza teksta?', ['jezik utiče na mišljenje u određenoj mjeri, ali ga ne određuje', 'jezik potpuno određuje mišljenje', 'jezik nema nikakve veze s mišljenjem'], 0),
        qs('Zašto se jaka verzija smatra neodrživom?', ['jer ljudi razumiju pojmove bez posebne riječi, a djeca i životinje misle i bez govora', 'jer je Whorf bio filozof', 'jer niko nije istraživao boje'], 0),
        qm('Kakvi su, prema tekstu, efekti jezika u istraživanjima?', ['često mali i zavisni od situacije', 'ogromni i stalni', 'nepostojeći'], 0),
        qt('Autor tvrdi da je pitanje potpuno riješeno.', 1),
        qv('„Upadljiv“ u tekstu znači …', ['lako primjetan', 'opasan', 'nevažan'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'uvod u hipotezu'], ['2. pasus', 'jaka i slaba verzija'], ['3. pasus', 'dokazi za slabu verziju'], ['4. pasus', 'novo pitanje i zaključak']], { i: I3.head }),
      C('long_reading', 'How does the author characterise the evidence for the weak version? // Wie beschreibt der Autor die Belege? // Yazar kanıtları nasıl nitelendiriyor?', ['interesting but not always unambiguous // interessant, aber nicht eindeutig // ilginç ama her zaman kesin değil', 'conclusive // schlüssig // kesin', 'fabricated // erfunden // uydurma'], 0),
    ],
  },
  3: {
    i: 'Complex relative structures: što vs. koji, prepositional relatives (o kojem, na koji način), čiji, ono što, relative chains. // Komplexe Relativsätze. // Karmaşık ilgi yapıları.',
    v: [
      v('ono na šta', 'phrase', 'that which … at|to // das, worauf // … -e (o şey ki)'),
      v('čiji', 'pronoun', 'whose // dessen|deren // ki onun', { id: 'ciji-c1' }),
    ],
    s: [
      s('Jezik oblikuje ono na šta obraćamo pažnju, a ne ono što možemo misliti.', 'Language shapes what we pay attention to, not what we are able to think. // Sprache formt, worauf wir achten, nicht was wir denken können. // Dil, düşünebileceklerimizi değil, dikkat ettiklerimizi biçimlendirir.', 'ono na šta'),
      s('Lingvista čiji su radovi pokrenuli raspravu nije stigao da ih sve objavi.', 'The linguist whose works started the debate did not manage to publish them all. // Der Linguist, dessen Arbeiten … // Çalışmaları tartışmayı başlatan dilbilimci hepsini yayımlayamadı.', 'čiji su radovi'),
    ],
    g: gn('bs-g-complex-subordination', 'Complex relative structures at C1: koji declines and agrees with the antecedent (pojam o kojem govorimo, način na koji mislimo); što is used after pronouns and whole clauses (sve što znamo; ono što je važno; Kasnio je, što je sve iznenadilo); čiji agrees with the possessed noun (lingvista čiji su radovi; autorica čija je knjiga); prepositional relatives keep the preposition in front (s kojim, zbog čega, na šta). Chains of relatives (pitanje o kojem postoji literatura koja …) should not exceed two levels; split long sentences. Avoid colloquial što + resumptive pronoun in formal writing (*čovjek što sam ga vidio → čovjek kojeg sam vidio). // Komplexe Relativsätze: koji dekliniert (o kojem, na koji), što nach Pronomen/ganzen Sätzen, čiji kongruiert mit dem Besessenen, Präposition vorn; nicht mehr als zwei Ebenen; što + Resumptivpronomen ist umgangssprachlich. // Karmaşık ilgi yapıları: koji çekimlenir (o kojem, na koji), što zamir/tüm cümleden sonra, čiji sahip olunan isme uyar, edat başta; iki düzeyden fazla değil; što + tekrar zamiri gündelik dildir.',
      [['Problem zbog kojeg je rasprava počela nije riješen, što mnoge ne čudi.', 'The problem because of which the debate began has not been solved, which does not surprise many. // Das Problem, wegen dessen … was viele nicht wundert. // Tartışmanın başlamasına neden olan sorun çözülmedi, bu da pek çok kişiyi şaşırtmıyor.']]),
    xa: 'o0 t1',
    x: [
      Z('multiple_blanks', 'Autorica ___ je knjiga prevedena na deset jezika govorila je o pojmu o ___ se rijetko piše.', ['čija :: čija,čiji,koja', 'kojem :: kojem,kojeg,što'], 'The author whose book has been translated into ten languages spoke about a concept that is rarely written about. // Die Autorin, deren Buch … über einen Begriff, über den … // Kitabı on dile çevrilen yazar, hakkında nadiren yazılan bir kavramdan söz etti.'),
      I('grammar_correction', 'Formal register: “To je knjiga što sam je juče kupio.” // Formell korrigieren. // Resmî üslupla düzeltin.', 'To je knjiga koju sam juče kupio.|To je knjiga koju sam jučer kupio.'),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist korrekt? // Hangisi doğru?', ['Sve što znamo o tome zasniva se na malom broju istraživanja.', 'Sve koje znamo o tome zasniva se na malom broju istraživanja.', 'Sve čije znamo o tome zasniva se na malom broju istraživanja.'], 0),
      I('sentence_transformation', 'Join with a relative clause: “Postoji hipoteza. O toj hipotezi se mnogo raspravlja.” // Mit Relativsatz verbinden. // İlgi cümlesiyle birleştirin.', 'Postoji hipoteza o kojoj se mnogo raspravlja.'),
    ],
  },
  4: {
    i: 'Listen to an invented neurolinguist. // Hör eine erfundene Neurolinguistin. // Uydurma bir nörodilbilimciyi dinleyin.',
    v: [
      n('neurolingvistika', 'f', null, 'neurolinguistics // die Neurolinguistik // nörodilbilim'),
      n('afazija', 'f', null, 'aphasia // die Aphasie // afazi'),
    ],
    s: [
      s('Pacijenti s afazijom često zadrže sposobnost logičkog zaključivanja.', 'Patients with aphasia often retain the ability to reason logically. // Patienten mit Aphasie behalten oft … // Afazili hastalar çoğu zaman mantıksal akıl yürütme yeteneğini korur.', 'afazijom'),
    ],
    xa: 'd0 t0',
    x: [
      C('extended_listening', I3.lect.split(' // ')[0] + ': What does the case of aphasia suggest? // ' + I3.lect.split(' // ')[1] + ': Was zeigt die Aphasie? // ' + I3.lect.split(' // ')[2] + ': Afazi örneği neye işaret ediyor?', ['that some thinking is possible without full language // Denken teils ohne volle Sprache // tam bir dil olmadan da bazı düşünmelerin mümkün olduğuna', 'that language and thought are identical // identisch // dil ile düşüncenin aynı olduğuna', 'that the brain has no language areas // keine Sprachareale // beynin dil alanları olmadığına'], 0, { i: LISTEN, a: 'Ovo je izmišljeno predavanje. – Jedan od načina da istražimo odnos jezika i mišljenja jeste da posmatramo šta se dešava kada je jezik oštećen. Kod afazije, koja najčešće nastaje nakon moždanog udara, osoba može izgubiti sposobnost da govori ili razumije govor. Ipak, mnogi takvi pacijenti zadrže sposobnost rješavanja logičkih zadataka, igranja šaha ili prepoznavanja emocija. To upućuje na to da se barem dio mišljenja odvija i bez potpunog jezika. S druge strane, jezik nam očito pomaže da misli organizujemo, zapamtimo i podijelimo s drugima. Možda je najbolje reći: jezik nije jedini alat mišljenja, ali je jedan od najmoćnijih.' }),
      C('mc_comprehension', 'What is the lecturer’s final position? // Schlussposition? // Son tutumu ne?', ['language is not the only tool of thought but one of the most powerful // nicht das einzige, aber eines der mächtigsten Werkzeuge // dil düşüncenin tek aracı değil ama en güçlülerinden biri', 'language is useless for thinking // nutzlos // dil düşünmek için işe yaramaz', 'thought is impossible without language // unmöglich // dil olmadan düşünce imkânsız'], 0, { a: 'Jezik nije jedini alat mišljenja, ali je jedan od najmoćnijih.' }),
      Z('listen_complete', 'Kod afazije, koja najčešće nastaje nakon moždanog ___, osoba može izgubiti sposobnost govora.', ['udara :: udara,rada,sna'], 'In aphasia, which most often occurs after a stroke … // … nach einem Schlaganfall … // … felçten sonra …', { a: 'Kod afazije, koja najčešće nastaje nakon moždanog udara, osoba može izgubiti sposobnost da govori.' }),
      I('dictation', I3.listen, 'Jezik nam pomaže da misli organizujemo i podijelimo s drugima.', { a: 'Jezik nam pomaže da misli organizujemo i podijelimo s drugima.' }),
    ],
  },
  5: {
    i: 'Abstract argument: abstract nouns in -ost, -nje, -izam, -stvo and their use in reasoning. // Abstrakte Argumentation. // Soyut argümantasyon.',
    v: [
      n('neodvojivost', 'f', null, 'inseparability // die Untrennbarkeit // ayrılmazlık'),
      n('uslovljenost', 'f', null, 'conditionedness|dependence // die Bedingtheit // koşulluluk|bağımlılık', { reg: 'formal' }),
    ],
    s: [
      s('Teza o neodvojivosti jezika i mišljenja ne može se lako dokazati.', 'The thesis of the inseparability of language and thought cannot easily be proven. // Die These der Untrennbarkeit … // Dil ve düşüncenin ayrılmazlığı tezi kolayca kanıtlanamaz.', 'neodvojivosti'),
      s('Kulturna uslovljenost percepcije boja predmet je brojnih istraživanja.', 'The cultural conditioning of colour perception is the subject of numerous studies. // Die kulturelle Bedingtheit … // Renk algısının kültürel koşulluluğu pek çok araştırmanın konusudur.', 'uslovljenost'),
    ],
    g: gn('bs-g-abstract-nouns', 'Abstract nouns allow arguments to treat properties and processes as objects: -ost from adjectives (odvojiv → odvojivost, uslovljen → uslovljenost, složen → složenost), -nje/-će from verbs (mišljenje, opažanje, shvatanje), -izam for doctrines (relativizam, determinizam), -stvo/-štvo for states and groups (iskustvo, jedinstvo). In argumentation they condense a claim into a noun phrase that can be subject or object: Jezik je uslovljen kulturom → uslovljenost jezika kulturom. Overuse creates opacity; after an abstract term, give a concrete example. Negative abstracts: ne- + -ost (neodvojivost, neprevodivost). // Abstrakta: -ost (Eigenschaften), -nje (Prozesse), -izam (Lehren), -stvo (Zustände); verdichten Aussagen zu Nominalgruppen; konkretes Beispiel nachliefern; ne- + -ost. // Soyut isimler: -ost (nitelik), -nje (süreç), -izam (öğreti), -stvo (durum); önermeyi isim grubuna sıkıştırır; ardından somut örnek verin; ne- + -ost.',
      [['Neprevodivost nekih riječi ne znači da je njihovo značenje neshvatljivo.', 'The untranslatability of some words does not mean that their meaning is incomprehensible. // Unübersetzbarkeit heißt nicht Unverständlichkeit. // Bazı kelimelerin çevrilemezliği anlamlarının anlaşılmaz olduğu demek değildir.']]),
    xa: 'o0 t1',
    x: [
      Z('affix_exercise', 'složen → složen___ (abstract noun)', ['ost :: ost,stvo,izam'], 'složen → složenost (complexity). // Komplexität. // karmaşıklık.', { i: I3.aff }),
      I('sentence_transformation', 'Condense into an abstract noun phrase: “Jezik je uslovljen kulturom, i to je važno.” → “___ je važna.” // Verdichten. // Yoğunlaştırın.', 'Uslovljenost jezika kulturom je važna.|Uslovljenost jezika kulturom važna je.'),
      K('word_categorization', [['-ost', ['neodvojivost', 'složenost', 'neprevodivost']], ['-izam', ['relativizam', 'determinizam']], ['-nje', ['mišljenje', 'opažanje']]]),
      C('correct_sentence_selection', 'Which sentence balances abstraction with an example? // Welcher Satz verbindet Abstraktion mit Beispiel? // Hangisi soyutlamayı örnekle dengeliyor?', ['Kulturna uslovljenost percepcije vidi se, naprimjer, u broju riječi za nijanse plave.', 'Uslovljenost uslovljenosti percepcije determinizma je složenost.', 'Plavo je plavo.'], 0),
    ],
  },
  6: {
    i: 'Raising multilingual children: two parents discuss (invented). // Mehrsprachige Kinder erziehen (erfunden). // Çok dilli çocuk yetiştirmek.',
    v: [
      v('jedan roditelj – jedan jezik', 'phrase', 'one parent – one language (strategy) // eine Person – eine Sprache // bir ebeveyn – bir dil'),
      v('miješati jezike', 'phrase', 'to mix languages // Sprachen mischen // dilleri karıştırmak'),
    ],
    d: dl('Koji jezik za Dina? // Welche Sprache für Dino? // Dino için hangi dil?', 'A Bosnian mother and a Turkish father living in Germany talk about their son; names invented. // Bosnische Mutter, türkischer Vater, in Deutschland. // Almanya’da yaşayan Bosnalı anne ve Türk baba.', [
      ['Selma', 'Vaspitačica kaže da Dino u vrtiću miješa jezike. Kaže „Ich will su“ umjesto „Ich will Wasser“.', 'The kindergarten teacher says Dino mixes languages at nursery. He says “Ich will su” instead of “Ich will Wasser”. // Die Erzieherin sagt, Dino mischt Sprachen … // Öğretmen Dino’nun kreşte dilleri karıştırdığını söylüyor …'],
      ['Kerem', 'Možda je previše za njega – tri jezika. Da pređemo samo na njemački?', 'Maybe it’s too much for him – three languages. Should we switch to German only? // Vielleicht zu viel – nur noch Deutsch? // Belki onun için fazla – üç dil. Sadece Almancaya mı geçsek?'],
      ['Selma', 'Čitala sam da je miješanje normalna faza i da ne znači da je dijete zbunjeno. Djeca vremenom razdvoje jezike.', 'I read that mixing is a normal phase and doesn’t mean the child is confused. Children separate the languages over time. // Mischen ist eine normale Phase … // Karıştırmanın normal bir evre olduğunu ve çocuğun kafasının karıştığı anlamına gelmediğini okudum. Çocuklar zamanla dilleri ayırır.'],
      ['Kerem', 'Ali ako se odreknemo turskog i bosanskog, neće moći razgovarati ni s jednom nanom.', 'But if we give up Turkish and Bosnian, he won’t be able to talk to either grandmother. // … kann er mit keiner Oma reden. // Ama Türkçeden ve Boşnakçadan vazgeçersek hiçbir babaannesiyle/anneannesiyle konuşamaz.'],
      ['Selma', 'Tačno. Hajde da ostanemo dosljedni: ja s njim bosanski, ti turski, a njemački će dobiti u vrtiću.', 'Exactly. Let’s stay consistent: I speak Bosnian with him, you Turkish, and he’ll get German at nursery. // Konsequent bleiben: ich Bosnisch, du Türkisch … // Aynen. Tutarlı kalalım: ben onunla Boşnakça, sen Türkçe, Almancayı kreşte öğrenir.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Which strategy do they choose? // Welche Strategie? // Hangi stratejiyi seçiyorlar?', ['one parent – one language, German from nursery // eine Person – eine Sprache // bir ebeveyn – bir dil, Almanca kreşten', 'German only // nur Deutsch // sadece Almanca', 'English at home // Englisch // evde İngilizce'], 0),
      C('speaker_intention', 'Why does Kerem mention the grandmothers? // Warum die Omas? // Kerem neden büyükanneleri anıyor?', ['to show what the family would lose by giving up the heritage languages // um den Verlust zu zeigen // miras dillerden vazgeçmenin aileye neye mal olacağını göstermek için', 'to complain about them // um sich zu beschweren // onlardan şikâyet etmek için', 'to suggest they move in // Einzug // yanlarına taşınmayı önermek için'], 0),
      R('roleplay', 'A friend worries that speaking Bosnian at home will hurt her child’s school performance. Respond with hedged, balanced arguments. // Eine Freundin sorgt sich … // Bir arkadaş endişeli …', [
        ['Prijateljica', 'Učiteljica kaže da trebamo kod kuće govoriti samo njemački, inače će zaostajati.', 'The teacher says we should only speak German at home, otherwise she’ll fall behind. // Nur Deutsch zu Hause, sonst Rückstand. // Öğretmen evde sadece Almanca konuşmamız gerektiğini, yoksa geri kalacağını söylüyor.'],
        ['Ti', '…', true],
        ['Prijateljica', 'A šta ako stvarno zaostane?', 'And what if she really falls behind? // Und wenn doch? // Ya gerçekten geri kalırsa?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: “untranslatable” Bosnian words. // Kultur: „unübersetzbare“ bosnische Wörter. // Kültür: “çevrilemez” Boşnakça kelimeler.',
    v: [
      n('inat', 'm', null, 'spite|defiant stubbornness // der Trotz // inat', { n: 'Of Turkish/Arabic origin; often seen as a cultural trait, humorously. // Türkisch-arabischer Herkunft. // Türkçe/Arapça kökenli.' }),
      n('sabur', 'm', null, 'patience (endurance) // die Geduld (Ausdauer) // sabır', { reg: 'colloquial' }),
      n('neprevodivost', 'f', null, 'untranslatability // die Unübersetzbarkeit // çevrilemezlik'),
    ],
    c: 'Bosnian has a number of words that speakers often describe as “untranslatable”: sevdah (a longing, melancholic love, also the name of the traditional song genre sevdalinka), merak (keen interest and pleasure in something, as in praviti nešto s merakom), ćejf (pleasure, mood, doing things in one’s own way), inat (defiant stubbornness), dert (sorrow, worry) and sabur (patient endurance). Many come from Turkish, and through it partly from Arabic and Persian – which is why Turkish speakers often recognise them, sometimes with shifted meanings. Linguists point out that “untranslatable” usually means that no single equivalent exists, not that the meaning cannot be explained; such words are interesting because they show what a culture finds worth naming. (Meanings simplified; etymologies for review.) // Bosnisch hat Wörter, die oft als „unübersetzbar“ gelten: sevdah (sehnsüchtig-melancholische Liebe, auch Name des Liedgenres Sevdalinka), merak (Lust und Interesse an etwas), ćejf (Genuss, Laune), inat (Trotz), dert (Kummer), sabur (geduldiges Ausharren). Viele stammen aus dem Türkischen und darüber teils aus dem Arabischen und Persischen. „Unübersetzbar“ heißt meist: kein Einzelwort-Äquivalent, nicht unerklärbar. (Vereinfacht; zur Prüfung.) // Boşnakçada sıkça “çevrilemez” denen kelimeler vardır: sevdah (özlem dolu, hüzünlü aşk; aynı zamanda geleneksel sevdalinka türünün adı), merak (bir şeye duyulan istek ve zevk), ćejf (keyif), inat, dert ve sabur. Birçoğu Türkçeden, onun üzerinden de kısmen Arapça ve Farsçadan gelir – bu yüzden Türkçe konuşanlar onları tanır, bazen kaymış anlamlarla (örneğin merak Türkçedeki anlamından farklıdır). Dilbilimciler “çevrilemez”in genellikle tek kelimelik karşılık olmadığı anlamına geldiğini, anlamın açıklanamaz olduğu anlamına gelmediğini vurgular. (Basitleştirilmiş; köken bilgisi kontrol edilmeli.)',
    s: [
      s('Iz čistog inata završio je fakultet za tri godine.', 'Out of pure defiance he finished university in three years. // Aus purem Trotz … // Saf inatla üniversiteyi üç yılda bitirdi.', 'Iz čistog inata'),
    ],
    xa: 't0 r0',
    x: [
      M('word_matching', [['merak', 'zadovoljstvo i strast prema nečemu'], ['inat', 'prkosna upornost'], ['dert', 'tuga, briga'], ['sabur', 'strpljivo podnošenje']], { i: 'Match the word with its explanation. // Wort ↔ Erklärung. // Kelimeyi açıklamasıyla eşleştirin.' }),
      C('main_idea', 'What does “untranslatable” usually mean according to linguists? // Was heißt „unübersetzbar“ meist? // Dilbilimcilere göre “çevrilemez” ne demek?', ['there is no single-word equivalent, but the meaning can be explained // kein Einzelwort, aber erklärbar // tek kelimelik karşılık yok ama anlam açıklanabilir', 'the meaning is secret // geheim // anlam gizli', 'foreigners cannot learn it // nicht lernbar // yabancılar öğrenemez'], 0),
      W('open_question', 'Choose one “untranslatable” word from your language and explain it to a Bosnian speaker with an example situation (80–110 words). // Erkläre ein „unübersetzbares“ Wort. // “Çevrilemez” bir kelimeyi açıklayın.', 80, 110, 'U njemačkom postoji riječ „Feierabend“. Doslovno bi se mogla prevesti kao „večer slavlja“, ali to ne znači nikakvu proslavu. Feierabend je trenutak kada završi radni dan i počne slobodno vrijeme – i osjećaj olakšanja koji ga prati. Kolega vam u pet sati kaže „Schönen Feierabend!“, a vi znate da vam želi da se odmorite i ne mislite na posao. Čini mi se da je riječ zanimljiva jer pokazuje koliko je u toj kulturi važna jasna granica između posla i privatnog života. U bosanskom bih je možda opisao kao „kraj radnog dana s merakom“.', ck3('nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write an essay on language and thought (280–330 words). // Essay über Sprache und Denken. // Dil ve düşünce üzerine deneme.',
    v: [
      v('polazeći od', 'phrase', 'starting from|on the basis of // ausgehend von // … -den yola çıkarak', { reg: 'formal' }),
      v('ostaje otvoreno pitanje', 'phrase', 'it remains an open question // es bleibt offen // açık bir soru olarak kalıyor'),
    ],
    s: [
      s('Polazeći od vlastitog iskustva višejezičnosti, pokušat ću odgovoriti na to pitanje.', 'Starting from my own experience of multilingualism, I will try to answer that question. // Ausgehend von meiner Erfahrung … // Kendi çok dillilik deneyimimden yola çıkarak bu soruyu cevaplamaya çalışacağım.', 'Polazeći od'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an essay (280–330 words): “Da li se mijenjamo kad govorimo drugi jezik?” Use abstract nouns with concrete examples, at least two complex relative clauses (čiji, o kojem, ono što), hedging and a nuanced conclusion. You may use personal experience. // Essay (280–330 Wörter). // Deneme (280–330 kelime).', 280, 330,
        'Da li se mijenjamo kad govorimo drugi jezik?\n\nMnogi višejezični ljudi kažu da se na različitim jezicima osjećaju drugačije: na jednom su ozbiljniji, na drugom duhovitiji, na trećem uljudniji. Polazeći od vlastitog iskustva, ali i od onoga što se o tome zna u nauci, pokušat ću objasniti šta bi moglo stajati iza tog osjećaja.\n\nPrvo, jezik nije samo sistem riječi, nego i skup navika, situacija i odnosa u kojima smo ga naučili. Bosanski sam učila kod kuće, uz bake i tetke, pa u njemu lakše izražavam toplinu i ironiju. Njemački sam usavršila u školi i na poslu, zbog čega mi se u njemu čini prirodnije biti precizna i suzdržana. Nije, dakle, riječ o tome da jezik mijenja ličnost, nego o tome da svaki jezik budi kontekst u kojem je naučen.\n\nDrugo, jezici nude različita sredstva. Ono što na bosanskom kažem jednom riječju, poput „merak“, na njemačkom moram opisati, pa se i sama poruka malo promijeni. Istraživanja o jezičkom relativizmu upućuju na to da takve razlike mogu usmjeriti pažnju, iako su efekti obično mali.\n\nTreće, postoji i društvena dimenzija. Osoba čiji je drugi jezik slabiji može djelovati manje samouvjereno, ne zato što jeste takva, nego zato što joj nedostaju riječi. Okolina tada reaguje drugačije, a to opet utiče na ponašanje.\n\nZaključno, čini mi se da se ne mijenja naša suština, nego način na koji je pokazujemo. Višejezičnost bi se mogla shvatiti kao mogućnost da imamo više glasova za istu ličnost. Da li je to bogatstvo ili teret, ostaje otvoreno pitanje – vjerovatno zavisi od toga koliko slobodno smijemo koristiti sve svoje jezike.',
        ck3('nuance', 'coh', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Discuss multilingualism in a panel. // Über Mehrsprachigkeit diskutieren. // Çok dilliliği tartışın.',
    v: [
      v('nadovezujući se na', 'phrase', 'following on from // anknüpfend an // … -e ek olarak', { reg: 'formal' }),
      v('ako smijem dodati', 'phrase', 'if I may add // wenn ich ergänzen darf // ekleyebilirsem'),
    ],
    s: [
      s('Nadovezujući se na ono što je kolegica rekla, želim dodati jedan primjer.', 'Following on from what my colleague said, I’d like to add an example. // Anknüpfend an meine Kollegin … // Meslektaşımın söylediğine ek olarak bir örnek eklemek istiyorum.', 'Nadovezujući se na'),
    ],
    xa: 'r0',
    x: [
      R('interactive_conversation', 'Panel: “Treba li škola podsticati maternje jezike učenika?” Present your view, follow on from another speaker and respond to a sceptic. // Podium: Herkunftssprachen fördern? // Panel: okul anadilleri desteklemeli mi?', [
        ['Moderatorica', 'Kakav je vaš stav o tome?', 'What is your position on this? // Ihre Haltung? // Bu konudaki tutumunuz ne?'],
        ['Ti', '…', true],
        ['Skeptik', 'Škola ima dovoljno posla s jednim jezikom. Ostalo je stvar porodice.', 'School has enough to do with one language. The rest is the family’s business. // Schule hat genug mit einer Sprache … // Okulun tek dille yeterince işi var. Gerisi ailenin işi.'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'How do you politely add to a previous speaker? // Höflich ergänzen? // Önceki konuşmacıya nazikçe ekleme?', ['Nadovezujući se na ono što je rečeno, ako smijem dodati …', 'Pogrešno ste rekli, sad ja.', 'Hajde dalje.'], 0),
    ],
  },
  10: {
    i: 'Review: language and thought – complex subordination, abstract nouns. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Pojam o kojem govorimo nema tačan ekvivalent, što ne znači da je neshvatljiv.', 'The concept we are talking about has no exact equivalent, which does not mean it is incomprehensible. // … was nicht heißt … // Hakkında konuştuğumuz kavramın tam karşılığı yok, bu anlaşılmaz olduğu anlamına gelmez.', 'o kojem govorimo'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Ideja da jezik utiče na mišljenje zove se ___.', ['jezički relativizam', 'determinizam', 'unutrašnji govor'], 0),
      Z('fill_blank', 'To je autor ___ je knjiga pokrenula raspravu.', ['čija :: čija,čiji,koji'], 'That is the author whose book started the debate. // … dessen Buch … // Kitabı tartışmayı başlatan yazar bu.'),
      Z('affix_exercise', 'prevodiv → ne___ost', ['prevodiv :: prevodiv,prevod,preveden'], 'untranslatability: neprevodivost. // Unübersetzbarkeit. // çevrilemezlik.', { i: I3.aff }),
      C('correct_sentence_selection', 'Which is formally correct? // Was ist formell korrekt? // Hangisi resmî olarak doğru?', ['Čovjek kojeg sam vidio bio je lingvista.', 'Čovjek što sam ga vidio bio je lingvista.', 'Čovjek čiji sam vidio bio je lingvista.'], 0),
      C('reverse_translation', '“inner speech”', ['unutrašnji govor', 'jezički relativizam', 'svijest'], 0),
    ],
  },
};
