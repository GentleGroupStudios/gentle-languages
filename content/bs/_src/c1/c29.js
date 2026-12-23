// C1 c29 Društvena psihologija – Social psychology: academic style, hedging, cause and consequence. Studies and people are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Social-psychology vocabulary: conformity, group pressure, empathy, guilt, coping. // Wortschatz Sozialpsychologie. // Sosyal psikoloji kelimeleri.',
    r: 'otpornost predrasuda stereotip stigma ispitanik korelacija pripadnost kolektivno-pamcenje uzrocnost posmatrac',
    v: [
      n('konformizam', 'm', null, 'conformity|conformism // der Konformismus // uyumculuk|konformizm'),
      n('grupni pritisak', 'm', null, 'peer|group pressure // der Gruppendruck // grup baskısı'),
      n('empatija', 'f', null, 'empathy // die Empathie // empati'),
      n('krivica', 'f', null, 'guilt // die Schuld // suçluluk', { n: 'Also krivnja. // Auch krivnja. // krivnja da denir.' }),
      n('suočavanje', 'n', null, 'coping|confronting // die Bewältigung|Auseinandersetzung // başa çıkma|yüzleşme'),
      v('transgeneracijski', 'adjective', 'transgenerational // transgenerational // kuşaklar arası', { f: { f: 'transgeneracijska', n: 'transgeneracijsko' } }),
      v('efekat posmatrača', 'phrase', 'bystander effect // der Zuschauereffekt // seyirci etkisi'),
    ],
    s: [
      s('Grupni pritisak može natjerati ljude da kažu nešto u šta zapravo ne vjeruju.', 'Group pressure can make people say something they don’t actually believe. // Gruppendruck kann Menschen dazu bringen … // Grup baskısı insanları aslında inanmadıkları bir şeyi söylemeye itebilir.', 'Grupni pritisak'),
      s('Efekat posmatrača opisuje pojavu da ljudi rjeđe pomažu kada je prisutno više svjedoka.', 'The bystander effect describes the phenomenon that people help less often when several witnesses are present. // Der Zuschauereffekt beschreibt … // Seyirci etkisi, birden çok tanık varken insanların daha az yardım etmesi olgusunu tanımlar.', 'Efekat posmatrača'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['konformizam', 'prilagođavanje mišljenja i ponašanja većini'], ['empatija', 'sposobnost da se osjeti i razumije tuđe stanje'], ['uzročnost', 'odnos u kojem jedna pojava izaziva drugu'], ['suočavanje', 'način na koji se nosimo s teškim iskustvom']], { i: I3.def }),
      C('vocabulary_in_context', 'Kad su svi u grupi rekli da je odgovor tačan, i ona je popustila – tipičan primjer ___.', ['konformizma', 'empatije', 'uzročnosti'], 0),
      K('word_categorization', [['emotions // Gefühle // duygular', ['krivica', 'sram', 'empatija']], ['social processes // soziale Prozesse // toplumsal süreçler', ['konformizam', 'grupni pritisak', 'efekat posmatrača']]]),
      C('antonym_selection', 'konformizam ↔ ?', ['nezavisnost mišljenja', 'grupni pritisak', 'pripadnost'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read an academic-style essay on collective trauma and memory. // Lies einen Essay über kollektives Trauma. // Kolektif travma üzerine bir deneme okuyun.',
    v: [
      n('kolektivna trauma', 'f', null, 'collective trauma // das kollektive Trauma // kolektif travma'),
      v('prenositi se s generacije na generaciju', 'phrase', 'to be passed down from generation to generation // von Generation zu Generation weitergegeben werden // kuşaktan kuşağa aktarılmak'),
    ],
    rd: rd2('Kada rana pripada svima', 'essay',
      'Pojam kolektivne traume koristi se u društvenim naukama da opiše posljedice događaja koji ne pogađaju samo pojedince, nego cijele zajednice: ratova, progona, prirodnih katastrofa ili masovnih gubitaka. Pritom je važno razlikovati dvije razine. Na individualnoj razini govorimo o psihološkim posljedicama kod ljudi koji su nešto lično preživjeli. Na kolektivnoj razini riječ je o promjenama u načinu na koji zajednica pamti, priča o prošlosti i doživljava sebe.\n\nIstraživači naglašavaju da kolektivna trauma nije puki zbir individualnih trauma. Ona se oblikuje kroz priče u porodicama, obilježavanja, medije, školske udžbenike i šutnju. Upravo šutnja može biti jednako značajna kao i govor: ono o čemu se u porodici ne priča djeca često osjećaju, iako ne znaju tačno šta je to. Zato se u literaturi govori o mogućem transgeneracijskom prenošenju, iako se istraživači ne slažu u potpunosti o tome koliko je taj efekat snažan i kako ga izmjeriti.\n\nPosebno osjetljivo pitanje jeste odnos između različitih kolektivnih sjećanja na isti period. Kada zajednice isti događaj pamte na suprotne načine, sjećanje može postati izvor novih sukoba. S druge strane, neki autori ističu da priznavanje tuđe patnje – bez umanjivanja vlastite – može biti početak dijaloga.\n\nNa kraju, mnogi stručnjaci upozoravaju da fokus samo na traumu može zamagliti drugu stranu priče: otpornost. Zajednice se ne definišu isključivo onim što su pretrpjele, nego i načinima na koje su se oporavljale, pomagale jedna drugoj i gradile nove živote.',
      [['puki zbir', 'mere sum // die bloße Summe // salt toplam'], ['obilježavanje', 'commemoration // das Gedenken // anma'], ['šutnja', 'silence // das Schweigen // sessizlik'], ['umanjivati', 'to diminish|play down // verharmlosen // küçümsemek'], ['zamagliti', 'to obscure // verschleiern // bulanıklaştırmak']],
      [
        qi('Šta je glavna ideja eseja?', ['kolektivna trauma oblikuje pamćenje zajednice, ali treba vidjeti i otpornost', 'samo pojedinci mogu biti traumatizirani', 'prošlost treba zaboraviti'], 0),
        qs('Kroz šta se, prema tekstu, oblikuje kolektivna trauma?', ['kroz porodične priče, obilježavanja, medije, udžbenike i šutnju', 'samo kroz sudske presude', 'kroz genetiku'], 0),
        qm('Kakav stav autor ima o transgeneracijskom prenošenju?', ['oprezan – istraživači se ne slažu o jačini efekta', 'potpuno siguran', 'smatra ga izmišljotinom'], 0),
        qt('Autor tvrdi da priznavanje tuđe patnje znači umanjivanje vlastite.', 1),
        qv('„Puki zbir“ u tekstu znači …', ['samo zbir, ništa više', 'veliki zbir', 'tačan zbir'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'definicija i dvije razine'], ['2. pasus', 'kako se trauma oblikuje i prenosi'], ['3. pasus', 'suprotstavljena sjećanja'], ['4. pasus', 'otpornost kao druga strana']], { i: I3.head }),
      C('long_reading', 'Why does the author mention silence? // Warum wird das Schweigen erwähnt? // Yazar neden sessizlikten söz ediyor?', ['because what is not talked about can still be felt by children // Unausgesprochenes spüren Kinder // konuşulmayanı çocuklar yine de hisseder', 'because silence heals everything // Schweigen heilt // sessizlik her şeyi iyileştirir', 'because families should not talk // Familien sollten schweigen // aileler konuşmamalı'], 0),
    ],
  },
  3: {
    i: 'Reporting research cautiously: hedging verbs, modal adverbs, distancing constructions. // Forschung vorsichtig berichten. // Araştırmayı temkinli aktarmak.',
    r: 'ne-moze-se-iskljuciti',
    v: [
      v('upućivati na', 'verb', 'to suggest|point to // hindeuten auf // işaret etmek'),
    ],
    s: [
      s('Rezultati upućuju na to da bi socijalna podrška mogla ublažiti posljedice stresa.', 'The results suggest that social support might mitigate the effects of stress. // Die Ergebnisse deuten darauf hin … // Sonuçlar sosyal desteğin stresin etkilerini hafifletebileceğine işaret ediyor.', 'upućuju na to da bi'),
      s('Ne može se isključiti da su na odgovore uticali i drugi faktori.', 'It cannot be ruled out that other factors also influenced the answers. // Es ist nicht auszuschließen … // Cevapları başka etkenlerin de etkilemiş olabileceği dışlanamaz.', 'Ne može se isključiti'),
    ],
    g: gn('bs-g-hedging', 'Reporting research with appropriate caution: (1) hedging verbs – upućivati na, ukazivati na, sugerisati, činiti se (Čini se da …); (2) modal adverbs and particles – vjerovatno, moguće, donekle, uglavnom, u određenoj mjeri; (3) the conditional for tentative claims – mogao bi, moglo bi se zaključiti; (4) distancing – prema rezultatima, kako navode autori, na osnovu uzorka; (5) explicit limitations – ne može se isključiti, rezultati se ne mogu generalizovati, potrebna su dalja istraživanja. Avoid overstated verbs (dokazati, potvrditi zauvijek) for single studies; avoid stacking hedges until the claim disappears. // Vorsichtig berichten: hedging-Verben (upućivati na, činiti se), Modaladverbien (vjerovatno, donekle), Konditional, Distanzierung (prema rezultatima), Einschränkungen; nicht „dokazati“ bei Einzelstudien; nicht überhäufen. // Temkinli aktarım: kaçınma fiilleri (upućivati na, činiti se), kiplik zarfları (vjerovatno, donekle), şart kipi, mesafe koyma (prema rezultatima), sınırlılıklar; tek çalışma için “dokazati” değil; aşırı yığmayın.',
      [['Prema rezultatima ove studije, čini se da mlađi ispitanici češće popuštaju grupnom pritisku.', 'According to this study’s results, younger participants seem to yield to group pressure more often. // Laut dieser Studie scheinen Jüngere … // Bu çalışmanın sonuçlarına göre genç katılımcılar grup baskısına daha sık boyun eğiyor gibi görünüyor.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Hedge the claim: “Ova studija dokazuje da društvene mreže uzrokuju usamljenost.” // Abschwächen. // İddiayı yumuşatın.', 'Rezultati ove studije upućuju na to da bi društvene mreže mogle doprinositi usamljenosti.|Ova studija upućuje na moguću vezu između društvenih mreža i usamljenosti.|Čini se da su društvene mreže povezane s usamljenošću.'),
      C('correct_sentence_selection', 'Which sentence hedges appropriately, without overdoing it? // Welcher Satz ist angemessen vorsichtig? // Hangisi ölçülü biçimde temkinli?', ['Rezultati sugerišu da podrška porodice donekle smanjuje stres.', 'Rezultati možda možda sugerišu da bi se moglo eventualno reći nešto.', 'Rezultati zauvijek dokazuju da porodica uklanja stres.'], 0),
      Z('multiple_blanks', 'Rezultati ___ na to da bi se efekat ___ smanjiti uz grupnu podršku.', ['upućuju :: upućuju,dokazuju,naređuju', 'mogao :: mogao,morao,htio'], 'The results suggest that the effect could be reduced with group support. // Die Ergebnisse deuten darauf hin … // Sonuçlar etkinin grup desteğiyle azaltılabileceğine işaret ediyor.'),
      C('reverse_translation', '“further research is needed”', ['potrebna su dalja istraživanja', 'istraživanje je završeno', 'istraživanja nisu potrebna'], 0),
    ],
  },
  4: {
    i: 'Listen to an invented psychology lecture on the bystander effect. // Hör eine erfundene Psychologievorlesung. // Uydurma bir psikoloji dersini dinleyin.',
    v: [
      n('difuzija odgovornosti', 'f', null, 'diffusion of responsibility // die Verantwortungsdiffusion // sorumluluğun dağılması'),
      v('pretpostaviti', 'verb', 'to assume // annehmen // varsaymak'),
    ],
    s: [
      s('Svako pretpostavi da će neko drugi pozvati pomoć – to je difuzija odgovornosti.', 'Everyone assumes someone else will call for help – that is diffusion of responsibility. // Jeder nimmt an, ein anderer ruft Hilfe … // Herkes yardımı başka birinin çağıracağını varsayar – bu sorumluluğun dağılmasıdır.', 'difuzija odgovornosti'),
    ],
    xa: 'd0 t0',
    x: [
      C('extended_listening', I3.lect.split(' // ')[0] + ': What practical advice does the lecturer give? // ' + I3.lect.split(' // ')[1] + ': Welcher Rat? // ' + I3.lect.split(' // ')[2] + ': Hangi pratik öneri?', ['address one specific person directly when you need help // eine bestimmte Person direkt ansprechen // yardım gerektiğinde belirli bir kişiye doğrudan seslenmek', 'shout as loudly as possible // laut schreien // olabildiğince yüksek sesle bağırmak', 'wait until the crowd leaves // warten // kalabalığın gitmesini beklemek'], 0, { i: LISTEN, a: 'Ovo je izmišljeno predavanje. – Efekat posmatrača jedan je od najpoznatijih pojmova socijalne psihologije. Klasična istraživanja, a i mnoga kasnija, upućuju na to da je vjerovatnoća da će pojedinac pomoći manja kada je prisutno više ljudi. Objašnjenja su uglavnom dva: difuzija odgovornosti – svako pretpostavi da će neko drugi reagovati – i socijalni uticaj – gledamo druge, a kad niko ne reaguje, zaključimo da situacija nije hitna. Važno je reći da novija istraživanja pokazuju da efekat nije univerzalan: u nekim stvarnim situacijama ljudi ipak pomažu. Praktičan savjet: ako vam treba pomoć, ne obraćajte se masi, nego jednoj osobi: „Vi, u plavoj jakni, pozovite hitnu!“' }),
      C('mc_comprehension', 'How does the lecturer qualify the bystander effect? // Wie schränkt er ihn ein? // Etkiyi nasıl sınırlıyor?', ['newer research shows it is not universal // nicht universell // yeni araştırmalar evrensel olmadığını gösteriyor', 'it has been disproved completely // widerlegt // tamamen çürütüldü', 'it only applies to children // nur Kinder // yalnızca çocuklar için geçerli'], 0, { a: 'Novija istraživanja pokazuju da efekat nije univerzalan: u nekim stvarnim situacijama ljudi ipak pomažu.' }),
      M('listen_match', [['difuzija odgovornosti', 'svako misli da će reagovati drugi'], ['socijalni uticaj', 'niko ne reaguje, pa nije hitno'], ['novija istraživanja', 'efekat nije univerzalan'], ['praktičan savjet', 'obratiti se jednoj osobi']], { i: LISTEN, a: 'Difuzija odgovornosti: svako misli da će reagovati drugi. Socijalni uticaj: kad niko ne reaguje, zaključimo da nije hitno. Novija istraživanja: efekat nije univerzalan. Savjet: obratite se jednoj osobi.' }),
      Z('listen_complete', 'Ako vam treba pomoć, ne obraćajte se ___, nego jednoj osobi.', ['masi :: masi,policiji,sebi'], 'If you need help, don’t address the crowd but one person. // … nicht die Menge … // … kalabalığa değil, bir kişiye seslenin.', { a: 'Ako vam treba pomoć, ne obraćajte se masi, nego jednoj osobi.' }),
    ],
  },
  5: {
    i: 'Cause and consequence in academic prose: uslijed, usljed, zahvaljujući, s obzirom na, što za posljedicu ima, shodno tome. // Ursache und Folge. // Neden ve sonuç.',
    r: 'uslijed',
    v: [
      v('što za posljedicu ima', 'phrase', 'which results in // was zur Folge hat // bu da … sonucunu doğurur', { reg: 'formal' }),
    ],
    s: [
      s('Uslijed dugotrajnog stresa smanjuje se sposobnost koncentracije.', 'As a result of long-term stress the ability to concentrate decreases. // Infolge von Dauerstress … // Uzun süreli stres nedeniyle konsantrasyon yeteneği azalır.', 'Uslijed'),
      s('Ispitanici su bili umorni, što za posljedicu ima slabije rezultate u testu pamćenja.', 'The participants were tired, which results in poorer memory-test results. // … was zur Folge hat … // Katılımcılar yorgundu, bu da hafıza testinde daha zayıf sonuçlar doğurur.', 'što za posljedicu ima'),
    ],
    g: gn('bs-g-cause-effect', 'Academic cause-and-effect devices: prepositions + genitive – uslijed/usljed (neutral-negative cause), zbog (general), zahvaljujući + dative (positive cause), s obzirom na + accusative (given); conjunctions – budući da, s obzirom na to da, pošto; consequence connectors – stoga, shodno tome, posljedično, zbog toga; relative consequence – što dovodi do, što za posljedicu ima, čime se … . Distinguish correlation from causation: povezan je s ≠ uzrokuje. Avoid claiming causation from correlational data; use je povezan s, prati, ide uz. // Ursache/Folge: uslijed, zbog (+Gen.), zahvaljujući (+Dat., positiv), s obzirom na; budući da, pošto; stoga, shodno tome; što dovodi do, što za posljedicu ima. Korrelation ≠ Kausalität. // Neden-sonuç: uslijed, zbog (+ilgi h.), zahvaljujući (+yönelme h., olumlu), s obzirom na; budući da, pošto; stoga, shodno tome; što dovodi do. Korelasyon ≠ nedensellik.',
      [['Zahvaljujući podršci zajednice, većina porodica brže se oporavila.', 'Thanks to community support, most families recovered faster. // Dank der Unterstützung … // Toplumun desteği sayesinde ailelerin çoğu daha hızlı toparlandı.']]),
    xa: 'o0 t1',
    x: [
      C('correct_sentence_selection', 'Which preposition fits a POSITIVE cause? // Welche Präposition passt für eine positive Ursache? // Olumlu neden için hangisi?', ['Zahvaljujući terapiji, simptomi su se smanjili.', 'Uslijed terapiji, simptomi su se smanjili.', 'Zbog terapiji, simptomi su se smanjili.'], 0),
      Z('fill_blank', '___ nedostatka sna, ispitanici su griješili češće.', ['Uslijed :: Uslijed,Zahvaljujući,Budući da'], 'Owing to lack of sleep, participants made more mistakes. // Infolge Schlafmangels … // Uykusuzluk nedeniyle …'),
      I('sentence_transformation', 'Correlation, not causation: “Gledanje vijesti uzrokuje anksioznost.” // Korrelation statt Kausalität. // Nedensellik değil korelasyon.', 'Gledanje vijesti povezano je s anksioznošću.|Gledanje vijesti je povezano s anksioznošću.|Češće gledanje vijesti povezano je s većom anksioznošću.'),
      C('case_selection', 'S obzirom na ___ , rezultati se ne mogu generalizovati.', ['mali uzorak', 'malog uzorka', 'malom uzorku'], 0),
    ],
  },
  6: {
    i: 'A support group meeting (invented). // Eine Selbsthilfegruppe (erfunden). // Bir destek grubu toplantısı (uydurma).',
    v: [
      n('voditeljica grupe', 'f', null, 'group facilitator (f.) // die Gruppenleiterin // grup yöneticisi (kadın)'),
      v('podijeliti iskustvo', 'phrase', 'to share an experience // eine Erfahrung teilen // deneyim paylaşmak'),
    ],
    d: dl('Grupa podrške // Selbsthilfegruppe // Destek grubu', 'A support group for relatives of people with dementia; names invented. // Angehörigengruppe Demenz. // Demanslı hastaların yakınları için destek grubu.', [
      ['Voditeljica', 'Dobro došli. Ovdje niko ne mora govoriti. Ko želi, može podijeliti iskustvo; ostali slušaju bez savjeta i bez osuđivanja.', 'Welcome. Nobody has to speak here. Whoever wants can share an experience; the others listen without advice or judgement. // Niemand muss sprechen … ohne Ratschläge und ohne Urteile. // Hoş geldiniz. Burada kimse konuşmak zorunda değil. İsteyen deneyimini paylaşır; diğerleri öğüt vermeden ve yargılamadan dinler.'],
      ['Sanja', 'Mama me jučer nije prepoznala. Znala sam da će doći taj dan, ali … Osjećam se krivom što sam se naljutila.', 'Yesterday Mum didn’t recognise me. I knew the day would come, but … I feel guilty for getting angry. // Mama hat mich nicht erkannt … ich fühle mich schuldig. // Annem dün beni tanımadı. O günün geleceğini biliyordum ama … Sinirlendiğim için suçlu hissediyorum.'],
      ['Voditeljica', 'Hvala vam što ste to podijelili. Ljutnja i krivica su vrlo česti kod onih koji brinu o bolesnim roditeljima. Da li je još neko to osjetio?', 'Thank you for sharing that. Anger and guilt are very common among those caring for ill parents. Has anyone else felt that? // Danke … Wut und Schuld sind häufig. // Paylaştığınız için teşekkürler. Hasta ebeveynlerine bakanlarda öfke ve suçluluk çok yaygındır. Başka hisseden oldu mu?'],
      ['Emir', 'Ja. Mislio sam da sam loš sin. Tek kad sam ovdje čuo druge, shvatio sam da nisam jedini.', 'Me. I thought I was a bad son. Only when I heard others here did I realise I’m not the only one. // Ich dachte, ich sei ein schlechter Sohn … // Ben. Kötü bir evlat olduğumu düşünüyordum. Burada başkalarını dinleyince yalnız olmadığımı anladım.'],
      ['Voditeljica', 'Upravo to je smisao grupe. Ne možemo promijeniti bolest, ali možemo promijeniti to kako se nosimo s njom – i da li smo sami u tome.', 'That is exactly the point of the group. We can’t change the illness, but we can change how we cope with it – and whether we’re alone in it. // Genau das ist der Sinn … // Grubun anlamı tam da bu. Hastalığı değiştiremeyiz ama onunla nasıl başa çıktığımızı – ve bunda yalnız olup olmadığımızı – değiştirebiliriz.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What helped Emir? // Was hat Emir geholfen? // Emir’e ne yardımcı oldu?', ['hearing that others feel the same // zu hören, dass andere dasselbe fühlen // başkalarının da aynı şeyi hissettiğini duymak', 'medication // Medikamente // ilaç', 'advice from the facilitator // Rat der Leiterin // yöneticinin öğüdü'], 0),
      C('speaker_intention', 'Why does the facilitator ask “Da li je još neko to osjetio?” // Warum diese Frage? // Neden bu soruyu soruyor?', ['to normalise the feeling and invite others in // Gefühl normalisieren, andere einbeziehen // duyguyu olağanlaştırıp diğerlerini davet etmek', 'to change the topic // Thema wechseln // konuyu değiştirmek', 'to criticise Sanja // Sanja kritisieren // Sanja’yı eleştirmek'], 0),
      C('dialogue_completion', 'Sanja: „Osjećam se krivom.“ – Facilitator’s best reply: // Beste Antwort? // En iyi cevap?', ['To je razumljivo; mnogi koji brinu o bolesnima osjećaju isto.', 'Ne biste trebali tako misliti.', 'Trebali ste biti strpljiviji.'], 0),
    ],
  },
  7: {
    i: 'Culture: humour as resilience. // Kultur: Humor als Resilienz. // Kültür: dayanıklılık olarak mizah.',
    v: [
      n('mehanizam odbrane', 'm', 'mehanizmi odbrane', 'defence mechanism // der Abwehrmechanismus // savunma mekanizması'),
      v('smijati se kroz suze', 'phrase', 'to laugh through tears // unter Tränen lachen // gözyaşları içinde gülmek'),
    ],
    c: 'In Bosnian culture humour is often described as a way of coping with hardship. Jokes, irony and black humour circulated widely during the war years of the 1990s; during the siege of Sarajevo, for example, satirical texts and jokes about everyday survival were produced, and a group of local authors published an ironic “survival guide” to the besieged city. Psychologists generally regard humour as one of the more adaptive coping strategies: it can create distance from a threatening situation, strengthen group bonds and restore a sense of control. At the same time, humour does not replace professional support for those who need it, and jokes about suffering can hurt if they come from outside or target victims. (General description; the details of the published survival guide should be checked by a reviewer.) // In der bosnischen Kultur gilt Humor oft als Weg, Not zu bewältigen. Witze, Ironie und schwarzer Humor waren in den Kriegsjahren der 1990er weit verbreitet; während der Belagerung Sarajevos entstanden etwa satirische Texte und Witze über das Überleben, und eine Gruppe lokaler Autoren veröffentlichte einen ironischen „Überlebensführer“ für die belagerte Stadt. Psychologen sehen Humor als eher adaptive Bewältigungsstrategie: Distanz, Gruppenzusammenhalt, Gefühl der Kontrolle. Humor ersetzt aber keine professionelle Hilfe, und Witze über Leid können verletzen. (Zu prüfen.) // Bosna kültüründe mizah sıkça zorluklarla başa çıkmanın bir yolu olarak görülür. 1990’ların savaş yıllarında fıkralar, ironi ve kara mizah yaygındı; örneğin Saraybosna kuşatması sırasında gündelik hayatta kalma üzerine hiciv metinleri ve fıkralar ortaya çıktı ve bir grup yerel yazar kuşatılmış şehir için ironik bir “hayatta kalma rehberi” yayımladı. Psikologlar mizahı genellikle uyum sağlayıcı bir başa çıkma stratejisi olarak görür: mesafe yaratır, grup bağlarını güçlendirir, kontrol duygusunu geri verir. Ancak mizah profesyonel desteğin yerini tutmaz ve acıyla ilgili şakalar dışarıdan gelirse ya da kurbanları hedef alırsa incitebilir. (Kontrol edilmelidir.)',
    s: [
      s('Humor nije poricanje stvarnosti, nego način da se ona izdrži.', 'Humour is not a denial of reality but a way of enduring it. // Humor ist kein Leugnen der Wirklichkeit … // Mizah gerçeği inkâr etmek değil, ona dayanmanın bir yoludur.', 'način da se ona izdrži'),
    ],
    xa: 't0 r0',
    x: [
      C('main_idea', 'What is the main claim about humour? // Hauptaussage? // Mizahla ilgili ana iddia?', ['it can be an adaptive coping strategy but has limits // adaptive Strategie mit Grenzen // sınırları olan uyum sağlayıcı bir başa çıkma stratejisi', 'it solves trauma completely // löst Trauma // travmayı tamamen çözer', 'it is always inappropriate // immer unangemessen // her zaman uygunsuz'], 0),
      C('specific_information', 'Which functions of humour do psychologists name? // Welche Funktionen? // Psikologlar hangi işlevleri sayıyor?', ['distance, group bonds, sense of control // Distanz, Zusammenhalt, Kontrolle // mesafe, grup bağları, kontrol duygusu', 'money, fame, power // Geld, Ruhm, Macht // para, şöhret, güç', 'sleep, appetite, memory // Schlaf, Appetit, Gedächtnis // uyku, iştah, hafıza'], 0),
      W('open_question', 'Can jokes about difficult events be appropriate? When, and who may tell them? (80–110 words, hedged) // Dürfen Witze über schwere Ereignisse sein? // Zor olaylar hakkında şaka uygun olabilir mi?', 80, 110, 'Čini mi se da šale o teškim događajima mogu biti primjerene, ali uz određene uslove. Kada ih pričaju oni koji su to iskusili, humor vjerovatno pomaže da se uspostavi distanca i da se zajednica osjeti jačom. Problem nastaje kad šale dolaze izvana, od ljudi koji nisu dijelili tu patnju, ili kad za metu imaju same žrtve. Tada humor lako postaje ponižavanje. Možda je dobro pravilo pitati se: smijem li se s ljudima ili ljudima? Ipak, granica nije uvijek jasna i zavisi od konteksta i vremena.', ck3('bal', 'nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a short research report (250–300 words) on an invented survey. // Kurzer Forschungsbericht über eine erfundene Umfrage. // Uydurma bir anket üzerine kısa rapor.',
    v: [
      n('ograničenja studije', 'n', null, 'limitations of the study (pl.) // die Grenzen der Studie // çalışmanın sınırlılıkları', { n: 'Plural. // Plural. // Çoğul.' }),
      v('na osnovu dobijenih podataka', 'phrase', 'on the basis of the data obtained // auf Grundlage der erhobenen Daten // elde edilen verilere dayanarak', { reg: 'formal' }),
    ],
    s: [
      s('Na osnovu dobijenih podataka ne može se zaključiti da postoji uzročna veza.', 'On the basis of the data obtained it cannot be concluded that there is a causal link. // Auf Grundlage der Daten … // Elde edilen verilere dayanarak nedensel bir bağ olduğu sonucuna varılamaz.', 'Na osnovu dobijenih podataka'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a short research report (250–300 words) on an invented survey about group pressure among students. Sections: aim, method (sample, instrument), results (invented, marked as such), discussion with hedging and cause/effect devices, limitations. // Forschungsbericht (250–300 Wörter). // Araştırma raporu (250–300 kelime).', 250, 300,
        'Grupni pritisak i donošenje odluka kod studenata\n(Ovo je izmišljena studija; svi podaci su izmišljeni za potrebe vježbe.)\n\nCilj. Cilj istraživanja bio je ispitati u kojoj mjeri studenti prve godine mijenjaju svoje odgovore pod uticajem grupe.\n\nMetod. U istraživanju je učestvovalo šezdeset studenata jednog izmišljenog fakulteta. Ispitanici su prvo samostalno odgovarali na deset jednostavnih pitanja, a zatim su ista pitanja dobili u grupi od pet osoba, pri čemu su četiri osobe bile saradnici istraživača i namjerno davale netačne odgovore.\n\nRezultati. U samostalnom dijelu ispitanici su u prosjeku tačno odgovorili na gotovo sva pitanja. U grupnom dijelu više od trećine ispitanika barem jednom je promijenilo tačan odgovor u netačan, u skladu s grupom.\n\nDiskusija. Rezultati upućuju na to da grupni pritisak i kod jednostavnih zadataka može uticati na odgovore. Čini se da je efekat bio izraženiji kod ispitanika koji su ranije izjavili da im je važno da ih grupa prihvati, što bi moglo značiti da potreba za pripadnošću igra određenu ulogu. Ipak, na osnovu dobijenih podataka ne može se zaključiti da postoji uzročna veza, s obzirom na to da nisu kontrolisani drugi faktori, poput umora ili nesigurnosti.\n\nOgraničenja. Uzorak je mali i obuhvata samo jedan fakultet, pa se rezultati ne mogu generalizovati. Osim toga, laboratorijska situacija razlikuje se od stvarnog života. Potrebna su dalja istraživanja na većim i raznovrsnijim uzorcima.',
        ck3('fic', 'nuance', 'nom', 'len'), { rubric: ['task', 'structure', 'formality', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Present research findings orally (2 minutes) with appropriate caution. // Forschungsergebnisse vorsichtig präsentieren. // Araştırma bulgularını temkinle sunun.',
    r: 'ukratko-receno',
    v: [
      v('važno je naglasiti', 'phrase', 'it is important to stress // es ist wichtig zu betonen // vurgulamak gerekir'),
    ],
    s: [
      s('Važno je naglasiti da se radi o malom uzorku.', 'It is important to stress that this is a small sample. // Es ist wichtig zu betonen, dass … // Küçük bir örneklem olduğunu vurgulamak gerekir.', 'Važno je naglasiti'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Present the findings of the invented study from lesson 8 in two minutes to a non-specialist audience: one key result, one possible explanation, one limitation, one practical implication. Use at least three hedging devices. // Präsentiere die Studie in zwei Minuten. // Çalışmayı iki dakikada sunun.', m: 'Dobar dan. Ukratko rečeno, naše izmišljeno istraživanje pitalo je: da li ćemo promijeniti tačan odgovor ako cijela grupa kaže nešto drugo? Rezultati upućuju na to da hoćemo – češće nego što mislimo. Više od trećine studenata barem jednom je popustilo grupi. Moguće objašnjenje je potreba da budemo prihvaćeni. Važno je naglasiti da se radi o malom uzorku i laboratorijskoj situaciji. Ipak, možda vrijedi zapamtiti: kad svi misle isto, nije loše još jednom provjeriti.' }, { rubric: ['task', 'structure', 'vocabulary', 'clarity'] }),
      C('appropriate_response', 'Audience member: “Znači, dokazali ste da su studenti konformisti?” Best answer: // Beste Antwort? // En iyi cevap?', ['Ne bih rekla dokazali – rezultati upućuju na tendenciju u ovom uzorku, ali potrebna su dalja istraživanja.', 'Da, zauvijek.', 'To nije važno.'], 0),
    ],
  },
  10: {
    i: 'Review: social psychology – hedging, cause and consequence. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Zahvaljujući grupnoj podršci, osjećaj krivice se donekle smanjio.', 'Thanks to group support, the feeling of guilt decreased somewhat. // Dank der Gruppe … // Grup desteği sayesinde suçluluk duygusu biraz azaldı.', 'Zahvaljujući'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Svako pretpostavi da će neko drugi reagovati – to je ___.', ['difuzija odgovornosti', 'kolektivno pamćenje', 'empatija'], 0),
      C('correct_sentence_selection', 'Which is appropriately hedged? // Was ist angemessen vorsichtig? // Hangisi uygun ölçüde temkinli?', ['Rezultati upućuju na moguću vezu između stresa i nesanice.', 'Rezultati zauvijek dokazuju da stres uzrokuje sve bolesti.', 'Rezultati možda eventualno nekako možda pokazuju nešto.'], 0),
      Z('fill_blank', '___ nedostatka sna, koncentracija opada.', ['Uslijed :: Uslijed,Zahvaljujući,Pošto'], 'Owing to lack of sleep, concentration drops. // Infolge … // Uykusuzluk nedeniyle …'),
      I('translate_sentence', 'Translate: “It cannot be ruled out that …” // Übersetze. // Çevirin.', 'Ne može se isključiti da …|Ne može se isključiti da'),
      C('reverse_translation', '“collective memory”', ['kolektivno pamćenje', 'kolektivna trauma', 'grupni pritisak'], 0),
    ],
  },
};
