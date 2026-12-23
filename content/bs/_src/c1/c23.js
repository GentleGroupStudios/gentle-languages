// C1 c23 Religija i društvo – Religion and society: balanced argument, abstract ethical vocabulary. Neutral towards all communities.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Vocabulary of religion and society: secularism, freedom of religion, pluralism, religious education. // Wortschatz Religion und Gesellschaft. // Din ve toplum kelimeleri.',
    r: 'sekularan vjerska-zajednica vjernik ateista tolerancija suzivot medjureligijski-dijalog uvjerenje obred',
    v: [
      n('sekularizam', 'm', null, 'secularism // der Säkularismus // laiklik|sekülerizm'),
      n('sloboda vjeroispovijesti', 'f', null, 'freedom of religion // die Religionsfreiheit // din özgürlüğü'),
      n('vjeronauka', 'f', null, 'religious education (school subject) // der Religionsunterricht // din dersi'),
      n('pluralizam', 'm', null, 'pluralism // der Pluralismus // çoğulculuk'),
      n('agnostik', 'm', 'agnostici', 'agnostic // der Agnostiker // agnostik', { n: 'f. agnostikinja. // f. agnostikinja. // Kadın: agnostikinja.' }),
      v('konfesionalan', 'adjective', 'confessional (of one denomination) // konfessionell // mezhepsel|tek inanca dayalı', { f: { f: 'konfesionalna', n: 'konfesionalno' } }),
      n('razdvojenost države i vjere', 'f', null, 'separation of state and religion // die Trennung von Staat und Religion // din ve devlet ayrılığı'),
      v('vjerski neutralan', 'phrase', 'religiously neutral // religiös neutral // dinî açıdan tarafsız'),
      n('praznik', 'm', 'praznici', 'holiday (esp. religious) // der Feiertag // bayram', { id: 'praznik-c1' }),
    ],
    s: [
      s('Ustav garantuje slobodu vjeroispovijesti, ali i pravo da se ne pripada nijednoj vjeri.', 'The constitution guarantees freedom of religion, but also the right not to belong to any religion. // Die Verfassung garantiert Religionsfreiheit, aber auch das Recht, keiner anzugehören. // Anayasa din özgürlüğünü, ama aynı zamanda hiçbir dine mensup olmama hakkını da güvence altına alır.', 'slobodu vjeroispovijesti'),
      s('Pluralizam podrazumijeva da različita uvjerenja imaju jednako pravo na javni glas.', 'Pluralism implies that different beliefs have an equal right to a public voice. // Pluralismus heißt, dass verschiedene Überzeugungen gleiches Gehör haben. // Çoğulculuk, farklı inançların kamusal seste eşit hakka sahip olması demektir.', 'Pluralizam'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['sekularizam', 'načelo da su država i vjerske zajednice odvojene'], ['pluralizam', 'prihvatanje više različitih uvjerenja i stavova'], ['agnostik', 'osoba koja smatra da se o postojanju Boga ne može sigurno znati'], ['konfesionalan', 'koji pripada jednoj određenoj vjeri']], { i: I3.def }),
      C('vocabulary_in_context', 'U nekim školama roditelji mogu birati između ___ i alternativnog predmeta.', ['vjeronauke', 'obreda', 'sekularizma'], 0),
      K('word_categorization', [['principles // Prinzipien // ilkeler', ['sekularizam', 'pluralizam', 'sloboda vjeroispovijesti']], ['religious practice // religiöse Praxis // dinî pratik', ['obred', 'praznik', 'molitva']]]),
      C('synonym_selection', 'sloboda vjeroispovijesti ≈ ?', ['vjerska sloboda', 'vjerska obaveza', 'vjerski praznik'], 0, { i: I3.syn }),
    ],
  },
  2: {
    i: 'Read a balanced overview: religious education in public schools. // Lies einen ausgewogenen Überblick: Religionsunterricht. // Dengeli bir yazı okuyun: okullarda din dersi.',
    v: [
      n('alternativni predmet', 'm', 'alternativni predmeti', 'alternative subject // das Alternativfach // alternatif ders'),
      v('kultura religija', 'phrase', 'culture of religions (non-confessional subject) // Religionskunde // dinler kültürü'),
    ],
    rd: rd2('Vjeronauka u školi: za i protiv', 'article',
      'U Bosni i Hercegovini vjeronauka se u javnim školama uglavnom izvodi kao konfesionalni predmet: učenici pohađaju nastavu svoje vjerske zajednice, koju predaju nastavnici koje te zajednice predlažu. U nekim dijelovima zemlje postoje i alternativni predmeti, poput etike ili kulture religija, koji o različitim vjerama i svjetonazorima govore bez vjerske pripadnosti. Pravila se razlikuju od kantona do kantona i između entiteta.\n\nZagovornici konfesionalne vjeronauke ističu da roditelji imaju pravo da djeca u školi uče o vjeri svoje porodice, da vjeronauka prenosi moralne vrijednosti i da je vjera važan dio kulturnog identiteta. Kritičari, s druge strane, upozoravaju da razdvajanje djece po vjerama na času može pojačati podjele, te da djeca iz porodica koje nisu religiozne ili su mješovite nemaju uvijek dobru alternativu.\n\nPredmet kultura religija često se navodi kao kompromis: učenici zajedno uče o svim vjerama prisutnim u zemlji, kao i o nereligijskim pogledima na svijet. Protivnici tog modela tvrde da on ne može zamijeniti vjersko obrazovanje, a neki se pribojavaju da bi mogao relativizirati vjeru.\n\nIza ove rasprave krije se šire pitanje: kakvu ulogu religija treba imati u javnom prostoru sekularne države? Odgovori se razlikuju, ali gotovo svi učesnici rasprave slažu se u jednome – da škola treba odgajati djecu za poštovanje drugih, bez obzira na uvjerenje.',
      [['pohađati', 'to attend // besuchen // devam etmek'], ['svjetonazor', 'world view // die Weltanschauung // dünya görüşü'], ['zagovornik', 'advocate // der Befürworter // savunucu'], ['pribojavati se', 'to fear somewhat // befürchten // kaygı duymak'], ['odgajati', 'to bring up|educate // erziehen // yetiştirmek']],
      [
        qi('Kakav je pristup teksta?', ['uravnotežen – predstavlja argumente više strana', 'zagovara samo jedno rješenje', 'satiričan'], 0),
        qs('Šta je „kultura religija“ prema tekstu?', ['predmet u kojem učenici zajedno uče o svim vjerama i nereligijskim pogledima', 'vjeronauka jedne zajednice', 'historija jedne crkve'], 0),
        qm('Koji argument navode kritičari konfesionalne vjeronauke?', ['razdvajanje djece može pojačati podjele', 'vjeronauka je preskupa', 'nastavnici ne znaju dovoljno'], 0),
        qt('Prema tekstu, pravila su ista u cijeloj zemlji.', 1),
        qv('„Svjetonazor“ znači …', ['ukupan pogled na svijet i život', 'svjetska karta', 'nazor u školi'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'kako je vjeronauka uređena'], ['2. pasus', 'argumenti za i protiv'], ['3. pasus', 'kompromisni model i njegovi kritičari'], ['4. pasus', 'šire pitanje i zajednički cilj']], { i: I3.head }),
      C('long_reading', 'What do almost all participants agree on, according to the text? // Worin sind sich alle einig? // Neredeyse herkes neyde hemfikir?', ['school should teach respect for others // Respekt vor anderen // okul başkalarına saygıyı öğretmeli', 'religion should be banned from schools // Religion verbieten // din okuldan yasaklanmalı', 'only one model is possible // nur ein Modell // tek bir model mümkün'], 0),
    ],
  },
  3: {
    i: 'Balanced argument: s jedne strane … s druge strane, zagovornici ističu … kritičari upozoravaju … // Ausgewogene Argumentation. // Dengeli argüman.',
    r: 's-jedne-strane treba-imati-u-vidu',
    v: [
      v('zagovornici ističu', 'phrase', 'advocates point out // Befürworter betonen // savunucular vurguluyor'),
      v('kritičari upozoravaju', 'phrase', 'critics warn // Kritiker warnen // eleştirmenler uyarıyor'),
    ],
    s: [
      s('Zagovornici ističu pravo roditelja, dok kritičari upozoravaju na moguće podjele.', 'Advocates point to the parents’ right, while critics warn of possible divisions. // Befürworter betonen das Elternrecht, Kritiker warnen vor Spaltung. // Savunucular ebeveyn hakkını vurgularken eleştirmenler olası bölünmelere karşı uyarıyor.', 'Zagovornici ističu'),
      s('Treba imati u vidu da se situacija razlikuje od kantona do kantona.', 'It should be borne in mind that the situation differs from canton to canton. // Man sollte bedenken, dass es je nach Kanton anders ist. // Durumun kantondan kantona değiştiği göz önünde bulundurulmalı.', 'Treba imati u vidu'),
    ],
    g: gn('bs-g-argument-structure', 'A balanced argument presents positions fairly before evaluating: introduce the issue (Pitanje … izaziva oprečna mišljenja), position A (Zagovornici ističu / smatraju …), position B (Kritičari, s druge strane, upozoravaju …), weighing (Oba argumenta imaju težinu: …; Treba imati u vidu …), and a qualified conclusion (Čini se da bi kompromis … mogao …). Use the same neutral verbs for both sides; avoid loaded words (fanatici, bezbožnici); attribute views to groups precisely (dio roditelja, neki teolozi). // Ausgewogene Argumentation: Frage, Position A, Position B, Abwägung, eingeschränktes Fazit; gleiche neutrale Verben für beide Seiten; keine wertenden Wörter; präzise Zuschreibung. // Dengeli argüman: sorun, A görüşü, B görüşü, tartma, sınırlı sonuç; iki taraf için aynı tarafsız fiiller; yüklü sözcük yok; görüşleri tam olarak atfetme.',
      [['Oba argumenta imaju težinu, pa bi rješenje moralo uzeti u obzir obje strane.', 'Both arguments carry weight, so a solution would have to take both sides into account. // Beide Argumente haben Gewicht … // Her iki argümanın da ağırlığı var, bu yüzden çözüm iki tarafı da dikkate almalı.']]),
    xa: 'o1 t0',
    x: [
      O('sentence_ordering', 'Order the parts of a balanced paragraph. // Ordne den ausgewogenen Absatz. // Dengeli paragrafı sıralayın.', 'Pitanje vjeronauke u školama izaziva oprečna mišljenja. || Zagovornici ističu pravo roditelja na vjersko obrazovanje djece. || Kritičari, s druge strane, upozoravaju na podjele među učenicima. || Oba argumenta imaju težinu. || Čini se da bi kompromisni model mogao pomiriti obje strane.'),
      C('correct_sentence_selection', 'Which sentence is balanced and precise? // Welcher Satz ist ausgewogen? // Hangi cümle dengeli ve kesin?', ['Dio roditelja smatra da je vjeronauka važna, dok drugi preferiraju alternativni predmet.', 'Svi normalni ljudi žele vjeronauku.', 'Samo fanatici žele vjeronauku.'], 0),
      I('sentence_transformation', 'Neutralise: “Bezbožnici žele izbaciti vjeronauku.” // Neutralisieren. // Tarafsızlaştırın.', 'Neki roditelji žele da se vjeronauka ukine.|Neki građani smatraju da vjeronauku treba ukinuti.|Dio građana zagovara ukidanje vjeronauke.'),
      Z('multiple_blanks', 'S jedne ___, vjera je dio identiteta; s druge ___, škola treba biti prostor za sve.', ['strane :: strane,strana,stranu', 'strane :: strane,strani,stranom'], 'On the one hand … on the other … // Einerseits … andererseits … // Bir yandan … öte yandan …'),
    ],
  },
  4: {
    i: 'Listen to an invented radio conversation between a theologian and a sociologist. // Hör ein erfundenes Gespräch. // Uydurma bir radyo sohbeti dinleyin.',
    v: [
      n('teolog', 'm', 'teolozi', 'theologian // der Theologe // ilahiyatçı', { n: 'f. teologinja. // f. teologinja. // Kadın: teologinja.' }),
      n('sociolog', 'm', 'sociolozi', 'sociologist // der Soziologe // sosyolog', { id: 'sociolog-c1' }),
      n('religioznost', 'f', null, 'religiosity // die Religiosität // dindarlık'),
    ],
    s: [
      s('Sociologinja razlikuje religioznost kao ličnu vjeru od religije kao znaka pripadnosti.', 'The sociologist distinguishes religiosity as personal faith from religion as a sign of belonging. // Die Soziologin unterscheidet Religiosität und Religion als Zugehörigkeit. // Sosyolog kişisel inanç olarak dindarlığı aidiyet işareti olarak dinden ayırıyor.', 'religioznost'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What distinction does the sociologist make? // Welche Unterscheidung? // Sosyolog hangi ayrımı yapıyor?', ['between personal faith and religion as a marker of belonging // persönlicher Glaube vs. Zugehörigkeit // kişisel inanç ile aidiyet işareti olarak din arasında', 'between rich and poor // arm und reich // zengin ve fakir', 'between cities and villages // Stadt und Land // şehir ve köy'], 0, { i: LISTEN, a: 'Ovo je izmišljen razgovor. – Sociologinja: U istraživanjima se pokazuje da mnogi ljudi sebe opisuju kao vjernike, ali kada ih pitate koliko često se mole ili idu u bogomolju, odgovori su vrlo različiti. Zato razlikujem religioznost, kao ličnu vjeru i praksu, od religije kao znaka pripadnosti zajednici. – Teolog: Slažem se da je ta razlika korisna. Ali ne bih rekao da je pripadnost manje vrijedna. Za mnoge ljude zajednica, praznici i običaji su upravo put ka vjeri. – Sociologinja: To je fer primjedba. Možda je problem samo kada se pripadnost koristi da bi se drugi isključili.' }),
      C('speaker_intention', 'How does the sociologist react to the theologian’s objection? // Wie reagiert die Soziologin? // Sosyolog itiraza nasıl tepki veriyor?', ['she accepts it as fair and refines her point // sie akzeptiert und präzisiert // adil bulup görüşünü inceltiyor', 'she rejects it // sie lehnt ab // reddediyor', 'she changes the topic // sie wechselt das Thema // konuyu değiştiriyor'], 0, { a: 'To je fer primjedba. Možda je problem samo kada se pripadnost koristi da bi se drugi isključili.' }),
      Z('listen_complete', 'Za mnoge ljude zajednica, praznici i običaji su upravo ___ ka vjeri.', ['put :: put,zid,kraj'], 'For many people community, holidays and customs are exactly the path to faith. // … der Weg zum Glauben. // … inanca giden yol.', { i: LISTEN, a: 'Za mnoge ljude zajednica, praznici i običaji su upravo put ka vjeri.' }),
      I('listen_type', I3.listen, 'To je fer primjedba.', { a: 'To je fer primjedba.' }),
    ],
  },
  5: {
    i: 'Abstract ethical vocabulary: milosrđe, pravednost, savjest, dostojanstvo, odgovornost prema drugima. // Abstrakter ethischer Wortschatz. // Soyut etik sözcükler.',
    r: 'dostojanstvo savjest etika pravednost',
    v: [
      n('milosrđe', 'n', null, 'mercy|charity // die Barmherzigkeit // merhamet'),
      n('poniznost', 'f', null, 'humility // die Demut // alçakgönüllülük'),
      n('solidarnost', 'f', null, 'solidarity // die Solidarität // dayanışma', { id: 'solidarnost-c1' }),
    ],
    s: [
      s('Milosrđe i pravednost zajedničke su vrijednosti mnogih vjerskih i nevjerskih etika.', 'Mercy and justice are shared values of many religious and non-religious ethics. // Barmherzigkeit und Gerechtigkeit sind gemeinsame Werte vieler Ethiken. // Merhamet ve hakkaniyet birçok dinî ve dinî olmayan etiğin ortak değerleridir.', 'Milosrđe'),
      s('Poniznost ne znači slabost, nego svijest o vlastitim granicama.', 'Humility does not mean weakness but awareness of one’s own limits. // Demut heißt nicht Schwäche, sondern Bewusstsein eigener Grenzen. // Alçakgönüllülük zayıflık değil, kendi sınırlarının bilincidir.', 'Poniznost'),
    ],
    g: gn('bs-g-abstract-nouns', 'Ethical discourse relies on abstract nouns: -ost (pravednost, poniznost, solidarnost, odgovornost), -đe/-će (milosrđe, sažaljenje), -stvo (dostojanstvo, bratstvo, čovječanstvo). Pravda (justice as a system, what is due) vs. pravednost (fairness as a quality or virtue). Typical collocations: pokazati milosrđe, poštovati dostojanstvo, osjećaj pravednosti, grižnja savjesti, iz solidarnosti s(a) + instr. In balanced writing, ethical nouns let you discuss values without attributing them to only one group. // Ethik-Abstrakta: -ost, -đe, -stvo; pravda (System) vs. pravednost (Tugend); Kollokationen: pokazati milosrđe, grižnja savjesti, iz solidarnosti s … // Etik soyut isimler: -ost, -đe, -stvo; pravda (sistem) – pravednost (erdem); eşdizimler: pokazati milosrđe, grižnja savjesti, iz solidarnosti s …',
      [['Iz solidarnosti s porodicama, komšije su organizovale zajedničku pomoć.', 'Out of solidarity with the families, the neighbours organised joint help. // Aus Solidarität mit den Familien … // Ailelerle dayanışma içinde komşular ortak yardım örgütledi.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['grižnja', 'savjesti'], ['pokazati', 'milosrđe'], ['poštovati', 'dostojanstvo'], ['osjećaj', 'pravednosti']], { i: 'Match the collocations. // Kollokationen zuordnen. // Eşdizimleri eşleştirin.' }),
      C('correct_sentence_selection', 'Which uses “pravednost” (virtue) rather than “pravda” (system)? // pravednost statt pravda? // pravda değil pravednost?', ['Cijenim njenu pravednost prema svim učenicima.', 'Ministarstvo pravde objavilo je izvještaj.', 'Tražimo pravdu na sudu.'], 0),
      Z('affix_exercise', 'Ponizn___ i solidarn___ su vrline.', ['ost :: ost,ota,stvo', 'ost :: ost,stvo,nje'], 'Humility and solidarity are virtues. // Demut und Solidarität sind Tugenden. // Alçakgönüllülük ve dayanışma erdemdir.'),
      I('complete_sentence', 'Complete: “Kad je slagao, osjetio je grižnju ___.” // Ergänze. // Tamamlayın.', 'savjesti'),
    ],
  },
  6: {
    i: 'Debating values respectfully: a seminar discussion (invented). // Werte respektvoll debattieren. // Değerleri saygıyla tartışmak.',
    r: 'uz-duzno-postovanje',
    v: [
      v('ne bih generalizovao', 'phrase', 'I wouldn’t generalise // ich würde nicht verallgemeinern // genelleme yapmazdım'),
    ],
    d: dl('Vrijednosti // Werte // Değerler', 'An invented seminar: students Amar (religious), Petra (agnostic) and Dino (moderator). // Erfundenes Seminar. // Uydurma seminer.', [
      ['Dino', 'Pitanje za danas: može li čovjek biti moralan bez vjere?', 'Today’s question: can a person be moral without religion? // Kann man ohne Religion moralisch sein? // Bugünün sorusu: insan dinsiz ahlaklı olabilir mi?'],
      ['Petra', 'Ja mislim da može. Ja nisam religiozna, ali imam savjest, pomažem ljudima i ne lažem – bar se trudim.', 'I think so. I’m not religious, but I have a conscience, I help people and I don’t lie – at least I try. // Ich glaube ja … // Bence olabilir. Dindar değilim ama vicdanım var, insanlara yardım ederim, yalan söylemem – en azından çabalarım.'],
      ['Amar', 'Uz dužno poštovanje, ne bih rekao da ti nisi moralna. Ali za mene vjera daje temelj – razlog zašto je nešto dobro, a ne samo osjećaj.', 'With all due respect, I wouldn’t say you’re not moral. But for me faith gives the foundation – the reason why something is good, not just a feeling. // Bei allem Respekt … für mich gibt der Glaube das Fundament. // Tüm saygımla, ahlaklı olmadığını söylemem. Ama bana göre inanç bir temel veriyor – bir şeyin neden iyi olduğunun gerekçesini, sadece duygu değil.'],
      ['Petra', 'Razumijem. Samo ne bih generalizovala – i vjernici i nevjernici mogu biti dobri ili loši ljudi.', 'I understand. I just wouldn’t generalise – believers and non-believers can both be good or bad people. // Ich würde nur nicht verallgemeinern … // Anlıyorum. Sadece genelleme yapmazdım – inananlar da inanmayanlar da iyi ya da kötü olabilir.'],
      ['Amar', 'Tu se slažem. Možda se razlikujemo u tome odakle dolaze vrijednosti, a ne u tome koje su.', 'I agree there. Perhaps we differ in where values come from, not in what they are. // Da stimme ich zu. Wir unterscheiden uns vielleicht in der Herkunft der Werte. // Orada katılıyorum. Belki değerlerin kaynağında ayrılıyoruz, ne olduklarında değil.'],
      ['Dino', 'Odlično – to je zapravo važan zaključak. Hvala vam oboma.', 'Great – that is actually an important conclusion. Thank you both. // Ein wichtiges Fazit. Danke euch beiden. // Harika – bu aslında önemli bir sonuç. İkinize de teşekkürler.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What conclusion do Amar and Petra reach? // Zu welchem Schluss kommen sie? // Hangi sonuca varıyorlar?', ['they differ on the source of values, not on the values // Herkunft, nicht Inhalt // değerlerin kaynağında farklılar, değerlerin kendisinde değil', 'religion is necessary for morality // Religion ist nötig // ahlak için din gerekli', 'nobody is moral // niemand ist moralisch // kimse ahlaklı değil'], 0),
      C('speaker_intention', 'What does Amar do with “Uz dužno poštovanje, ne bih rekao da ti nisi moralna”? // Was tut Amar? // Amar ne yapıyor?', ['he avoids a personal attack before stating his view // vermeidet persönlichen Angriff // görüşünü söylemeden önce kişisel saldırıdan kaçınıyor', 'he insults Petra // beleidigt // Petra’yı aşağılıyor', 'he agrees completely // stimmt völlig zu // tamamen katılıyor'], 0),
      R('roleplay', 'In a seminar, someone claims “Religija je uzrok svih ratova.” Respond respectfully, question the generalisation and give a nuanced view. // Antworte respektvoll und differenziert. // Saygılı ve incelikli yanıt verin.', [
        ['Kolega', 'Religija je uzrok svih ratova, to je jasno.', 'Religion is the cause of all wars, that’s clear. // Religion ist die Ursache aller Kriege. // Din tüm savaşların nedeni, bu açık.'],
        ['Ti', '…', { o: ['Uz dužno poštovanje, ne bih generalizovao. Ratovi imaju političke, ekonomske i druge uzroke, a religija se ponekad zloupotrebljava.', 'Potpuno si u pravu.', 'To je glupost.'], c: 0 }],
        ['Kolega', 'Dobro, ali religija često daje opravdanje.', 'OK, but religion often provides a justification. // Aber Religion liefert oft Rechtfertigung. // Tamam ama din çoğu zaman gerekçe sağlıyor.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: the waqf (vakuf) heritage – endowments that built Bosnian towns. // Kultur: Vakuf-Erbe. // Kültür: vakıf mirası.',
    r: 'vakuf zaduzbina vakufnama',
    v: [
      n('vakif', 'm', 'vakifi', 'founder of a waqf // der Stifter eines Waqf // vakıf kurucusu', { reg: 'technical' }),
    ],
    c: 'A vakuf (waqf, from Arabic) is an Islamic endowment: property such as land, shops or buildings that a founder (vakif) permanently dedicates to a charitable or public purpose – mosques, schools, libraries, fountains, bridges, soup kitchens. The terms are laid down in a deed called vakufnama. In the Ottoman period many Bosnian towns grew around such endowments. The best-known example is the waqf of Gazi Husrev-beg in Sarajevo (16th century), which funded the mosque, the medresa, a library, a covered market and other buildings, and which still exists as an institution today. Other religious communities in Bosnia and Herzegovina also have traditions of endowments and charitable foundations (for example church foundations and zadužbine). The concept shows how religious ideas of charity shaped public space and urban life. (Details to be checked by a reviewer.) // Ein Vakuf (Waqf) ist eine islamische Stiftung: Besitz, den ein Stifter (vakif) dauerhaft einem wohltätigen oder öffentlichen Zweck widmet – Moscheen, Schulen, Bibliotheken, Brunnen, Brücken. Die Bedingungen stehen in der Stiftungsurkunde (vakufnama). Viele bosnische Städte wuchsen um solche Stiftungen. Bekanntestes Beispiel: der Vakuf von Gazi Husrev-beg in Sarajevo (16. Jh.), der Moschee, Medresa, Bibliothek und Markthalle finanzierte und bis heute besteht. Auch andere Religionsgemeinschaften kennen Stiftungstraditionen (z. B. zadužbine). (Zu prüfen.) // Vakıf, bir kurucunun (vakif) arazi, dükkân ya da binaları kalıcı olarak hayır ya da kamu amacına adadığı İslami bir kurumdur – camiler, okullar, kütüphaneler, çeşmeler, köprüler, aşevleri. Şartlar vakfiyede (vakufnama) belirtilir. Osmanlı döneminde birçok Bosna şehri bu vakıfların çevresinde büyüdü. En bilinen örnek Saraybosna’daki Gazi Hüsrev Bey vakfıdır (16. yüzyıl); cami, medrese, kütüphane, bedesten ve diğer yapıları finanse etti ve kurum olarak bugün de varlığını sürdürüyor. BiH’deki diğer dinî toplulukların da vakıf ve hayır kuruluşu gelenekleri vardır (ör. zadužbine). (Kontrol edilmelidir.)',
    s: [
      s('Prema vakufnami, prihodi od dućana išli su za održavanje škole i biblioteke.', 'According to the waqf deed, the income from the shops went to the upkeep of the school and library. // Laut Stiftungsurkunde gingen die Einnahmen an Schule und Bibliothek. // Vakfiyeye göre dükkânların gelirleri okul ve kütüphanenin bakımına gidiyordu.', 'vakufnami'),
    ],
    xa: 't0 r0',
    x: [
      C('specific_information', 'What is a “vakufnama”? // Was ist eine „vakufnama“? // “vakufnama” nedir?', ['the deed of an endowment // die Stiftungsurkunde // vakfiye', 'a mosque // eine Moschee // bir cami', 'a holiday // ein Feiertag // bir bayram'], 0),
      C('true_false', 'According to the note, endowment traditions exist only in one religious community. // Nur eine Gemeinschaft kennt Stiftungen. // Yalnızca bir toplulukta vakıf geleneği var.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      W('open_question', 'Is there a tradition of charitable foundations in your country? Compare with the vakuf (70–100 words). // Gibt es Stiftungstraditionen bei dir? // Ülkenizde hayır vakfı geleneği var mı?', 70, 100, 'U Turskoj je tradicija vakufa veoma stara i dobro poznata – mnoge džamije, česme i bolnice iz osmanskog perioda nastale su kao vakufi, a i danas postoji generalna uprava za vakufe. Zanimljivo mi je da su u Bosni vakufi takođe oblikovali gradove, recimo Sarajevo. Danas su u Turskoj popularne i moderne fondacije koje finansiraju stipendije. Mislim da je zajednička ideja ista: bogatstvo pojedinca treba služiti zajednici.', ck3('nuance', 'facts', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a balanced argumentative essay (280–330 words) on religion in public life. // Schreib einen ausgewogenen Essay. // Dengeli bir deneme yazın.',
    v: [
      v('oprečna mišljenja', 'phrase', 'conflicting opinions // gegensätzliche Meinungen // birbirine zıt görüşler'),
      v('imajući sve to u vidu', 'phrase', 'taking all this into account // in Anbetracht all dessen // tüm bunları göz önünde bulundurarak', { reg: 'formal' }),
    ],
    s: [
      s('Imajući sve to u vidu, čini se da nijedno jednostavno rješenje ne zadovoljava sve strane.', 'Taking all this into account, it seems that no simple solution satisfies all sides. // In Anbetracht all dessen … // Tüm bunları göz önünde bulundurarak hiçbir basit çözümün tüm tarafları tatmin etmediği görülüyor.', 'Imajući sve to u vidu'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a balanced argumentative essay (280–330 words) on one question: “Trebaju li vjerski praznici biti neradni dani za sve?” or “Treba li škola nuditi vjeronauku ili kulturu religija?” Present both positions fairly with neutral verbs, weigh them, and give a qualified conclusion. Avoid loaded words and generalisations about any community. // Ausgewogener Essay (280–330 Wörter). // Dengeli deneme (280–330 kelime).', 280, 330,
        'Trebaju li vjerski praznici biti neradni dani za sve?\n\nU društvima u kojima žive pripadnici više vjerskih zajednica, pitanje neradnih dana izaziva oprečna mišljenja. Treba li država kao neradne dane za sve građane proglasiti praznike jedne ili više vjera, ili bi svako trebao imati pravo na slobodan dan za svoj praznik?\n\nZagovornici zajedničkih neradnih dana ističu da praznici nisu samo vjerski, nego i kulturni događaji. Kada svi imaju slobodno, komšije se mogu međusobno posjećivati i čestitati, što jača suživot. Osim toga, takav sistem je jednostavan za poslodavce i škole.\n\nKritičari, s druge strane, upozoravaju da bi previše zajedničkih praznika moglo opteretiti privredu, te da država koja je sekularna ne bi trebala davati prednost nijednoj vjeri. Neki predlažu model po kojem svaki zaposlenik ima pravo na određen broj slobodnih dana za praznike svoje vjere ili uvjerenja – što bi uključilo i one koji nisu religiozni.\n\nOba argumenta imaju težinu. Zajednički praznici mogu biti simbol poštovanja, ali i izvor osjećaja isključenosti ako se neki praznici priznaju, a drugi ne. Individualni model je pravedniji prema manjinama, ali može otežati organizaciju rada i umanjiti zajedničko slavlje.\n\nImajući sve to u vidu, čini mi se da bi kombinacija mogla biti najbolje rješenje: mali broj zajedničkih državnih praznika i fleksibilni slobodni dani za vjerske praznike svakog pojedinca. Takav model ne bi riješio sve nesuglasice, ali bi poštovao i slobodu vjeroispovijesti i načelo jednakosti.\n\nNa kraju, možda nije presudno koliko dana imamo slobodno, nego kako ih provodimo – i da li ih koristimo da bolje upoznamo jedni druge.',
        ck3('bal', 'counter', 'nuance', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Moderate a values discussion: give the floor fairly, summarise positions, find common ground. // Eine Wertediskussion moderieren. // Bir değerler tartışmasını yönetin.',
    v: [
      v('zajednički imenitelj', 'phrase', 'common denominator // gemeinsamer Nenner // ortak payda'),
      v('da sumiram stavove', 'phrase', 'to sum up the positions // um die Positionen zusammenzufassen // görüşleri özetlemek gerekirse'),
    ],
    s: [
      s('Da sumiram stavove: razlikujemo se u argumentima, ali zajednički imenitelj je poštovanje.', 'To sum up the positions: we differ in our arguments, but the common denominator is respect. // Zusammengefasst: … gemeinsamer Nenner ist Respekt. // Görüşleri özetlemek gerekirse: argümanlarımız farklı ama ortak payda saygı.', 'zajednički imenitelj'),
    ],
    xa: 'r0',
    x: [
      R('interactive_conversation', 'Moderate a short panel (religious representative, atheist activist, teacher) on “Treba li škola slaviti vjerske praznike?”. Give the floor, summarise, and name a common denominator. // Moderiere ein Panel. // Bir paneli yönetin.', [
        ['Predstavnik zajednice', 'Praznici su dio naše tradicije i djeca ih trebaju upoznati.', 'Holidays are part of our tradition and children should get to know them. // Feiertage gehören zur Tradition. // Bayramlar geleneğimizin parçası, çocuklar onları tanımalı.'],
        ['Aktivistkinja', 'Ali škola je javna ustanova i ne smije nikoga isključivati.', 'But the school is a public institution and must not exclude anyone. // Die Schule darf niemanden ausschließen. // Ama okul kamu kurumudur, kimseyi dışlamamalı.'],
        ['Ti', '…', true],
        ['Nastavnica', 'Kod nas djeca predstavljaju praznike svih vjera, i to dobro funkcioniše.', 'In our school children present the holidays of all religions, and it works well. // Bei uns stellen Kinder alle Feste vor. // Bizde çocuklar tüm dinlerin bayramlarını tanıtıyor ve iyi işliyor.'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'A panellist interrupts another for the third time. You say: // Ein Teilnehmer unterbricht zum dritten Mal. // Bir panelist üçüncü kez söz kesiyor.', ['Molim vas, pustimo koleginicu da završi, a onda ćete dobiti riječ.', 'Šutite!', 'Dobro, pričajte vi.'], 0),
    ],
  },
  10: {
    i: 'Review: religion and society vocabulary, balanced argument, ethical nouns. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Sekularna država ne daje prednost nijednoj vjeri, ali poštuje slobodu svake.', 'A secular state gives no preference to any religion, but respects the freedom of each. // Ein säkularer Staat bevorzugt keine Religion … // Laik devlet hiçbir dine öncelik vermez ama her birinin özgürlüğüne saygı duyar.', 'Sekularna država'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Osoba koja smatra da se o postojanju Boga ne može sigurno znati je ___.', ['agnostik', 'teolog', 'vakif'], 0),
      C('correct_sentence_selection', 'Which sentence attributes a view precisely? // Welcher Satz schreibt präzise zu? // Hangisi görüşü kesin olarak atfediyor?', ['Dio roditelja u ovoj školi zagovara alternativni predmet.', 'Svi roditelji to žele.', 'Oni uvijek tako misle.'], 0),
      Z('fill_blank', 'Uz dužno ___, ne slažem se s vama.', ['poštovanje :: poštovanje,poštovanja,poštovanju'], 'With all due respect, I disagree with you. // Bei allem Respekt … // Tüm saygımla size katılmıyorum.'),
      I('translate_sentence', 'Translate: “Both arguments carry weight.” // Übersetze. // Çevirin.', 'Oba argumenta imaju težinu.|Oba argumenta su važna.'),
      C('synonym_selection', 'milosrđe ≈ ?', ['samilost, dobrota prema drugima', 'pravda', 'savjest'], 0, { i: I3.syn }),
    ],
  },
};
