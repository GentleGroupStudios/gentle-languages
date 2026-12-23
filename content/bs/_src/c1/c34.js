// C1 c34 Budućnost rada – Work of the future: hedged prediction, futur II. Economists, studies and people are invented; no real statistics.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Future-of-work vocabulary: remote work, freelancing, platform work, labour market, reskilling. // Wortschatz Zukunft der Arbeit. // Geleceğin işleri kelimeleri.',
    r: 'automatizacija umjetna-inteligencija prekvalifikacija cjelozivotno-ucenje nezaposlenost it-sektor honorar',
    v: [
      n('rad na daljinu', 'm', null, 'remote work // die Fernarbeit|Homeoffice // uzaktan çalışma'),
      n('frilenser', 'm', 'frilenseri', 'freelancer // der Freiberufler|Freelancer // serbest çalışan', { n: 'f. frilenserka; formal: samostalni saradnik. // f. frilenserka. // Kadın: frilenserka.' }),
      n('tržište rada', 'n', null, 'labour market // der Arbeitsmarkt // işgücü piyasası'),
      n('platformski rad', 'm', null, 'platform work (gig work) // die Plattformarbeit // platform işçiliği'),
      n('ugovor o djelu', 'm', 'ugovori o djelu', 'service contract (fixed-task contract) // der Werkvertrag // eser sözleşmesi'),
      n('digitalne vještine', 'f', null, 'digital skills (pl.) // digitale Kompetenzen // dijital beceriler', { n: 'Plural. // Plural. // Çoğul.' }),
      v('zastarjeti', 'verb', 'to become obsolete // veralten // eskimek|demode olmak'),
      n('radna sedmica', 'f', 'radne sedmice', 'working week // die Arbeitswoche // çalışma haftası'),
      n('socijalna sigurnost', 'f', null, 'social security // die soziale Sicherheit // sosyal güvenlik'),
    ],
    s: [
      s('Mnoge vještine koje danas učimo mogle bi za deset godina zastarjeti.', 'Many skills we learn today could become obsolete in ten years. // Viele Fähigkeiten könnten veralten. // Bugün öğrendiğimiz birçok beceri on yıl içinde eskiyebilir.', 'zastarjeti'),
      s('Frilenseri često rade na osnovu ugovora o djelu, bez plaćenog godišnjeg odmora.', 'Freelancers often work on service contracts without paid annual leave. // Freelancer arbeiten oft auf Werkvertrag … // Serbest çalışanlar çoğu zaman ücretli yıllık izin olmadan eser sözleşmesiyle çalışır.', 'ugovora o djelu'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['rad na daljinu', 'obavljanje posla izvan prostorija poslodavca'], ['platformski rad', 'poslovi koji se dobijaju preko aplikacija ili internet platformi'], ['honorar', 'naknada za obavljeni posao izvan radnog odnosa'], ['zastarjeti', 'postati neupotrebljiv ili prevaziđen']], { i: I3.def }),
      C('vocabulary_in_context', 'Kao ___, sama biram projekte, ali nemam stalnu platu.', ['frilenserka', 'socijalna sigurnost', 'radna sedmica'], 0),
      K('word_categorization', [['risks // Risiken // riskler', ['nezaposlenost', 'zastarjeti', 'nesigurni prihodi']], ['opportunities // Chancen // fırsatlar', ['rad na daljinu', 'prekvalifikacija', 'digitalne vještine']]]),
      C('synonym_selection', 'frilenser ≈ ?', ['samostalni saradnik', 'penzioner', 'pripravnik'], 0, { i: I3.syn }),
    ],
  },
  2: {
    i: 'Read an analytical article: jobs that will disappear – or change? // Lies: Berufe, die verschwinden – oder sich ändern? // Yok olacak – ya da değişecek – meslekler.',
    v: [
      n('rutinski zadatak', 'm', 'rutinski zadaci', 'routine task // die Routineaufgabe // rutin görev'),
      v('preoblikovati', 'verb', 'to reshape|transform // umgestalten // yeniden şekillendirmek'),
    ],
    rd: rd2('Koja zanimanja nestaju?', 'article',
      'Svakih nekoliko godina pojavi se nova lista zanimanja koja će „sigurno nestati“ zbog automatizacije i umjetne inteligencije. Takve liste privlače pažnju, ali ih treba čitati oprezno. Historija tehnologije pokazuje da nove mašine rijetko ukidaju cijela zanimanja preko noći; češće preoblikuju poslove, mijenjaju zadatke i stvaraju nova zanimanja koja ranije nismo mogli ni zamisliti.\n\nMnogi analitičari danas zato ne govore o zanimanjima, nego o zadacima. Rutinski zadaci, koji se mogu jasno opisati pravilima – unos podataka, jednostavno računovodstvo, standardni prijevodi, dio administrativnog rada – vjerovatno će u većoj mjeri biti automatizovani. Zadaci koji zahtijevaju složenu komunikaciju, empatiju, ručnu spretnost u nepredvidivom okruženju ili kreativno rješavanje problema za sada se teže automatizuju.\n\nTo, međutim, ne znači da su „kreativna“ zanimanja zaštićena, a „rutinska“ osuđena. Novi alati već pišu tekstove, prave slike i programiraju, iako uz greške i potrebu za ljudskom kontrolom. Moguće je da će se u mnogim profesijama razlika praviti između onih koji alate koriste i onih koji ih ne koriste, više nego između ljudi i mašina.\n\nZa zemlje poput Bosne i Hercegovine, s visokim iseljavanjem mladih i nedovoljnim ulaganjima u obrazovanje odraslih, ključno pitanje možda nije koliko će poslova nestati, nego hoće li ljudi imati priliku da se pravovremeno prekvalifikuju. Cjeloživotno učenje, koje se dugo smatralo luksuzom, moglo bi postati uslov ekonomskog opstanka.',
      [['ukinuti preko noći', 'to abolish overnight // über Nacht abschaffen // bir gecede kaldırmak'], ['spretnost', 'dexterity // die Geschicklichkeit // beceriklilik'], ['osuđen', 'doomed|condemned // verurteilt // mahkûm'], ['pravovremeno', 'in good time // rechtzeitig // zamanında'], ['opstanak', 'survival // das Überleben // varlığını sürdürme']],
      [
        qi('Šta je glavna teza teksta?', ['tehnologija češće preoblikuje poslove nego što ih ukida, pa je prekvalifikacija ključna', 'sva zanimanja nestaju za pet godina', 'umjetna inteligencija nema nikakav uticaj'], 0),
        qs('Koji zadaci će se, prema tekstu, vjerovatno više automatizovati?', ['rutinski zadaci koji se mogu opisati pravilima', 'zadaci koji traže empatiju', 'ručni rad u nepredvidivom okruženju'], 0),
        qm('Zašto ni kreativna zanimanja nisu sasvim zaštićena?', ['jer novi alati već pišu tekstove i prave slike, iako uz greške', 'jer su loše plaćena', 'jer ih niko ne želi'], 0),
        qt('Autor tvrdi da liste zanimanja koja nestaju treba prihvatiti bez rezerve.', 1),
        qv('„Osuđen“ u tekstu znači …', ['bez šanse za opstanak', 'kažnjen na sudu', 'pohvaljen'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'oprez prema listama'], ['2. pasus', 'zadaci umjesto zanimanja'], ['3. pasus', 'i kreativni poslovi se mijenjaju'], ['4. pasus', 'izazov za BiH: prekvalifikacija']], { i: I3.head }),
      C('long_reading', 'According to the text, the main divide may be between … // Die Hauptgrenze verläuft zwischen … // Asıl ayrım … arasında olabilir.', ['people who use the tools and people who don’t // Nutzern und Nichtnutzern der Werkzeuge // araçları kullananlarla kullanmayanlar', 'men and women // Männern und Frauen // erkeklerle kadınlar', 'young and old // Jung und Alt // gençlerle yaşlılar'], 0),
    ],
  },
  3: {
    i: 'Prediction with hedging: vjerovatno će, moguće je da, teško da će, sve upućuje na to da, ne treba očekivati da. // Vorhersagen mit Vorsicht. // Temkinli tahmin.',
    v: [
      v('teško da će', 'phrase', 'is unlikely to // wird kaum // pek olası değil ki', { n: 'Teško da će se to desiti = It is unlikely to happen. // Kaum zu erwarten. // Pek olacağa benzemiyor.' }),
      v('sve upućuje na to da', 'phrase', 'everything suggests that // alles deutet darauf hin, dass // her şey … işaret ediyor', { reg: 'formal' }),
    ],
    s: [
      s('Teško da će roboti u skorije vrijeme zamijeniti medicinske sestre.', 'Robots are unlikely to replace nurses any time soon. // Roboter werden kaum bald Pflegekräfte ersetzen. // Robotların yakın zamanda hemşirelerin yerini alması pek olası değil.', 'Teško da će'),
      s('Sve upućuje na to da će rad na daljinu ostati dio poslovne prakse.', 'Everything suggests that remote work will remain part of business practice. // Alles deutet darauf hin … // Her şey uzaktan çalışmanın iş hayatının bir parçası olarak kalacağına işaret ediyor.', 'Sve upućuje na to da'),
    ],
    g: gn('bs-g-hedging', 'Hedged predictions form a scale of probability: (almost certain) gotovo sigurno će, sve upućuje na to da će; (likely) vjerovatno će, može se očekivati da će; (possible) moguće je da će, moglo bi se desiti da; (unlikely) teško da će, malo je vjerovatno da će, ne treba očekivati da će; (very unlikely) gotovo je isključeno da. Combine with time frames (u narednoj deceniji, srednjoročno) and conditions (ukoliko se nastavi trend). Avoid absolute predictions (sigurno će nestati) unless quoting someone; attribute forecasts (prema procjenama …) and mark invented figures. // Wahrscheinlichkeitsskala: gotovo sigurno – vjerovatno – moguće – teško da – gotovo isključeno; mit Zeitrahmen und Bedingungen; keine absoluten Prognosen; Prognosen zuschreiben. // Olasılık ölçeği: gotovo sigurno – vjerovatno – moguće – teško da – gotovo isključeno; zaman çerçevesi ve koşullarla; mutlak tahminden kaçının; tahminleri kaynağa dayandırın.',
      [['Ukoliko se nastavi sadašnji trend, moguće je da će se radna sedmica skratiti.', 'If the current trend continues, the working week may become shorter. // Wenn der Trend anhält … // Mevcut eğilim sürerse çalışma haftası kısalabilir.']]),
    xa: 'o0 t1',
    x: [
      O('sentence_ordering', 'Order from most to least certain: // Von sicher bis unwahrscheinlich ordnen. // En kesinden en az kesine sıralayın.', 'Gotovo sigurno će se promijeniti. || Vjerovatno će se promijeniti. || Moguće je da će se promijeniti. || Teško da će se promijeniti.'),
      I('sentence_transformation', 'Hedge: “Umjetna inteligencija će uništiti sve poslove.” // Abschwächen. // Yumuşatın.', 'Moguće je da će umjetna inteligencija promijeniti mnoge poslove.|Vjerovatno je da će umjetna inteligencija promijeniti mnoge poslove.|Umjetna inteligencija vjerovatno će promijeniti mnoge poslove.'),
      C('correct_sentence_selection', 'Which expresses “unlikely”? // Was heißt „unwahrscheinlich“? // Hangisi “olası değil” anlamında?', ['Teško da će se to desiti do 2030.', 'Sve upućuje na to da će se to desiti do 2030.', 'Gotovo sigurno će se to desiti do 2030.'], 0),
      Z('fill_blank', '___ se nastavi trend, broj frilensera mogao bi rasti.', ['Ukoliko :: Ukoliko,Iako,Mada'], 'If the trend continues, the number of freelancers could grow. // Falls der Trend anhält … // Eğilim sürerse …'),
    ],
  },
  4: {
    i: 'Listen to an invented economist’s forecast. // Hör die Prognose eines erfundenen Ökonomen. // Uydurma bir ekonomistin tahminini dinleyin.',
    r: 'scenarij',
    v: [
      v('srednjoročno', 'adverb', 'in the medium term // mittelfristig // orta vadede', { reg: 'formal' }),
    ],
    s: [
      s('Srednjoročno očekujem više promjena unutar zanimanja nego gubitka poslova.', 'In the medium term I expect more change within occupations than job losses. // Mittelfristig erwarte ich … // Orta vadede iş kaybından çok meslekler içinde değişim bekliyorum.', 'Srednjoročno'),
    ],
    xa: 'd0 t0',
    x: [
      C('extended_listening', 'How many scenarios does the economist describe, and which does she find most likely? // Wie viele Szenarien, welches am wahrscheinlichsten? // Kaç senaryo, hangisi en olası?', ['three; the middle one – gradual change with reskilling // drei; das mittlere // üç; ortadaki – yeniden eğitimle kademeli değişim', 'one; mass unemployment // eines; Massenarbeitslosigkeit // bir; kitlesel işsizlik', 'two; no change // zwei; keine Änderung // iki; değişim yok'], 0, { i: LISTEN, a: 'Ovo je izmišljena prognoza izmišljene ekonomistice. – Vidim tri scenarija. U optimističnom, nove tehnologije povećavaju produktivnost, a nova radna mjesta brzo nastaju. U pesimističnom, automatizacija prebrzo ukida poslove, a obrazovni sistem kasni, pa raste nezaposlenost. Najvjerovatnijim smatram srednji scenarij: srednjoročno više promjena unutar zanimanja nego gubitka poslova, uz bolnu, ali savladivu prekvalifikaciju. Ključ je u tome da do tada budemo izgradili sistem obrazovanja odraslih. Ako to ne uradimo, teško da ćemo izbjeći pesimistični scenarij.' }),
      M('listen_match', [['optimistični scenarij', 'nova radna mjesta brzo nastaju'], ['pesimistični scenarij', 'raste nezaposlenost'], ['srednji scenarij', 'promjene unutar zanimanja'], ['ključni uslov', 'sistem obrazovanja odraslih']], { i: LISTEN, a: 'U optimističnom scenariju nova radna mjesta brzo nastaju. U pesimističnom raste nezaposlenost. U srednjem se zanimanja mijenjaju iznutra. Ključ je sistem obrazovanja odraslih.' }),
      C('speaker_intention', 'What does “teško da ćemo izbjeći” express? // Was drückt das aus? // Ne ifade ediyor?', ['a warning that the bad scenario is likely without action // Warnung // önlem alınmazsa kötü senaryonun olası olduğu uyarısı', 'certainty of success // sicherer Erfolg // kesin başarı', 'indifference // Gleichgültigkeit // kayıtsızlık'], 0, { a: 'Ako to ne uradimo, teško da ćemo izbjeći pesimistični scenarij.' }),
      I('listen_type', I3.listen, 'Najvjerovatnijim smatram srednji scenarij.', { a: 'Najvjerovatnijim smatram srednji scenarij.' }),
    ],
  },
  5: {
    i: '“By then we will have …”: perfective future vs. futur II (kad budemo završili). // Futur II und vollendete Zukunft. // Gelecek zamanda tamamlanmışlık.',
    r: 'cim-budemo',
    v: [
      v('do tada', 'adverb', 'by then // bis dahin // o zamana kadar'),
    ],
    s: [
      s('Do 2035. godine mnoge firme preći će na kraću radnu sedmicu.', 'By 2035 many companies will have switched to a shorter working week. // Bis 2035 werden viele Firmen umgestellt haben. // 2035’e kadar birçok şirket daha kısa çalışma haftasına geçmiş olacak.', 'preći će'),
      s('Čim budemo završili obuku, moći ćemo raditi na daljinu.', 'As soon as we have finished the training, we will be able to work remotely. // Sobald wir die Schulung abgeschlossen haben … // Eğitimi bitirir bitirmez uzaktan çalışabileceğiz.', 'budemo završili'),
    ],
    g: gn('bs-g-future-exact', 'English “will have done” has no single Bosnian equivalent. In main clauses use the future I of a perfective verb, often with do + time: Do tada ćemo završiti projekat (= we will have finished). Constructions like *bit ćemo završili are not standard. Futur II (budem + l-participle) is used in subordinate clauses of time and condition referring to the future, for an action completed before the main one: Kad budemo završili, javit ćemo se. Ako budeš imao vremena, … . With čim, kad, ako, dok (ne), ukoliko it is typical of formal and careful style; colloquially the present often replaces it (Kad završimo, javit ćemo se). // „will have done“: im Hauptsatz Futur I mit perfektivem Verb + do (Do tada ćemo završiti); *bit ćemo završili nicht standardsprachlich. Futur II (budem + l-Partizip) in Temporal-/Konditionalsätzen (Kad budemo završili …); umgangssprachlich Präsens. // “will have done”: ana cümlede bitmiş görünüşlü fiille gelecek I + do (Do tada ćemo završiti); *bit ćemo završili standart değil. Futur II (budem + l-ortacı) zaman/koşul yan cümlelerinde (Kad budemo završili …); gündelik dilde şimdiki zaman.',
      [['Ako do tada ne budemo uložili u obrazovanje, zaostat ćemo.', 'If by then we have not invested in education, we will fall behind. // Wenn wir bis dahin nicht investiert haben … // O zamana kadar eğitime yatırım yapmamışsak geride kalacağız.']]),
    xa: 'o0 t1',
    x: [
      Z('verb_conjugation', 'Kad ___ (mi, završiti – futur II) prekvalifikaciju, tražit ćemo novi posao.', ['budemo završili :: budemo završili,ćemo završiti,smo završili'], 'When we have finished retraining, we will look for a new job. // Wenn wir die Umschulung abgeschlossen haben … // Yeniden eğitimi bitirdiğimizde yeni iş arayacağız.'),
      C('correct_sentence_selection', 'Which sentence is standard Bosnian for “By 2030 we will have finished the project”? // Standardsprachlich? // Standart Boşnakça hangisi?', ['Do 2030. godine završit ćemo projekat.', 'Do 2030. godine bit ćemo završili projekat.', 'Do 2030. godine budemo završili projekat.'], 0),
      I('sentence_transformation', 'Careful style with futur II: “Kad završiš izvještaj, pošalji mi ga.” // Mit Futur II. // Futur II ile.', 'Kad budeš završio izvještaj, pošalji mi ga.|Kad budeš završila izvještaj, pošalji mi ga.'),
      C('tense_selection', 'Čim ___ dobili odobrenje, počet ćemo.', ['budemo', 'ćemo', 'smo bili'], 0),
    ],
  },
  6: {
    i: 'A career change: an accountant considers retraining (invented). // Berufswechsel (erfunden). // Kariyer değişikliği (uydurma).',
    v: [
      v('napustiti sigurno radno mjesto', 'phrase', 'to leave a secure job // einen sicheren Job aufgeben // güvenceli bir işi bırakmak'),
      v('rizikovati', 'verb', 'to take a risk|risk // riskieren // risk almak'),
    ],
    d: dl('Nova karijera? // Neue Karriere? // Yeni kariyer?', 'Edin, an accountant, talks to his sister Lana; names invented. // Edin, Buchhalter, spricht mit seiner Schwester. // Muhasebeci Edin kız kardeşiyle konuşuyor.', [
      ['Edin', 'U firmi uvode softver koji će raditi pola onoga što ja radim. Razmišljam da upišem kurs programiranja.', 'The company is introducing software that will do half of what I do. I’m thinking of enrolling in a programming course. // Software übernimmt die Hälfte … Programmierkurs? // Şirket yaptığım işin yarısını yapacak bir yazılım getiriyor. Programlama kursuna yazılmayı düşünüyorum.'],
      ['Lana', 'Zar ćeš napustiti sigurno radno mjesto u četrdeset petoj?', 'Are you really going to leave a secure job at forty-five? // Mit 45 den sicheren Job aufgeben? // Kırk beşinde güvenceli işini mi bırakacaksın?'],
      ['Edin', 'Ne odmah. Kurs je navečer. Kad ga budem završio, vidjet ću ima li posla. Ako ne bude, ostajem gdje jesam.', 'Not right away. The course is in the evenings. When I’ve finished it, I’ll see if there’s work. If not, I’ll stay where I am. // Nicht sofort … Wenn ich fertig bin, sehe ich weiter. // Hemen değil. Kurs akşamları. Bitirdiğimde iş var mı bakarım. Yoksa olduğum yerde kalırım.'],
      ['Lana', 'Pametno. A zašto ne bi kombinovao? Računovođa koji zna programirati teško da će ostati bez posla.', 'Smart. And why not combine them? An accountant who can code is unlikely to end up without a job. // Warum nicht kombinieren? … wird kaum arbeitslos. // Akıllıca. Neden ikisini birleştirmiyorsun? Programlama bilen bir muhasebecinin işsiz kalması pek olası değil.'],
      ['Edin', 'To mi nije palo na pamet. Možda je to najmanje rizikovati, a najviše dobiti.', 'That hadn’t occurred to me. Maybe that’s the least risk for the most gain. // Daran habe ich nicht gedacht … // Bu aklıma gelmemişti. Belki en az riskle en çok kazanç budur.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does Lana suggest? // Was schlägt Lana vor? // Lana ne öneriyor?', ['combining accounting with programming // Buchhaltung mit Programmieren kombinieren // muhasebeyi programlamayla birleştirmek', 'quitting immediately // sofort kündigen // hemen istifa etmek', 'moving abroad // auswandern // yurt dışına taşınmak'], 0),
      C('mc_comprehension', 'Lana: “Zar ćeš napustiti sigurno radno mjesto u četrdeset petoj?” – What attitude does “zar” show? // Welche Haltung? // “Zar” hangi tutumu gösteriyor?', ['surprised scepticism // überraschte Skepsis // şaşkın şüphecilik', 'enthusiasm // Begeisterung // coşku', 'indifference // Gleichgültigkeit // kayıtsızlık'], 0, { i: I3.tone }),
      R('roleplay', 'Advise a friend who wants to leave a stable job to become a freelancer. Use hedged predictions and futur II in a plan. // Berate einen Freund. // Bir arkadaşa tavsiye verin.', [
        ['Prijatelj', 'Dosta mi je kancelarije. Od sljedećeg mjeseca sam frilenser!', 'I’ve had enough of the office. From next month I’m a freelancer! // Ab nächstem Monat bin ich Freelancer! // Ofisten bıktım. Gelecek aydan itibaren serbest çalışanım!'],
        ['Ti', '…', true],
        ['Prijatelj', 'Ma snaći ću se nekako, uvijek ima posla.', 'Oh, I’ll manage somehow, there’s always work. // Ich komme schon zurecht. // Bir şekilde idare ederim, iş hep vardır.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: freelancing and remote work from Bosnia. // Kultur: Freelancing aus Bosnien. // Kültür: Bosna’dan serbest çalışma.',
    v: [
      n('digitalni nomad', 'm', 'digitalni nomadi', 'digital nomad // der digitale Nomade // dijital göçebe'),
      n('vanjski saradnik', 'm', 'vanjski saradnici', 'external contractor // der externe Mitarbeiter // dış çalışan'),
    ],
    c: 'In recent years remote work and freelancing have become a visible option for many young people in Bosnia and Herzegovina, especially in IT, design, translation, marketing and content creation. Working for clients abroad via online platforms or as external contractors allows some to earn more than local average wages without emigrating, and is sometimes discussed as a partial alternative to leaving the country. At the same time, freelancers often face unclear rules on taxation and social insurance, irregular income and a lack of protections such as paid leave, and these issues are a recurring topic in public debate and among professional associations. (General description; no figures given; legal details vary by entity and should be checked.) // In den letzten Jahren sind Fernarbeit und Freelancing für viele junge Menschen in BiH eine sichtbare Option geworden, besonders in IT, Design, Übersetzung, Marketing und Content-Erstellung. Die Arbeit für ausländische Kunden über Plattformen oder als externe Mitarbeiter erlaubt manchen, mehr als den lokalen Durchschnitt zu verdienen, ohne auszuwandern. Zugleich gibt es oft unklare Regeln zu Steuern und Sozialversicherung, unregelmäßiges Einkommen und fehlenden Schutz wie bezahlten Urlaub. (Allgemein; keine Zahlen; rechtliche Details je nach Entität.) // Son yıllarda uzaktan çalışma ve serbest çalışma, özellikle BT, tasarım, çeviri, pazarlama ve içerik üretiminde BiH’deki birçok genç için görünür bir seçenek oldu. Çevrim içi platformlar aracılığıyla ya da dış çalışan olarak yurt dışındaki müşteriler için çalışmak, bazılarının göç etmeden yerel ortalamanın üzerinde kazanmasını sağlıyor ve bazen ülkeden ayrılmaya kısmi bir alternatif olarak tartışılıyor. Öte yandan serbest çalışanlar vergi ve sosyal sigorta konusunda belirsiz kurallar, düzensiz gelir ve ücretli izin gibi korumaların yokluğuyla karşılaşıyor. (Genel açıklama; rakam yok; yasal ayrıntılar entiteye göre değişir.)',
    s: [
      s('Radim za klijente iz tri zemlje, a ne moram se seliti iz Tuzle.', 'I work for clients from three countries and don’t have to move away from Tuzla. // … und muss nicht aus Tuzla wegziehen. // Üç ülkeden müşteriler için çalışıyorum ve Tuzla’dan taşınmak zorunda değilim.', 'ne moram se seliti'),
    ],
    xa: 't0 r0',
    x: [
      C('main_idea', 'What is the main ambivalence described? // Welche Ambivalenz? // Hangi ikilik anlatılıyor?', ['better income without emigrating vs. weak social protection // besseres Einkommen vs. schwacher Schutz // göç etmeden daha iyi gelir ile zayıf sosyal koruma', 'city vs. village // Stadt vs. Dorf // şehir ile köy', 'old vs. new music // alte vs. neue Musik // eski ile yeni müzik'], 0),
      C('specific_information', 'Which problems do freelancers face according to the text? // Welche Probleme? // Hangi sorunlar?', ['unclear tax/insurance rules, irregular income, no paid leave // unklare Steuern, unregelmäßiges Einkommen, kein Urlaub // belirsiz vergi/sigorta kuralları, düzensiz gelir, ücretli izin yok', 'too many holidays // zu viel Urlaub // çok fazla tatil', 'compulsory office hours // Bürozwang // zorunlu ofis saatleri'], 0),
      W('open_question', 'Would you prefer a stable local job or freelancing for clients abroad? Weigh both and use hedged predictions (80–110 words). // Stabiler Job oder Freelancing? // Sabit iş mi, serbest çalışma mı?', 80, 110, 'Teško mi je odlučiti. Stalni posao kod lokalnog poslodavca nudi sigurnost: platu svakog mjeseca, zdravstveno osiguranje i godišnji odmor. S druge strane, frilensing bi mi vjerovatno donio veće prihode i slobodu da biram projekte. Ipak, sve upućuje na to da bih morala sama brinuti o porezima i osiguranju, a prihodi bi mogli biti nestalni. Možda bih na početku kombinovala: zadržala bih stalni posao, a navečer radila manje projekte. Kad budem stekla dovoljno klijenata, mogla bih razmisliti o potpunom prelasku.', ck3('nuance', 'bal', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a report on trends (250–300 words). // Bericht über Trends. // Eğilimler üzerine rapor.',
    v: [
      n('trend', 'm', 'trendovi', 'trend // der Trend // eğilim', { id: 'trend-c1' }),
      v('kako se navodi u', 'phrase', 'as stated in // wie es in … heißt // … belirtildiği gibi', { reg: 'formal' }),
    ],
    s: [
      s('Kako se navodi u izvještaju, trend rada na daljinu nastavit će se i narednih godina.', 'As stated in the report, the remote-work trend will continue in the coming years. // Wie im Bericht steht … // Raporda belirtildiği gibi, uzaktan çalışma eğilimi önümüzdeki yıllarda sürecek.', 'Kako se navodi u'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a short trend report (250–300 words) for an invented chamber of commerce on “Tri trenda koji će oblikovati rad u narednoj deceniji”. For each trend: description, likely impact (hedged scale), recommendation. Do not invent statistics presented as real; if you use figures, mark them as invented. Use futur II at least once. // Trendbericht (250–300 Wörter). // Eğilim raporu (250–300 kelime).', 250, 300,
        'Tri trenda koji će oblikovati rad u narednoj deceniji\n(Izvještaj izmišljene privredne komore; bez stvarnih statističkih podataka.)\n\nUvod\nCilj ovog izvještaja je da članicama komore ukaže na promjene koje će vjerovatno uticati na njihovo poslovanje i da predloži mjere prilagođavanja.\n\n1. Automatizacija rutinskih zadataka\nAlati zasnovani na umjetnoj inteligenciji već preuzimaju dio administrativnih i računovodstvenih zadataka. Može se očekivati da će se taj proces ubrzati, iako teško da će potpuno ukinuti ova zanimanja. Preporuka: firme bi trebale planirati prekvalifikaciju zaposlenih prije uvođenja novih sistema, a ne poslije.\n\n2. Rad na daljinu i hibridni modeli\nSve upućuje na to da će rad na daljinu ostati trajan dio poslovne prakse, posebno u uslužnim djelatnostima. To otvara mogućnost zapošljavanja stručnjaka izvan većih gradova, ali zahtijeva jasna pravila o radnom vremenu i zaštiti podataka. Preporuka: donošenje internih pravilnika o hibridnom radu.\n\n3. Rast samostalnog i platformskog rada\nMoguće je da će sve više mladih raditi kao samostalni saradnici za strane klijente. Za privredu to može biti prednost, ali i rizik od odliva talenata iz lokalnih firmi. Preporuka: fleksibilniji oblici angažmana i saradnja s udruženjima frilensera.\n\nZaključak\nNijedan od ovih trendova nije neizbježan u istom obliku, ali firme koje ih budu ignorisale vjerovatno će teže pronaći i zadržati kvalitetne radnike. Kada budemo prikupili podatke od članica, komora će izraditi detaljniju analizu.',
        ck3('fic', 'nuance', 'nom', 'len'), { rubric: ['task', 'structure', 'formality', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Present a career plan (2 minutes). // Einen Karriereplan präsentieren. // Kariyer planı sunun.',
    r: 'u-roku-od kratkorocno',
    v: [
    ],
    s: [
      s('Kratkoročno želim završiti kurs, a u roku od tri godine promijeniti zanimanje.', 'In the short term I want to finish the course, and within three years change occupation. // Kurzfristig … innerhalb von drei Jahren … // Kısa vadede kursu bitirmek, üç yıl içinde meslek değiştirmek istiyorum.', 'u roku od'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Present your (real or invented) career plan for the next five years in two minutes: short-term and medium-term goals, conditions (futur II), risks with hedged predictions, and a fallback plan. // Karriereplan in zwei Minuten. // İki dakikada kariyer planı.', m: 'Kratkoročno, u narednih šest mjeseci, želim završiti kurs analize podataka. Kad budem dobila certifikat, prijavit ću se za interne projekte u firmi u kojoj radim. Srednjoročno, u roku od tri godine, vidim sebe kao analitičarku u odjelu prodaje. Vjerovatno će to značiti i nešto manju platu na početku. Rizik je da tržište bude zasićeno, ali teško da će analitičari koji razumiju i posao i podatke ostati bez prilika. Ako ne uspije, ostaje mi rezervni plan: povratak u računovodstvo, ali s novim vještinama.' }, { rubric: ['task', 'structure', 'vocabulary', 'clarity'] }),
      C('appropriate_response', 'Listener: “A šta ako ne nađeš posao kao analitičarka?” Best answer: // Beste Antwort? // En iyi cevap?', ['U tom slučaju vraćam se u računovodstvo, ali s vještinama koje će mi i tamo koristiti.', 'To se sigurno neće desiti.', 'Ne želim o tome misliti.'], 0),
    ],
  },
  10: {
    i: 'Review: work of the future – hedged prediction, futur II. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Kad budemo uveli novi sistem, dio zadataka bit će automatizovan.', 'When we have introduced the new system, some tasks will be automated. // Wenn wir das System eingeführt haben … // Yeni sistemi kurduğumuzda görevlerin bir kısmı otomatikleşecek.', 'budemo uveli'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Osoba koja radi samostalno za različite klijente je ___.', ['frilenser', 'penzioner', 'pripravnik'], 0),
      C('correct_sentence_selection', 'Which is standard? // Was ist standardsprachlich? // Hangisi standart?', ['Kad budem završio kurs, tražit ću posao.', 'Kad ću završiti kurs, tražit ću posao.', 'Kad sam bio završio kurs, tražit ću posao.'], 0),
      I('sentence_transformation', 'Hedge (unlikely): “Roboti će zamijeniti učitelje.” // Unwahrscheinlich ausdrücken. // “Olası değil” biçiminde.', 'Teško da će roboti zamijeniti učitelje.|Malo je vjerovatno da će roboti zamijeniti učitelje.'),
      Z('fill_blank', '___ budemo dobili odobrenje, počinjemo s radom.', ['Čim :: Čim,Iako,Zato'], 'As soon as we have received approval, we start work. // Sobald … // Onay alır almaz …'),
      C('reverse_translation', '“labour market”', ['tržište rada', 'radna sedmica', 'ugovor o djelu'], 0),
    ],
  },
};
