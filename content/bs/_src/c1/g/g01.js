// C1 grammar topics (chapters 1–5): nominalisation, academic-style, reported-speech-academic, hedging,
// administrative-style, passive-se-formal, stylistic-devices, imperfect, literary-style
const { C, Z, I, O, M, K } = require('../x');
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';
const BEST = 'Which sentence fits the register best? // Welcher Satz passt am besten zum Register? // Hangi cümle üsluba en uygun?';

module.exports = [
  {
    id: 'bs-g-nominalisation', level: 'C1', cat: 'style',
    t: 'Nominalisation: provođenje istraživanja, utvrđivanje uzroka // Nominalisierung // İsimleştirme',
    e: [
      '**Nominalisation** turns a verb (an action) into a noun, usually a verbal noun in *-nje/-enje/-anje* or a noun in *-ija, -ba, -ak*, and attaches the participants in the **genitive**:\n\n| verbal | nominal |\n|---|---|\n| *provodimo istraživanje* | *provođenje istraživanja* |\n| *utvrdili su uzroke* | *utvrđivanje uzroka* |\n| *grad obnavlja most* | *obnova mosta* |\n| *analizirali smo podatke* | *analiza podataka* |\n\n**Why?** Nominal style is compact, impersonal and abstract, which suits titles, aims, summaries, laws and reports: *Cilj rada je utvrđivanje uzroka …*. The agent can disappear or be added with *od strane* (bureaucratic) or better with an instrumental / *koje je proveo …*.\n\n**Typical frames:** *vršiti/izvršiti* + noun (*izvršiti analizu*), *doći do* + gen. (*došlo je do povećanja*), *u cilju* + gen., *u svrhu* + gen., *nakon/prilikom/tokom* + gen. (*prilikom provođenja ankete*).\n\n**Limits:** more than three genitives in a row (*analiza utvrđivanja uzroka smanjenja broja učenika*) is hard to read. Break the chain with a verb or a relative clause. *Od strane* is widely criticised as a calque; prefer an active verb when possible.',
      'Die **Nominalisierung** macht aus einem Verb ein Nomen (meist Verbalnomen auf *-nje/-enje/-anje* oder Nomen auf *-ija, -ba, -ak*) und schließt die Beteiligten im **Genitiv** an: *provođenje istraživanja, utvrđivanje uzroka, obnova mosta*. Sie ist knapp und unpersönlich – passend für Titel, Ziele, Zusammenfassungen, Gesetze und Berichte. Typische Rahmen: *izvršiti analizu, došlo je do povećanja, u cilju, prilikom* + Genitiv. Grenzen: mehr als drei Genitive hintereinander sind schwer lesbar; *od strane* gilt als Lehnübersetzung – besser aktiv formulieren.',
      '**İsimleştirme**, bir fiili isme (çoğunlukla *-nje/-enje/-anje* eylem adı ya da *-ija, -ba, -ak* isim) dönüştürür ve katılanları **-in hâli** ile bağlar: *provođenje istraživanja, utvrđivanje uzroka, obnova mosta*. Kısa ve kişisizdir; başlık, amaç, özet, kanun ve raporlara uygundur. Tipik kalıplar: *izvršiti analizu, došlo je do povećanja, u cilju, prilikom* + -in hâli. Sınırlar: arka arkaya üçten fazla -in hâli zor okunur; *od strane* çeviri kalıbı sayılır, mümkünse etken fiil kullanın.',
    ],
    rules: [
      ['Verb → noun + genitive // Verb → Nomen + Genitiv // Fiil → isim + -in hâli', 'The object of the verb becomes a genitive: obnoviti most → obnova mosta. // Das Objekt wird Genitiv. // Fiilin nesnesi -in hâline geçer.', [['Obnova mosta trajala je tri godine.', 'The renovation of the bridge took three years. // Die Renovierung der Brücke dauerte drei Jahre. // Köprünün yenilenmesi üç yıl sürdü.']]],
      ['doći do + genitive // doći do + Genitiv // doći do + -in hâli', 'Neutral, impersonal way to report change: došlo je do povećanja/pada/zastoja. // Unpersönlich: es kam zu … // Kişisiz değişim bildirimi.', [['U prvom kvartalu došlo je do pada cijena.', 'In the first quarter prices fell. // Im ersten Quartal kam es zu einem Preisrückgang. // İlk çeyrekte fiyatlarda düşüş yaşandı.']]],
      ['Break long chains // Lange Ketten aufbrechen // Uzun zincirleri bölün', 'Use a verb or relative clause after two or three genitives. // Nach zwei, drei Genitiven Verb oder Relativsatz. // İki üç -in hâlinden sonra fiil ya da ilgi cümlesi kullanın.', [['Analiziramo zašto se smanjuje broj učenika.', 'We analyse why the number of pupils is decreasing. // Wir analysieren, warum die Schülerzahl sinkt. // Öğrenci sayısının neden azaldığını inceliyoruz.']]],
    ],
    mist: [
      ['Analiza od strane autora je pokazala …', 'Autorova analiza pokazala je … / Autor je analizom pokazao …', '“Od strane” is a heavy calque; use a possessive or an active verb. // „Od strane“ ist schwerfällig. // “Od strane” ağır bir çeviri kalıbıdır.'],
      ['Provođenje istraživanju je trajalo dugo.', 'Provođenje istraživanja trajalo je dugo.', 'The complement of a verbal noun is in the genitive. // Ergänzung im Genitiv. // Eylem adının tümleci -in hâlindedir.'],
    ],
    x: [
      I('sentence_transformation', 'Nominal style: “Općina je obnovila školu.” → Obnovu … // Nominalstil: // İsim üslubu:', 'Obnovu škole izvršila je općina.|Obnovu škole provela je općina.'),
      C('correct_sentence_selection', WHICH, ['Nakon provođenja ankete uslijedili su intervjui.', 'Nakon provođenje ankete uslijedili su intervjui.', 'Nakon provođenju ankete uslijedili su intervjui.'], 0),
      I('sentence_transformation', 'Plain style: “Došlo je do povećanja broja korisnika.” → Broj korisnika … // Einfach: // Sade:', 'Broj korisnika se povećao.|Broj korisnika je porastao.'),
    ],
    rel: ['bs-g-nominal-style', 'bs-g-verbal-nouns-advanced', 'bs-g-academic-style', 'bs-g-legal-style'],
  },
  {
    id: 'bs-g-academic-style', level: 'C1', cat: 'style',
    t: 'Academic style: the impersonal voice (smatra se, pokazano je, valja istaći) // Wissenschaftsstil: die unpersönliche Stimme // Akademik üslup: kişisiz ses',
    e: [
      'Academic Bosnian foregrounds **results and reasoning** rather than the researcher. Main tools:\n\n1. **se-passive / impersonal se**: *U radu se analizira …, Smatra se da …, Pretpostavlja se da …*\n2. **biti-passive** with the neuter participle: *Pokazano je / Utvrđeno je / Dokazano je da …*\n3. **modal impersonals**: *Valja istaći, Potrebno je naglasiti, Treba imati u vidu, Nameće se pitanje …*\n4. **author’s plural** (*autorski plural*): *U radu smo pokazali …* – accepted in many disciplines.\n5. **first person singular** (*U ovom radu tvrdim …*) – common in humanities essays and personal positions.\n\n**Structure of a paper:** *uvod* (context, aim, research question), *teorijski okvir*, *metodologija*, *rezultati*, *diskusija*, *zaključak*, *literatura*. Each part has typical phrases: *Cilj rada je …*, *Istraživanje je provedeno …*, *Rezultati pokazuju/ukazuju na …*, *Zaključuje se …*.\n\n**Consistency** matters more than the choice itself: don’t switch between *ja*, *mi* and impersonal forms within one section.',
      'Wissenschaftliches Bosnisch stellt **Ergebnisse** in den Vordergrund: se-Passiv (*U radu se analizira …, Smatra se da …*), biti-Passiv (*Pokazano je da …*), modale Formeln (*Valja istaći, Potrebno je naglasiti*), Autoren-Plural (*pokazali smo*) oder in Geisteswissenschaften „ich“. Aufbau: Einleitung, Theorie, Methode, Ergebnisse, Diskussion, Schluss, Literatur – mit typischen Wendungen. Wichtig ist Einheitlichkeit.',
      'Akademik Boşnakça araştırmacıdan çok **sonuçları** öne çıkarır: se-edilgen (*U radu se analizira …, Smatra se da …*), biti-edilgen (*Pokazano je da …*), kipsel kalıplar (*Valja istaći, Potrebno je naglasiti*), yazar çoğulu (*pokazali smo*) ya da beşerî bilimlerde “ben”. Yapı: giriş, kuram, yöntem, bulgular, tartışma, sonuç, kaynakça. Önemli olan tutarlılıktır.',
    ],
    rules: [
      ['se-passive // se-Passiv // se-edilgen', 'U radu se + verb in 3rd person, agreeing with the subject. // Verb kongruiert mit dem Subjekt. // Fiil özneyle uyumludur.', [['U radu se analiziraju udžbenici iz tri predmeta.', 'The paper analyses textbooks from three subjects. // In der Arbeit werden Lehrbücher aus drei Fächern analysiert. // Makalede üç dersin ders kitapları incelenmektedir.']]],
      ['biti-passive, neuter // biti-Passiv, Neutrum // biti-edilgen, nötr', 'Pokazano je / Utvrđeno je da … // Es wurde gezeigt, dass … // … gösterilmiştir.', [['Utvrđeno je da se rezultati ne razlikuju po spolu.', 'It was established that the results do not differ by sex. // Es wurde festgestellt, dass … // Sonuçların cinsiyete göre farklılaşmadığı tespit edilmiştir.']]],
      ['Modal impersonals // Modale Formeln // Kipsel kalıplar', 'Valja istaći / Potrebno je naglasiti / Treba imati u vidu + da … // … ist hervorzuheben // … belirtmek gerekir', [['Treba imati u vidu da je uzorak mali.', 'It should be borne in mind that the sample is small. // Zu bedenken ist, dass die Stichprobe klein ist. // Örneklemin küçük olduğu göz önünde bulundurulmalıdır.']]],
    ],
    mist: [
      ['U radu se analizira tri romana.', 'U radu se analiziraju tri romana.', 'With tri/četiri the verb is normally plural. // Mit tri/četiri meist Plural. // tri/četiri ile fiil genellikle çoğuldur.'],
      ['Ja smo pokazali …', 'Pokazali smo … / Pokazala sam …', 'Do not mix ja and the author’s plural. // Nicht mischen. // Karıştırmayın.'],
    ],
    x: [
      I('sentence_transformation', 'Impersonal: “Mislimo da je metoda pouzdana.” → Smatra se … // Unpersönlich: // Kişisiz:', 'Smatra se da je metoda pouzdana.'),
      C('correct_sentence_selection', BEST, ['Potrebno je naglasiti da su rezultati preliminarni.', 'Moram reći da su rezultati onako, preliminarni.', 'Rezultati su, bre, preliminarni.'], 0),
      O('sentence_ordering', 'Order the parts of a paper. // Ordne die Teile einer Arbeit. // Makalenin bölümlerini sıralayın.', 'uvod || metodologija || rezultati || diskusija || zaključak'),
    ],
    rel: ['bs-g-academic-style-intro', 'bs-g-nominalisation', 'bs-g-hedging', 'bs-g-passive-biti', 'bs-g-impersonal-se'],
  },
  {
    id: 'bs-g-reported-speech-academic', level: 'C1', cat: 'syntax',
    t: 'Reporting sources: prema autoru, kako navodi, autorica ističe // Quellen wiedergeben // Kaynak aktarma',
    e: [
      'When you report what others have written, the **reporting verb** shows your stance:\n\n| stance | verbs |\n|---|---|\n| neutral | *navodi, kaže, piše, opisuje, iznosi, objašnjava* |\n| the writer accepts it | *pokazuje, dokazuje, ističe, naglašava, utvrđuje* |\n| distance / doubt | *tvrdi, smatra, misli, pretpostavlja, navodno* |\n| disagreement | *osporava, odbacuje, kritikuje* |\n\n**Frames:** *Prema X-u* (dat.), *Prema mišljenju X-a* (gen.), *Kako navodi X*, *Po riječima X-a*, *X ističe da …*, *U X-ovom radu (2020) navodi se da …*.\n\n**Tense:** after *da* keep the original tense; Bosnian does not shift tenses as English does: *Autor je napisao da je problem ozbiljan.*\n\n**Quotation vs. paraphrase:** a direct quotation goes in „…“ with a page reference; a paraphrase is in your own words but still needs the source. Never present an invented quotation as real.',
      'Das **redeeinleitende Verb** zeigt die Haltung: neutral *navodi, kaže, opisuje*; zustimmend *pokazuje, ističe, naglašava*; distanziert *tvrdi, smatra, navodno*; ablehnend *osporava, odbacuje*. Rahmen: *Prema X-u, Prema mišljenju X-a, Kako navodi X, Po riječima X-a*. Nach *da* bleibt die Zeit wie im Original (keine Zeitverschiebung). Zitat in „…“ mit Seitenangabe; Paraphrase auch mit Quelle. Nie erfundene Zitate als echt ausgeben.',
      '**Aktarma fiili** tutumu gösterir: tarafsız *navodi, kaže, opisuje*; onaylayan *pokazuje, ističe, naglašava*; mesafeli *tvrdi, smatra, navodno*; karşı çıkan *osporava, odbacuje*. Kalıplar: *Prema X-u, Prema mišljenju X-a, Kako navodi X, Po riječima X-a*. *da*’dan sonra zaman aynı kalır. Doğrudan alıntı „…“ içinde ve sayfa numarasıyla; başka sözcüklerle aktarımda da kaynak gerekir. Uydurma alıntıyı gerçekmiş gibi sunmayın.',
    ],
    rules: [
      ['Prema + dative // Prema + Dativ // Prema + yönelme hâli', 'Prema autorici, Prema Andriću … // laut … // … göre', [['Prema autorici, reforma nije postigla ciljeve.', 'According to the author, the reform did not reach its goals. // Laut der Autorin hat die Reform ihre Ziele verfehlt. // Yazara göre reform hedeflerine ulaşmadı.']]],
      ['Stance verbs // Haltungsverben // Tutum fiilleri', 'tvrdi (distance) vs. pokazuje (acceptance) // tvrdi (Distanz) vs. pokazuje (Zustimmung) // tvrdi (mesafe) – pokazuje (kabul)', [['Autor tvrdi da je čitanje u krizi, ali to ne potkrepljuje podacima.', 'The author claims reading is in crisis but does not back it up with data. // Der Autor behauptet …, belegt es aber nicht. // Yazar okumanın krizde olduğunu iddia ediyor ama verilerle desteklemiyor.']]],
      ['No tense shift // Keine Zeitverschiebung // Zaman kayması yok', 'Rekla je da je umorna = She said she was tired. // Sie sagte, sie sei müde. // Yorgun olduğunu söyledi.', [['Autor je naveo da podaci nisu potpuni.', 'The author stated that the data were not complete. // Der Autor gab an, die Daten seien unvollständig. // Yazar verilerin eksik olduğunu belirtti.']]],
    ],
    mist: [
      ['Prema autora, …', 'Prema autoru, …', 'Prema takes the dative. // Prema + Dativ. // Prema yönelme hâli alır.'],
      ['Autor dokazuje da … (for an unproven opinion)', 'Autor tvrdi / smatra da …', 'Dokazuje means the claim is proven. // dokazuje = bewiesen. // dokazuje kanıtlanmış demektir.'],
    ],
    x: [
      C('case_selection', 'Prema ___ (Selimović), šutnja nije nevinost.', ['Selimoviću', 'Selimovića', 'Selimovićem'], 0),
      C('correct_sentence_selection', 'Which verb shows that the writer doubts the claim? // Welches Verb zeigt Zweifel? // Hangi fiil şüpheyi gösterir?', ['Autor tvrdi da je to jedini uzrok.', 'Autor pokazuje da je to jedini uzrok.', 'Autor utvrđuje da je to jedini uzrok.'], 0),
      I('sentence_transformation', 'Report: Hodžić: “Uzorak je premali.” → Kako navodi … // Gib wieder: // Aktarın:', 'Kako navodi Hodžić, uzorak je premali.'),
    ],
    rel: ['bs-g-reported-speech-advanced', 'bs-g-hedging', 'bs-g-academic-style'],
  },
  {
    id: 'bs-g-hedging', level: 'C1', cat: 'style',
    t: 'Hedging: čini se, moglo bi se reći, u izvjesnoj mjeri // Abschwächen (Hedging) // Yumuşatma (ihtiyatlı dil)',
    e: [
      '**Hedging** adjusts the strength of a claim to the evidence. It is expected in academic writing, reports and diplomacy.\n\n| tool | examples |\n|---|---|\n| conditional | *moglo bi se reći, rekla bih, bilo bi preuranjeno tvrditi* |\n| impersonal verbs | *čini se, izgleda, pokazuje se, ispostavlja se* |\n| adverbs | *vjerovatno, možda, donekle, uglavnom, po svemu sudeći, relativno* |\n| limiting phrases | *u izvjesnoj mjeri, barem u ovom uzorku, koliko je poznato* |\n| verbs of indication | *ukazuje na, upućuje na, sugeriše* (instead of *dokazuje*) |\n| litotes / double negation | *nije nevažno, nije isključeno, ne bi se moglo isključiti* |\n\n**Strength scale:** *dokazuje* > *pokazuje* > *ukazuje na* > *upućuje na* > *sugeriše* > *moglo bi se pretpostaviti*.\n\n**Too much hedging** (*možda bi se moglo reći da bi možda …*) sounds evasive. Hedge the uncertain claim, not the whole text.',
      '**Hedging** passt die Stärke einer Aussage an die Beweislage an: Konditional (*moglo bi se reći*), unpersönliche Verben (*čini se, izgleda*), Adverbien (*vjerovatno, donekle, uglavnom*), einschränkende Wendungen (*u izvjesnoj mjeri, barem u ovom uzorku*), Indikationsverben (*ukazuje na, upućuje na* statt *dokazuje*), doppelte Verneinung (*nije isključeno*). Skala: *dokazuje > pokazuje > ukazuje na > sugeriše*. Zu viel wirkt ausweichend.',
      '**Yumuşatma**, iddianın gücünü kanıta göre ayarlar: şart kipi (*moglo bi se reći*), kişisiz fiiller (*čini se, izgleda*), zarflar (*vjerovatno, donekle, uglavnom*), sınırlayıcı ifadeler (*u izvjesnoj mjeri, barem u ovom uzorku*), işaret fiilleri (*dokazuje* yerine *ukazuje na, upućuje na*), çift olumsuz (*nije isključeno*). Ölçek: *dokazuje > pokazuje > ukazuje na > sugeriše*. Fazlası kaçamak görünür.',
    ],
    rules: [
      ['Weaker verbs // Schwächere Verben // Daha zayıf fiiller', 'ukazuje na / upućuje na + accusative // + Akkusativ // + belirtme hâli', [['Rezultati ukazuju na vezu između sna i pamćenja.', 'The results point to a link between sleep and memory. // Die Ergebnisse deuten auf einen Zusammenhang hin. // Sonuçlar uyku ile hafıza arasında bir bağa işaret ediyor.']]],
      ['Conditional // Konditional // Şart kipi', 'Bilo bi preuranjeno tvrditi da … // Es wäre verfrüht zu behaupten … // … iddia etmek erken olur.', [['Bilo bi preuranjeno tvrditi da je problem riješen.', 'It would be premature to claim the problem is solved. // Es wäre verfrüht zu behaupten, das Problem sei gelöst. // Sorunun çözüldüğünü iddia etmek erken olur.']]],
      ['Litotes // Litotes // Litotes', 'nije nevažno = it is quite important // nicht unwichtig // önemsiz değil', [['Nije isključeno da su ispitanici precijenili svoje znanje.', 'It is not impossible that respondents overestimated their knowledge. // Es ist nicht ausgeschlossen, dass … // Katılımcıların bilgilerini abartmış olmaları ihtimal dışı değil.']]],
    ],
    mist: [
      ['Rezultati dokazuju da možda postoji veza.', 'Rezultati upućuju na to da bi mogla postojati veza.', 'Do not combine a strong verb with a hedge. // Starkes Verb + Abschwächung passt nicht. // Güçlü fiil ile yumuşatma birleşmez.'],
      ['Ukazuje na to što …', 'Ukazuje na to da …', 'After na to use da for a statement. // Nach na to: da. // na to’dan sonra da.'],
    ],
    x: [
      K('word_categorization', [['strong // stark // güçlü', ['dokazuje', 'pokazuje']], ['hedged // abgeschwächt // yumuşatılmış', ['ukazuje na', 'sugeriše', 'čini se']]]),
      I('sentence_transformation', 'Hedge: “Mjera je uspjela.” → Čini se … // Abschwächen: // Yumuşatın:', 'Čini se da je mjera uspjela.|Čini se da je mjera donekle uspjela.'),
      C('correct_sentence_selection', WHICH, ['Podaci upućuju na to da bi se trend mogao nastaviti.', 'Podaci dokazuju da bi se trend možda mogao nastaviti.', 'Podaci upućuju na to što će se trend nastaviti.'], 0),
    ],
    rel: ['bs-g-academic-style', 'bs-g-reported-speech-academic', 'bs-g-conditional-polite', 'bs-g-diplomatic-language'],
  },
  {
    id: 'bs-g-administrative-style', level: 'C1', cat: 'style',
    t: 'Administrative style: Na osnovu člana …, shodno, rješavajući po zahtjevu // Verwaltungsstil // İdari üslup',
    e: [
      'Administrative texts (*rješenja, zahtjevi, žalbe, obavijesti, zapisnici*) are **formulaic** so that they are legally precise and recognisable.\n\n**Typical structure of a decision (rješenje):** issuing body and number → legal basis (*Na osnovu člana 14. stav 2. Zakona o …*) → *rješavajući po zahtjevu …, donosi* → **RJEŠENJE** → operative part (*dispozitiv*) in numbered points → *Obrazloženje* → *Pouka o pravnom lijeku* → signature and stamp.\n\n**Features:**\n- se-passive in the present: *Odobrava se, Odbija se, Nalaže se*\n- participles and verbal adverbs: *rješavajući, podnosilac zahtjeva, naprijed navedeno*\n- fixed connectors: *shodno (+ dat.), u skladu s, a u vezi s, s obzirom na, iz naprijed navedenog*\n- abbreviations: *čl. (član), st. (stav), tač. (tačka), br. (broj), tzv.*\n- ordinal numbers with a full stop: *člana 5., 3. 3. 2026. godine*\n\n**Letters from citizens** to authorities use *Vi/Vaš* with capital letters, a subject line (*Predmet:*), a clear request and *S poštovanjem*. When writing *to* citizens, plain language is increasingly recommended.',
      'Verwaltungstexte sind **formelhaft**. Aufbau eines Bescheids: Behörde und Nummer → Rechtsgrundlage (*Na osnovu člana …*) → *rješavajući po zahtjevu … donosi* → **RJEŠENJE** → Tenor in Punkten → *Obrazloženje* → *Pouka o pravnom lijeku* → Unterschrift. Merkmale: se-Passiv im Präsens (*Odobrava se*), Partizipien (*rješavajući, podnosilac*), feste Konnektoren (*shodno, u skladu s, a u vezi s*), Abkürzungen (*čl., st., tač.*), Ordinalzahlen mit Punkt. Briefe an Behörden: *Vi* groß, *Predmet:*, klare Bitte. An Bürger: zunehmend einfache Sprache.',
      'İdari metinler **kalıplıdır**. Kararın yapısı: makam ve sayı → hukuki dayanak (*Na osnovu člana …*) → *rješavajući po zahtjevu … donosi* → **RJEŠENJE** → maddeler hâlinde hüküm → *Obrazloženje* → *Pouka o pravnom lijeku* → imza. Özellikler: şimdiki zamanda se-edilgen (*Odobrava se*), ortaçlar (*rješavajući, podnosilac*), sabit bağlaçlar (*shodno, u skladu s, a u vezi s*), kısaltmalar (*čl., st., tač.*), noktalı sıra sayıları. Kurumlara mektupta *Vi* büyük harfle, *Predmet:*, açık talep. Vatandaşa yazarken giderek sade dil önerilir.',
    ],
    rules: [
      ['Legal basis first // Rechtsgrundlage zuerst // Önce hukuki dayanak', 'Na osnovu člana X. (stav Y.) + genitive of the law // + Genitiv des Gesetzes // + kanunun -in hâli', [['Na osnovu člana 7. Zakona o upravnom postupku donosi se sljedeće rješenje.', 'Pursuant to Article 7 of the Law on Administrative Procedure, the following decision is issued. // Gemäß Art. 7 des Verwaltungsverfahrensgesetzes … // İdari Usul Kanunu’nun 7. maddesine dayanarak …']]],
      ['shodno + dative // shodno + Dativ // shodno + yönelme hâli', 'shodno tome, shodno odredbama // demgemäß, gemäß den Bestimmungen // buna göre, hükümler uyarınca', [['Shodno odredbama Pravilnika, zahtjev se odbija.', 'In accordance with the provisions of the Rulebook, the application is rejected. // Gemäß den Bestimmungen der Verordnung … // Yönetmelik hükümleri uyarınca başvuru reddedilir.']]],
    ],
    mist: [
      ['Na osnovu član 5. …', 'Na osnovu člana 5. …', 'Na osnovu + genitive. // + Genitiv. // + -in hâli.'],
      ['Shodno odredbi', 'Shodno odredbama / Shodno odredbi člana 5.', 'Specify which provision. // Die Bestimmung angeben. // Hükmü belirtin.'],
    ],
    x: [
      C('correct_sentence_selection', WHICH, ['Na osnovu člana 12. stav 1. Odluke donosi se rješenje.', 'Na osnovu član 12. stav 1. Odluke donosi se rješenje.', 'Na osnovu članu 12. stav 1. Odluke donosi se rješenje.'], 0),
      O('sentence_ordering', 'Order the parts of a decision. // Ordne die Teile eines Bescheids. // Kararın bölümlerini sıralayın.', 'pravni osnov || dispozitiv || obrazloženje || pouka o pravnom lijeku'),
      Z('fill_blank', '___ navedenom, odlučeno je kao u dispozitivu.', ['Shodno :: Shodno,Uprkos,Umjesto'], 'In view of the above, it was decided as in the operative part. // Demgemäß … // Yukarıdakiler doğrultusunda …'),
    ],
    rel: ['bs-g-formal-register', 'bs-g-passive-se-formal', 'bs-g-legal-style', 'bs-g-nominalisation'],
  },
  {
    id: 'bs-g-passive-se-formal', level: 'C1', cat: 'verbs',
    t: 'The formal se-passive: Odobrava se, Odbija se, Nalaže se // Das formelle se-Passiv // Resmî se-edilgen',
    e: [
      'In official decisions, regulations and minutes, the **se-passive in the present tense** states what is decided, regardless of who does it:\n\n- *Zahtjev se odobrava.* (The application is approved.)\n- *Odbija se zahtjev …* (rejected on the merits)\n- *Odbacuje se žalba kao neblagovremena.* (dismissed on formal grounds: late, incomplete, no standing)\n- *Uvažava se žalba i poništava rješenje.* (the appeal is upheld)\n- *Nalaže se investitoru da …* (dative + *da*)\n- *Obavezuje se korisnik da …* (accusative + *da*)\n\n**Agreement:** the verb agrees with the grammatical subject: *Odobravaju se dva zahtjeva; Usvaja se zapisnik.*\n**Word order:** in the operative part the verb often comes first for emphasis: *Odobrava se …*.\n**In regulations:** *Ovim pravilnikom propisuju se uslovi …* (instrumental of the instrument).\n**Contrast with biti-passive:** *Zahtjev je odobren* reports a result; *Zahtjev se odobrava* performs the decision.',
      'In Bescheiden und Vorschriften drückt das **se-Passiv im Präsens** die Entscheidung aus: *Zahtjev se odobrava; Odbija se* (in der Sache); *Odbacuje se* (aus formalen Gründen); *Uvažava se žalba; Nalaže se* + Dativ + *da*; *Obavezuje se* + Akkusativ + *da*. Kongruenz mit dem Subjekt (*Odobravaju se dva zahtjeva*). In Vorschriften: *Ovim pravilnikom propisuju se …*. *Zahtjev je odobren* berichtet ein Ergebnis, *Zahtjev se odobrava* vollzieht die Entscheidung.',
      'Resmî kararlarda **şimdiki zaman se-edilgen** kararı bildirir: *Zahtjev se odobrava; Odbija se* (esastan); *Odbacuje se* (şekil yönünden); *Uvažava se žalba; Nalaže se* + yönelme + *da*; *Obavezuje se* + belirtme + *da*. Fiil özneyle uyumlu (*Odobravaju se dva zahtjeva*). Mevzuatta: *Ovim pravilnikom propisuju se …*. *Zahtjev je odobren* sonucu bildirir, *Zahtjev se odobrava* kararı verir.',
    ],
    rules: [
      ['Odbija se vs. Odbacuje se // Odbija se vs. Odbacuje se // Odbija se – Odbacuje se', 'odbiti = reject on the merits; odbaciti = dismiss on formal grounds // in der Sache vs. formal // esastan – şekil yönünden', [['Žalba se odbacuje jer je izjavljena nakon isteka roka.', 'The appeal is dismissed because it was lodged after the deadline. // Die Berufung wird verworfen, da verspätet. // İtiraz süre dolduktan sonra yapıldığı için reddedilir.']]],
      ['Nalaže se + dative + da // Nalaže se + Dativ + da // Nalaže se + yönelme + da', 'The person ordered is in the dative. // Die verpflichtete Person im Dativ. // Emredilen kişi yönelme hâlinde.', [['Vlasniku se nalaže da u roku od osam dana ukloni otpad.', 'The owner is ordered to remove the waste within eight days. // Dem Eigentümer wird aufgegeben, den Abfall binnen acht Tagen zu entfernen. // Sahibine atıkları sekiz gün içinde kaldırması emredilir.']]],
    ],
    mist: [
      ['Odobrava se dva zahtjeva.', 'Odobravaju se dva zahtjeva.', 'Plural subject → plural verb. // Pluralsubjekt. // Çoğul özne.'],
      ['Nalaže se vlasnika da …', 'Nalaže se vlasniku da …', 'Nalagati takes the dative. // + Dativ. // + yönelme hâli.'],
    ],
    x: [
      C('case_selection', 'Nalaže se ___ (investitor) da ukloni objekat.', ['investitoru', 'investitora', 'investitorom'], 0),
      Z('verb_conjugation', '___ se zapisnik s prethodne sjednice.', ['Usvaja :: Usvaja,Usvajaju,Usvajamo'], 'The minutes of the previous session are adopted. // Das Protokoll wird angenommen. // Önceki oturumun tutanağı kabul edilir.'),
      C('correct_sentence_selection', 'Which sentence is about a late appeal? // Welcher Satz betrifft eine verspätete Berufung? // Hangi cümle geç yapılan itirazla ilgili?', ['Žalba se odbacuje kao neblagovremena.', 'Žalba se uvažava.', 'Zahtjev se odobrava.'], 0),
    ],
    rel: ['bs-g-passive-se', 'bs-g-administrative-style', 'bs-g-passive-biti', 'bs-g-impersonal-se'],
  },
  {
    id: 'bs-g-stylistic-devices', level: 'C1', cat: 'style',
    t: 'Stylistic devices: metaphor, hyperbole, irony, rhetorical question, anaphora // Stilmittel // Üslup araçları',
    e: [
      'C1 learners should **recognise, name and use** the main stylistic devices (*stilska sredstva, stilske figure*):\n\n| device | Bosnian term | example |\n|---|---|---|\n| metaphor | *metafora* | *Grad je košnica.* |\n| simile | *poređenje* | *tih kao bunar* |\n| epithet | *epitet* | *gorki dani* |\n| personification | *personifikacija* | *Rijeka pamti.* |\n| hyperbole | *hiperbola* | *Čekali smo vječnost.* |\n| litotes | *litota* | *Nije loše.* (= quite good) |\n| irony | *ironija* | *Baš lijepo – opet kasni.* |\n| rhetorical question | *retoričko pitanje* | *Zar nije očito?* |\n| anaphora | *anafora* | *Ne treba nam … Ne treba nam … Treba nam …* |\n| gradation | *gradacija* | *Došli su, vidjeli, ostali.* |\n| antithesis | *antiteza* | *Malo riječi, mnogo djela.* |\n| metonymy | *metonimija* | *Sarajevo je odlučilo* (= the city authorities) |\n\n**Function, not decoration:** in journalism and speeches devices persuade; in literature they create images and ambiguity; in academic and administrative texts they are mostly avoided. Analysing a text means naming the device **and** its effect: *Anafora pojačava hitnost poziva.*',
      'C1: die wichtigsten **Stilmittel** erkennen, benennen und verwenden: Metapher (*Grad je košnica*), Vergleich (*tih kao bunar*), Epitheton, Personifikation (*Rijeka pamti*), Hyperbel, Litotes (*Nije loše*), Ironie, rhetorische Frage, Anapher, Gradation, Antithese, Metonymie (*Sarajevo je odlučilo*). In Journalismus und Reden überzeugen sie, in der Literatur erzeugen sie Bilder, in Wissenschafts- und Amtstexten werden sie gemieden. Analyse: Mittel **und** Wirkung benennen.',
      'C1: başlıca **üslup araçlarını** tanıyın, adlandırın ve kullanın: metafor (*Grad je košnica*), benzetme (*tih kao bunar*), sıfat, kişileştirme (*Rijeka pamti*), abartma, litotes (*Nije loše*), ironi, retorik soru, anafora, derecelendirme, karşıtlık, düzdeğişmece (*Sarajevo je odlučilo*). Gazetecilik ve konuşmalarda ikna eder, edebiyatta imge yaratır, akademik ve resmî metinlerde kaçınılır. Çözümleme: aracı **ve** etkisini adlandırın.',
    ],
    rules: [
      ['Anaphora and gradation // Anapher und Gradation // Anafora ve derecelendirme', 'Repetition at the start; rising intensity. // Wiederholung am Anfang; Steigerung. // Başta tekrar; artan yoğunluk.', [['Ne treba nam još obećanja, ne treba nam još sastanaka – treba nam rješenje.', 'We don’t need more promises, we don’t need more meetings – we need a solution. // Wir brauchen keine weiteren Versprechen, keine weiteren Sitzungen – wir brauchen eine Lösung. // Daha fazla vaade, daha fazla toplantıya değil – bir çözüme ihtiyacımız var.']]],
      ['Irony and litotes // Ironie und Litotes // İroni ve litotes', 'Meaning opposite to or weaker than the words. // Gegenteil oder Untertreibung. // Sözün tersi ya da hafifletilmişi.', [['Nije baš da se nismo trudili.', 'It’s not exactly as if we hadn’t tried. // Es ist nicht so, als hätten wir uns nicht bemüht. // Uğraşmadık değil hani.']]],
    ],
    mist: [
      ['Using hyperbole in a news report: „Hiljade su čekale vječnost.“', 'Oko dvjesto ljudi čekalo je više od sat vremena.', 'News needs precise, checkable facts. // Nachrichten brauchen genaue Fakten. // Haberde kesin bilgi gerekir.'],
      ['Calling every comparison a metaphor', 'kao/poput → poređenje; without kao → metafora', 'Similes use kao/poput. // Vergleich mit kao. // Benzetmede kao/poput var.'],
    ],
    x: [
      M('definition_matching', [['Rijeka pamti sve.', 'personifikacija'], ['Čekali smo vječnost.', 'hiperbola'], ['Grad je košnica.', 'metafora'], ['Nije loše.', 'litota']], { i: 'Match the example with the device. // Ordne das Beispiel dem Stilmittel zu. // Örneği üslup aracıyla eşleştirin.' }),
      C('correct_sentence_selection', 'Which example is a simile? // Welches Beispiel ist ein Vergleich? // Hangisi benzetme?', ['Tiha je kao bunar.', 'Tišina je bunar.', 'Tišina pamti.'], 0),
      C('main_idea', 'Effect of the anaphora in “Ne treba nam … ne treba nam … treba nam …”? // Wirkung der Anapher? // Anaforanın etkisi?', ['it builds urgency towards the final demand // steigert die Dringlichkeit // son talebe doğru aciliyet yaratır', 'it makes the text neutral // neutralisiert // metni tarafsızlaştırır', 'it hides the speaker // versteckt den Sprecher // konuşmacıyı gizler'], 0),
    ],
    rel: ['bs-g-persuasive-language', 'bs-g-wordplay', 'bs-g-rhetoric', 'bs-g-poetic-language', 'bs-g-register-styles'],
  },
  {
    id: 'bs-g-imperfect', level: 'C1', cat: 'verbs',
    t: 'The imperfect: pisaše, bijaše, govorahu // Das Imperfekt // İmperfekt (geçmiş süreklilik)',
    e: [
      'The **imperfect** (*imperfekat*) is a simple past tense of **imperfective** verbs. It describes a **background, ongoing or repeated** action in the past. Today it is **literary or archaic**; in speech the perfekat replaces it. At C1 you should read it with ease and use it for stylistic effect.\n\n**Endings** (stem + -ija-/-a- forms):\n\n| | pisati | govoriti | biti |\n|---|---|---|---|\n| ja | *pisah* | *govorah* | *bijah* |\n| ti | *pisaše* | *govoraše* | *bijaše* |\n| on/ona | *pisaše* | *govoraše* | *bijaše* |\n| mi | *pisasmo* | *govorasmo* | *bijasmo* |\n| vi | *pisaste* | *govoraste* | *bijaste* |\n| oni | *pisahu* | *govorahu* | *bijahu* |\n\nVerbs in *-iti/-jeti* often have *-ijah-/-jah-*: *nosijah, vidijaše/viđaše* (variants exist).\n\n**Imperfect vs. aorist:** the aorist (perfective: *reče, dođe, nestade*) moves events forward; the imperfect sets the scene: *Kiša padaše, a onda odjednom grunu grom.*\n\n**Pluperfect with bijah:** *bijaše otišao* = had gone (literary pluperfect).',
      'Das **Imperfekt** ist eine einfache Vergangenheit **imperfektiver** Verben für **Hintergrund, Dauer, Wiederholung**; heute literarisch/archaisch. Endungen: *pisah, pisaše, pisaše, pisasmo, pisaste, pisahu*; *bijah, bijaše … bijahu*. Verben auf *-iti/-jeti* oft mit *-ijah-*. Aorist (perfektiv) treibt die Handlung, Imperfekt malt den Hintergrund: *Kiša padaše, a onda grunu grom.* Literarisches Plusquamperfekt: *bijaše otišao*.',
      '**İmperfekt**, **tamamlanmamış** fiillerin **arka plan, süreklilik, tekrar** bildiren basit geçmiş zamanıdır; bugün edebî/eskidir. Ekler: *pisah, pisaše, pisaše, pisasmo, pisaste, pisahu*; *bijah, bijaše … bijahu*. *-iti/-jeti* fiillerinde çoğu zaman *-ijah-*. Aorist (tamamlanmış) olayı ilerletir, imperfekt arka planı çizer: *Kiša padaše, a onda grunu grom.* Edebî pluskvamperfekt: *bijaše otišao*.',
    ],
    rules: [
      ['Background vs. event // Hintergrund vs. Ereignis // Arka plan – olay', 'Imperfect for the scene, aorist for the sudden event. // Imperfekt für die Szene, Aorist für das Ereignis. // Sahne için imperfekt, ani olay için aorist.', [['Starac sjeđaše pred kućom kad se pojavi konjanik.', 'The old man was sitting in front of the house when a rider appeared. // Der Alte saß vor dem Haus, als ein Reiter erschien. // Yaşlı adam evin önünde oturuyordu ki bir atlı belirdi.']]],
      ['bijah + participle // bijah + Partizip // bijah + ortaç', 'Literary pluperfect. // Literarisches Plusquamperfekt. // Edebî pluskvamperfekt.', [['Kad stigoše, karavan bijaše već otišao.', 'When they arrived, the caravan had already left. // Als sie ankamen, war die Karawane schon fort. // Vardıklarında kervan çoktan gitmişti.']]],
    ],
    mist: [
      ['Imperfect of a perfective verb: *dođaše*', 'dolažaše (imperfective) / dođe (aorist)', 'The imperfect is formed from imperfective verbs. // Imperfekt nur von imperfektiven Verben. // İmperfekt tamamlanmamış fiillerden yapılır.'],
      ['Using the imperfect in an e-mail: *Juče pisah izvještaj.*', 'Juče sam pisao izvještaj.', 'In modern everyday texts use the perfekat. // Im Alltag Perfekt. // Gündelik metinde perfekat.'],
    ],
    x: [
      Z('verb_conjugation', 'Djeca se ___ (igrati, imperfect 3pl) na obali.', ['igrahu :: igrahu,igraše,odigraše'], 'The children were playing on the shore. // Die Kinder spielten am Ufer. // Çocuklar kıyıda oynuyordu.'),
      C('tense_selection', 'Which form is imperfect? // Welche Form ist Imperfekt? // Hangisi imperfekt?', ['govoraše', 'reče', 'rekao je'], 0),
      I('sentence_transformation', 'Modern style: “Bijaše hladno i niko ne izlažaše.” → // Modern: // Çağdaş:', 'Bilo je hladno i niko nije izlazio.'),
    ],
    rel: ['bs-g-imperfect-recognition', 'bs-g-aorist', 'bs-g-narrative-tenses', 'bs-g-literary-style'],
  },
  {
    id: 'bs-g-literary-style', level: 'C1', cat: 'style',
    t: 'Literary style: archaisms, Turkisms, inversion, epithets // Literarischer Stil // Edebî üslup',
    e: [
      'The **literary register** (*književnoumjetnički stil*) is the freest functional style: it may combine all others. Features to recognise:\n\n- **Tenses:** aorist and imperfect (*reče, bijaše*), historical present.\n- **Archaisms:** *čeljade, pendžer, ćuprija, akšam, sevdah, dert, jabana*.\n- **Turkisms/orientalisms:** many are neutral (*čarapa, boja, jastuk*), others evoke old Bosnian town life (*avlija, sokak, ćepenak, mahala, kasaba, kahva*).\n- **Inversion:** *Tiha bijaše noć; Mlada je bila majka njegova.*\n- **Epithets and fixed epithets** from oral poetry (*bijela kula, sivi soko*).\n- **Free indirect speech** and interior monologue.\n- **Dialect and colloquial speech** in dialogue to characterise people.\n\n**Analysing literary style:** name the feature, give an example, explain its effect (*lokalni kolorit, arhaičnost, ritam, ironija, emocionalnost*). When writing literary pastiche, one or two markers per paragraph are enough.',
      'Der **literarische Stil** ist der freieste Funktionalstil. Merkmale: Aorist/Imperfekt, Archaismen (*čeljade, pendžer, akšam*), Turzismen – viele neutral (*čarapa, boja*), andere evozieren das alte bosnische Stadtleben (*avlija, sokak, mahala*), Inversion (*Tiha bijaše noć*), Epitheta aus der Volksdichtung (*bijela kula*), erlebte Rede, Dialekt im Dialog. Analyse: Merkmal, Beispiel, Wirkung (Lokalkolorit, Archaik, Rhythmus).',
      '**Edebî üslup** en serbest işlevsel üsluptur. Özellikler: aorist/imperfekt, arkaizmler (*čeljade, pendžer, akšam*), Türkçe alıntılar – çoğu tarafsız (*čarapa, boja*), bazıları eski Bosna kent hayatını çağrıştırır (*avlija, sokak, mahala*), devrik yapı (*Tiha bijaše noć*), halk şiirinden sabit sıfatlar (*bijela kula*), serbest dolaylı anlatım, diyalogda ağız. Çözümleme: özellik, örnek, etki (yerel renk, eskicilik, ritim).',
    ],
    rules: [
      ['Inversion // Inversion // Devrik yapı', 'Adjective or verb after the noun for poetic effect. // Nachstellung für poetische Wirkung. // Şiirsel etki için sıfat ya da fiil sona.', [['Duga bijaše zima te godine.', 'Long was the winter that year. // Lang war der Winter in jenem Jahr. // Uzundu o yılın kışı.']]],
      ['Marked vs. neutral Turkisms // Markierte vs. neutrale Turzismen // İşaretli – tarafsız alıntılar', 'akšam (marked) – veče (neutral); čarapa (neutral). // akšam markiert, čarapa neutral. // akšam işaretli, čarapa tarafsız.', [['Pred akšam se mahala utišala.', 'Towards dusk the neighbourhood fell quiet. // Gegen Abend wurde das Viertel still. // Akşama doğru mahalle sessizleşti.']]],
    ],
    mist: [
      ['Using archaisms in a formal e-mail', 'Use neutral words: prozor, veče, osoba', 'Archaisms are marked; outside literature they sound odd or ironic. // Außerhalb der Literatur wirken sie seltsam. // Edebiyat dışında tuhaf ya da ironik durur.'],
      ['Treating all Turkisms as archaic', 'Many (čarapa, boja, šećer) are neutral everyday words.', 'Check each word’s register. // Register prüfen. // Her sözcüğün üslubunu kontrol edin.'],
    ],
    x: [
      C('correct_sentence_selection', 'Which sentence is in literary style? // Welcher Satz ist literarisch? // Hangi cümle edebî üslupta?', ['Tiha bijaše noć nad kasabom.', 'Noć je bila tiha.', 'Bilo je tiho tokom noći prema izvještaju.'], 0),
      M('word_matching', [['pendžer', 'prozor'], ['akšam', 'veče'], ['avlija', 'dvorište'], ['ćuprija', 'most']], { i: 'Match the marked word with the neutral word. // Markiert ↔ neutral. // İşaretli ↔ tarafsız.' }),
      C('scenario_decision', 'You write a formal report. Which word do you use? // Formeller Bericht – welches Wort? // Resmî rapor – hangi sözcük?', ['dvorište', 'avlija', 'hajat'], 0),
    ],
    rel: ['bs-g-imperfect', 'bs-g-aorist', 'bs-g-poetic-language', 'bs-g-register-styles', 'bs-g-descriptive-style'],
  },
];
