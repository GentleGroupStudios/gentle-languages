// C1 c10 Država i pravo – State and law (neutral description of the constitutional order)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Constitutional and legal vocabulary: separation of powers, chambers, official gazette, final judgment. // Verfassungs- und Rechtswortschatz. // Anayasa ve hukuk kelimeleri.',
    r: 'ustav nadleznost ustavni-sud entitet predsjednistvo zakonodavna-vlast izvrsna-vlast',
    v: [
      n('podjela vlasti', 'f', null, 'separation of powers // die Gewaltenteilung // kuvvetler ayrılığı'),
      n('sudska vlast', 'f', null, 'judicial power|the judiciary // die Judikative // yargı erki'),
      n('Parlamentarna skupština', 'f', null, 'Parliamentary Assembly (of BiH) // die Parlamentarische Versammlung // Parlamento Meclisi'),
      n('Predstavnički dom', 'm', null, 'House of Representatives // das Repräsentantenhaus|das Abgeordnetenhaus // Temsilciler Meclisi'),
      n('Dom naroda', 'm', null, 'House of Peoples // das Haus der Völker // Halklar Meclisi'),
      n('Službeni glasnik', 'm', null, 'Official Gazette // das Amtsblatt // Resmî Gazete'),
      v('pravosnažan', 'adjective', 'final (legally binding, no appeal possible) // rechtskräftig // kesinleşmiş', { f: { f: 'pravosnažna', n: 'pravosnažno' } }),
      n('okrivljeni', 'm', 'okrivljeni', 'the accused|defendant (before indictment is confirmed) // der Beschuldigte // sanık', { n: 'Adjectival noun: okrivljenog, okrivljenom. // Substantiviertes Adjektiv. // Sıfat kökenli isim.' }),
      n('branilac', 'm', 'branioci', 'defence counsel // der Verteidiger // müdafi', { n: 'Gen. branioca. // Gen. branioca. // -in hâli branioca.' }),
      v('nezakonit', 'adjective', 'unlawful|illegal // rechtswidrig // hukuka aykırı', { f: { f: 'nezakonita', n: 'nezakonito' } }),
    ],
    s: [
      s('Zakon stupa na snagu osmog dana od dana objavljivanja u Službenom glasniku.', 'The law enters into force on the eighth day after publication in the Official Gazette. // Das Gesetz tritt am achten Tag nach Veröffentlichung im Amtsblatt in Kraft. // Kanun Resmî Gazete’de yayımlandığı günden itibaren sekizinci gün yürürlüğe girer.', 'Službenom glasniku'),
      s('Presuda još nije pravosnažna, jer branilac okrivljenog ima pravo na žalbu.', 'The judgment is not yet final, because the defendant’s counsel has the right to appeal. // Das Urteil ist noch nicht rechtskräftig, da der Verteidiger Berufung einlegen kann. // Karar henüz kesinleşmedi, çünkü sanığın müdafinin itiraz hakkı var.', 'pravosnažna'),
    ],
    xa: 'o1 t0 d1',
    x: [
      K('word_categorization', [['legislative // Legislative // yasama', ['Predstavnički dom', 'Dom naroda', 'Parlamentarna skupština']], ['judiciary // Judikative // yargı', ['Ustavni sud', 'branilac', 'pravosnažna presuda']]]),
      M('definition_matching', [['podjela vlasti', 'načelo da zakonodavna, izvršna i sudska vlast budu odvojene'], ['pravosnažan', 'onaj protiv kojeg više nema redovne žalbe'], ['Službeni glasnik', 'publikacija u kojoj se objavljuju propisi'], ['branilac', 'advokat koji brani okrivljenog']], { i: I3.def }),
      C('vocabulary_in_context', 'Odluka je ___, jer je protivna zakonu.', ['nezakonita', 'pravosnažna', 'zakonodavna'], 0),
      C('antonym_selection', 'zakonit ↔ ?', ['nezakonit', 'pravosnažan', 'okrivljen'], 0, { i: I3.ant }),
    ],
  },
  2: {
    i: 'Read a neutral overview of the constitutional order of Bosnia and Herzegovina. // Lies einen neutralen Überblick über die Verfassungsordnung. // Anayasal düzene tarafsız bir bakış okuyun.',
    r: 'konstitutivni-narod',
    v: [
      n('aneks', 'm', 'aneksi', 'annex // der Anhang|das Annex // ek', { n: 'Also prilog. // Auch prilog. // prilog da denir.' }),
      n('rotacija', 'f', null, 'rotation // die Rotation // dönüşümlü görev'),
    ],
    rd: rd2('Kako je uređena država?', 'academic',
      'Ustav Bosne i Hercegovine nastao je kao Aneks 4 Općeg okvirnog sporazuma za mir, poznatijeg kao Dejtonski mirovni sporazum, koji je parafiran u Daytonu u novembru 1995., a potpisan u Parizu 14. decembra 1995. godine. Zbog toga se često ističe da je ustav nastao u posebnim okolnostima, kao dio mirovnog rješenja.\n\nDržava se sastoji od dva entiteta – Federacije Bosne i Hercegovine i Republike Srpske – te Brčko distrikta. Ustav kao konstitutivne narode navodi Bošnjake, Hrvate i Srbe, a uz njih i Ostale i građane.\n\nNa državnom nivou Predsjedništvo ima tri člana, koji se biraju na četiri godine, a predsjedavajući se mijenja po principu rotacije. Zakonodavnu vlast ima Parlamentarna skupština s dva doma: Predstavničkim domom i Domom naroda. Ustavni sud BiH odlučuje o usklađenosti propisa s ustavom.\n\nNadležnosti su podijeljene između države i entiteta, a u Federaciji i kantona. Ustav predviđa i direktnu primjenu Evropske konvencije o ljudskim pravima. O tome koliko je ovaj sistem funkcionalan, i da li ga treba mijenjati, u javnosti postoje vrlo različita mišljenja.',
      [['parafirati', 'to initial (a treaty) // paraphieren // parafe etmek'], ['okolnost', 'circumstance // der Umstand // koşul|durum'], ['predsjedavajući', 'chair (presiding member) // der Vorsitzende // başkan (dönem başkanı)'], ['usklađenost', 'conformity|compliance // die Übereinstimmung // uygunluk'], ['direktna primjena', 'direct application // die unmittelbare Anwendung // doğrudan uygulama']],
      [
        qi('Kakav je tekst po namjeri?', ['informativan i neutralan pregled', 'politički govor', 'satirična kolumna'], 0),
        qs('Koji aneks mirovnog sporazuma je Ustav BiH?', ['Aneks 4', 'Aneks 1', 'Aneks 10'], 0),
        qm('Koliko domova ima Parlamentarna skupština?', ['dva', 'jedan', 'tri'], 0),
        qt('Prema tekstu, svi se slažu da sistem treba ostati isti.', 1),
        qv('„Princip rotacije“ znači da se predsjedavajući …', ['mijenja po određenom redu', 'bira doživotno', 'nikad ne mijenja'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'nastanak ustava'], ['2. pasus', 'sastav države i konstitutivni narodi'], ['3. pasus', 'institucije na državnom nivou'], ['4. pasus', 'podjela nadležnosti i otvorena pitanja']], { i: I3.head }),
      C('contextual_vocabulary', '„Parafiran u Daytonu, potpisan u Parizu“ – „parafirati“ znači …', ['staviti inicijale i potvrditi dogovoreni tekst', 'odbiti sporazum', 'prevesti sporazum'], 0),
    ],
  },
  3: {
    i: 'Legal style: Ako zakonom nije drugačije propisano …, shall-sentences with “se” and present tense. // Rechtssprache: Ako zakonom nije drugačije propisano … // Hukuk dili: Ako zakonom nije drugačije propisano …',
    r: 'propisati',
    v: [
      v('ako zakonom nije drugačije propisano', 'phrase', 'unless otherwise provided by law // sofern gesetzlich nicht anders bestimmt // kanunda aksi belirtilmedikçe', { reg: 'formal' }),
      v('smatra se', 'phrase', 'is deemed|is considered (legal) // gilt als // … sayılır', { id: 'smatra-se-legal', reg: 'formal' }),
    ],
    s: [
      s('Ako zakonom nije drugačije propisano, rok za žalbu je petnaest dana.', 'Unless otherwise provided by law, the deadline for an appeal is fifteen days. // Sofern gesetzlich nicht anders bestimmt, beträgt die Berufungsfrist fünfzehn Tage. // Kanunda aksi belirtilmedikçe itiraz süresi on beş gündür.', 'Ako zakonom nije drugačije propisano', { no: true }),
      s('Dostava se smatra izvršenom danom predaje pošiljke.', 'Service is deemed to have been effected on the day the item is handed over. // Die Zustellung gilt am Tag der Übergabe als erfolgt. // Tebligat, gönderinin teslim edildiği gün yapılmış sayılır.', 'smatra'),
    ],
    g: gn('bs-g-legal-style', 'Legal Bosnian expresses obligations with the present tense, not with “must”: Stranka podnosi zahtjev … (= shall submit), Organ je dužan … (= is obliged), Zabranjeno je … Typical frames: Ako zakonom nije drugačije propisano; U smislu ovog zakona, pojedini izrazi imaju sljedeće značenje; Smatra se da … (legal fiction); Izuzetno od stava 1. ovog člana …; Na pitanja koja nisu uređena ovim zakonom primjenjuju se odredbe … Definitions, numbered articles (član), paragraphs (stav) and points (tačka) structure the text; cross-references use iz člana 5. stav 2. ovog zakona. // Rechtssprache: Pflichten im Präsens (Stranka podnosi …), je dužan, zabranjeno je. Formeln: Ako zakonom nije drugačije propisano; U smislu ovog zakona …; Smatra se …; Izuzetno od stava 1. … Gliederung in član, stav, tačka; Verweise iz člana 5. stav 2. // Hukuk dili: yükümlülükler şimdiki zamanla (Stranka podnosi …), je dužan, zabranjeno je. Kalıplar: Ako zakonom nije drugačije propisano; U smislu ovog zakona …; Smatra se …; Izuzetno od stava 1. … Yapı: član, stav, tačka; atıf iz člana 5. stav 2.',
      [['Izuzetno od stava 1. ovog člana, rok se može produžiti za osam dana.', 'By way of exception to paragraph 1 of this article, the deadline may be extended by eight days. // Abweichend von Absatz 1 kann die Frist um acht Tage verlängert werden. // Bu maddenin 1. fıkrasına istisna olarak süre sekiz gün uzatılabilir.']]),
    xa: 'o1 t0',
    x: [
      I('sentence_transformation', 'Legal style (present tense of obligation): “Poslodavac mora isplatiti platu do 15. u mjesecu.” → Poslodavac … // Rechtsstil: // Hukuk üslubu:', 'Poslodavac isplaćuje platu do 15. u mjesecu.|Poslodavac je dužan isplatiti platu do 15. u mjesecu.'),
      C('correct_sentence_selection', 'Which sentence sounds like a law? // Welcher Satz klingt wie ein Gesetz? // Hangi cümle kanun gibi?', ['Vlasnik psa dužan je psa voditi na povocu na javnim površinama.', 'Molimo vlasnike da, ako mogu, vode pse na povocu.', 'Hajde, vodite te pse na povocu!'], 0, { i: I3.reg3 }),
      Z('fill_blank', 'U ___ ovog zakona, „korisnik“ je svaka fizička ili pravna osoba.', ['smislu :: smislu,svrhu,cilju'], 'For the purposes of this law, a “user” is any natural or legal person. // Im Sinne dieses Gesetzes … // Bu kanun bakımından “kullanıcı” her gerçek veya tüzel kişidir.'),
      C('specific_information', 'What does “Smatra se da je dostava izvršena …” express? // Was drückt das aus? // Bu neyi ifade eder?', ['a legal fiction: it counts as done // eine Fiktion: gilt als erfolgt // hukuki varsayım: yapılmış sayılır', 'an opinion of the judge // Meinung des Richters // yargıcın görüşü', 'a rumour // ein Gerücht // söylenti'], 0),
    ],
  },
  4: {
    i: 'Listen to the invented announcement of a court judgment. // Hör die erfundene Verkündung eines Urteils. // Uydurma bir mahkeme kararının açıklanmasını dinleyin.',
    r: 'presuda sudija svjedok',
    v: [
      n('uslovna kazna', 'f', 'uslovne kazne', 'suspended sentence // die Bewährungsstrafe // ertelenmiş ceza'),
      n('novčana kazna', 'f', 'novčane kazne', 'fine // die Geldstrafe // para cezası'),
      vb('osloboditi optužbe', 'oslobodim,oslobode,oslobodio', 'to acquit // freisprechen // beraat ettirmek', { n: 'osloboditi + acc. + optužbe (gen.) // jdn. freisprechen // birini beraat ettirmek' }),
    ],
    s: [
      s('Okrivljeni je oslobođen optužbe zbog nedostatka dokaza.', 'The defendant was acquitted for lack of evidence. // Der Angeklagte wurde aus Mangel an Beweisen freigesprochen. // Sanık delil yetersizliğinden beraat etti.', 'oslobođen optužbe'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What was the verdict? // Wie lautete das Urteil? // Karar neydi?', ['a suspended sentence and a fine // Bewährungsstrafe und Geldstrafe // ertelenmiş ceza ve para cezası', 'an acquittal // Freispruch // beraat', 'ten years in prison // zehn Jahre Haft // on yıl hapis'], 0, { i: LISTEN, a: 'Ovo je izmišljen slučaj. Sudija: U ime naroda, Općinski sud donosi presudu. Okrivljeni je kriv što je kao vozač, ne poštujući propise, prouzrokovao saobraćajnu nesreću u kojoj je lakše povrijeđen pješak. Okrivljenom se izriče uslovna kazna zatvora od šest mjeseci, koja se neće izvršiti ukoliko u roku od dvije godine ne počini novo krivično djelo, te novčana kazna. Presuda nije pravosnažna. Stranke imaju pravo žalbe u roku od petnaest dana od dana prijema pisanog otpravka presude.' }),
      C('speaker_intention', 'Why does the judge say “Presuda nije pravosnažna”? // Warum sagt der Richter das? // Yargıç bunu neden söylüyor?', ['to inform that an appeal is still possible // um mitzuteilen, dass Berufung möglich ist // itirazın hâlâ mümkün olduğunu bildirmek için', 'to cancel the verdict // um das Urteil aufzuheben // kararı iptal etmek için', 'to criticise the law // um das Gesetz zu kritisieren // kanunu eleştirmek için'], 0, { a: 'Presuda nije pravosnažna. Stranke imaju pravo žalbe u roku od petnaest dana.' }),
      Z('listen_complete', 'Kazna se neće izvršiti ___ u roku od dvije godine ne počini novo krivično ___.', ['ukoliko', 'djelo'], 'The sentence will not be served if within two years he commits no new criminal offence. // Die Strafe wird nicht vollstreckt, sofern er binnen zwei Jahren keine neue Straftat begeht. // İki yıl içinde yeni bir suç işlemezse ceza infaz edilmeyecek.', { i: LISTEN, a: 'Kazna se neće izvršiti ukoliko u roku od dvije godine ne počini novo krivično djelo.' }),
    ],
  },
  5: {
    i: 'Nominalisation in legal procedure: postupak donošenja odluke, pokretanje postupka, izricanje kazne. // Nominalisierung im Verfahren. // Usulde isimleştirme.',
    r: 'donosenje',
    v: [
      n('pokretanje postupka', 'n', null, 'initiation of proceedings // die Einleitung des Verfahrens // davanın açılması|sürecin başlatılması'),
      n('izricanje presude', 'n', null, 'pronouncement of the judgment // die Urteilsverkündung // kararın açıklanması'),
    ],
    s: [
      s('Postupak donošenja zakona počinje utvrđivanjem prijedloga u vladi.', 'The procedure for passing a law begins with the government adopting a draft. // Das Gesetzgebungsverfahren beginnt mit der Festlegung des Entwurfs durch die Regierung. // Kanun yapım süreci hükümetin tasarıyı belirlemesiyle başlar.', 'donošenja'),
      s('Nakon pokretanja postupka stranka ima pravo uvida u spis.', 'After proceedings are initiated, the party has the right to inspect the file. // Nach Einleitung des Verfahrens hat die Partei das Recht auf Akteneinsicht. // Süreç başlatıldıktan sonra tarafın dosyayı inceleme hakkı vardır.', 'pokretanja postupka'),
    ],
    g: gn('bs-g-nominalisation', 'Legal procedure is described as a chain of verbal nouns: pokretanje postupka → provođenje dokaza → izricanje presude → izvršenje presude. Each noun takes its object in the genitive; the agent can appear with od strane (bureaucratic) or better as a possessive/attribute (sudsko izricanje, tužiteljevo pokretanje is rare) or in a separate clause. To explain the procedure to a client, turn it back into verbs: Prvo tužilac pokreće postupak, zatim sud izvodi dokaze i na kraju izriče presudu. // Rechtsverfahren als Kette von Verbalnomen: pokretanje postupka → provođenje dokaza → izricanje presude → izvršenje. Objekt im Genitiv; für Klienten wieder in Verben umwandeln. // Hukuki süreç eylem adı zinciri olarak anlatılır: pokretanje postupka → provođenje dokaza → izricanje presude → izvršenje. Nesne -in hâlinde; müvekkile anlatırken fiile çevirin.',
      [['Izvršenje presude odgođeno je do odluke po žalbi.', 'Enforcement of the judgment has been postponed until the decision on the appeal. // Die Vollstreckung wurde bis zur Berufungsentscheidung aufgeschoben. // Kararın infazı itiraz kararına kadar ertelendi.']]),
    xa: 'o0 t1',
    x: [
      O('sentence_ordering', 'Order the stages of criminal proceedings. // Ordne die Phasen. // Aşamaları sıralayın.', 'pokretanje postupka || podizanje optužnice || provođenje dokaza || izricanje presude || izvršenje presude'),
      I('sentence_transformation', 'Plain style: “Nakon izricanja presude uslijedilo je podnošenje žalbe.” → Nakon što … // Einfach: // Sade:', 'Nakon što je sud izrekao presudu, podnesena je žalba.|Nakon što je izrečena presuda, stranka se žalila.'),
      Z('affix_exercise', 'donijeti → dono___; izreći → izrica___; pokrenuti → pokreta___', ['šenje :: šenje,senje,nje', 'nje :: nje,nja,ti', 'nje :: nje,nja,ti'], 'adoption; pronouncement; initiation // Erlass; Verkündung; Einleitung // kabul; açıklama; başlatma', { i: I3.aff }),
      C('case_selection', 'Postupak ___ (donošenje) zakona trajao je dvije godine.', ['donošenja', 'donošenje', 'donošenju'], 0),
    ],
  },
  6: {
    i: 'Legal advice: a tenant asks a lawyer about a deposit (invented). // Rechtsberatung: Mieterin fragt nach der Kaution (erfunden). // Hukuki danışma: kiracı depozito hakkında soruyor (uydurma).',
    r: 'zakupac stanodavac ugovor-o-najmu advokat depozit u-pisanoj-formi',
    v: [
      n('opomena', 'f', 'opomene', 'formal reminder|warning letter // die Mahnung // ihtar|uyarı'),
    ],
    d: dl('Pravni savjet // Rechtsberatung // Hukuki danışma', 'Tenant Maja and lawyer Kemal Hodžić (invented). // Mieterin Maja und Anwalt Kemal Hodžić (erfunden). // Kiracı Maja ve avukat Kemal Hodžić (uydurma).', [
      ['Maja', 'Iselila sam se prije dva mjeseca, a stanodavac mi još nije vratio depozit. Kaže da je zid bio oštećen.', 'I moved out two months ago and the landlord still hasn’t returned my deposit. He says the wall was damaged. // Ich bin vor zwei Monaten ausgezogen, der Vermieter hat die Kaution nicht zurückgezahlt. Er sagt, die Wand sei beschädigt. // İki ay önce taşındım, ev sahibi depozitoyu hâlâ iade etmedi. Duvarın hasarlı olduğunu söylüyor.'],
      ['Advokat', 'Imate li ugovor o najmu? Šta u njemu piše o depozitu i stanju stana?', 'Do you have a tenancy agreement? What does it say about the deposit and the condition of the flat? // Haben Sie einen Mietvertrag? Was steht darin über Kaution und Zustand? // Kira sözleşmeniz var mı? Depozito ve dairenin durumu hakkında ne yazıyor?'],
      ['Maja', 'Piše da se depozit vraća u roku od trideset dana, umanjen za eventualnu štetu. Ali niko nije napravio zapisnik o primopredaji.', 'It says the deposit is returned within thirty days, minus any damage. But nobody made a handover record. // Die Kaution wird binnen 30 Tagen zurückgezahlt, abzüglich Schäden. Aber es gab kein Übergabeprotokoll. // Depozitonun olası hasar düşülerek otuz gün içinde iade edileceği yazıyor. Ama teslim tutanağı yapılmadı.'],
      ['Advokat', 'To je za vas dobro. Ako nema zapisnika ni fotografija, teško će dokazati da ste vi oštetili zid. Prvi korak je da mu u pisanoj formi pošaljete opomenu.', 'That’s good for you. Without a record or photos it will be hard for him to prove you damaged the wall. The first step is to send him a formal reminder in writing. // Gut für Sie. Ohne Protokoll und Fotos kann er kaum beweisen, dass Sie die Wand beschädigt haben. Zuerst schicken Sie ihm schriftlich eine Mahnung. // Bu sizin için iyi. Tutanak ya da fotoğraf yoksa duvara sizin zarar verdiğinizi kanıtlaması zor. İlk adım ona yazılı bir ihtar göndermek.'],
      ['Maja', 'A ako ne odgovori?', 'And if he doesn’t reply? // Und wenn er nicht antwortet? // Peki cevap vermezse?'],
      ['Advokat', 'Onda možemo razmotriti tužbu. Ali u ovakvim slučajevima opomena često bude dovoljna. Ljudi se nerado sude zbog malih iznosa.', 'Then we can consider a lawsuit. But in cases like this a reminder is often enough. People don’t like going to court over small sums. // Dann können wir eine Klage erwägen. Oft reicht aber eine Mahnung. // O zaman dava açmayı düşünebiliriz. Ama böyle durumlarda ihtar çoğu zaman yeterli olur.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why is the missing handover record good for Maja? // Warum ist das fehlende Protokoll gut für Maja? // Teslim tutanağının olmaması neden Maja’nın lehine?', ['the landlord can hardly prove the damage was hers // der Vermieter kann den Schaden kaum beweisen // ev sahibi hasarın onun olduğunu kanıtlayamaz', 'she can keep the flat // sie kann die Wohnung behalten // daireyi tutabilir', 'the contract is invalid // der Vertrag ist ungültig // sözleşme geçersiz'], 0),
      C('dialogue_comprehension', 'What is the lawyer’s first recommendation? // Erste Empfehlung? // Avukatın ilk önerisi?', ['a written reminder // eine schriftliche Mahnung // yazılı ihtar', 'an immediate lawsuit // sofort klagen // hemen dava', 'to forget the deposit // die Kaution vergessen // depozitoyu unutmak'], 0),
      W('formal_email', 'Write Maja’s formal reminder (100–140 words) to the landlord: facts, contract clause, absence of a handover record, request with a deadline, next step. // Schreib Majas Mahnung (100–140 Wörter). // Maja’nın ihtarını yazın (100–140 kelime).', 100, 140, 'Poštovani gospodine Kovačeviću,\n\nprema članu 6. Ugovora o najmu od 1. 3. 2025. (izmišljen primjer), depozit u iznosu od jedne mjesečne kirije trebao je biti vraćen u roku od trideset dana od iseljenja. Stan sam napustila 30. 9. 2026., a depozit do danas nije vraćen.\n\nNavodite da je zid bio oštećen. Napominjem da prilikom iseljenja nije sačinjen zapisnik o primopredaji, niti postoje fotografije koje bi to potvrdile.\n\nMolim Vas da mi depozit uplatite na moj račun najkasnije do 15. 12. 2026. godine. U suprotnom ću biti primorana zaštitu svojih prava potražiti pred nadležnim sudom.\n\nS poštovanjem,\nMaja Begić', ck3('formal', 'reg', 'fic', 'len'), { rubric: ['task', 'formality', 'structure', 'grammar'] }),
    ],
  },
  7: {
    i: 'Culture: human rights institutions and the European Convention in BiH. // Kultur: Menschenrechtsinstitutionen und die Europäische Konvention. // Kültür: insan hakları kurumları ve Avrupa Sözleşmesi.',
    r: 'ljudska-prava diskriminacija',
    v: [
      n('ombudsman', 'm', 'ombudsmani', 'ombudsman // der Ombudsmann|die Ombudsstelle // ombudsman|kamu denetçisi'),
      n('pasivno biračko pravo', 'n', null, 'right to stand for election // das passive Wahlrecht // seçilme hakkı'),
    ],
    c: 'The Constitution of Bosnia and Herzegovina provides that the European Convention on Human Rights applies directly in the country and has priority over other law. Citizens who believe their rights have been violated can turn to domestic courts, to the Constitutional Court, and to the Institution of the Human Rights Ombudsman of BiH; after exhausting domestic remedies, they can apply to the European Court of Human Rights in Strasbourg. A frequently discussed judgment is Sejdić and Finci v. Bosnia and Herzegovina (2009): the Strasbourg court found that the rules excluding citizens who do not declare themselves as Bosniaks, Croats or Serbs from standing for the Presidency and the House of Peoples were discriminatory. How to implement this and related judgments has been debated for years. In the course we present such topics descriptively; learners should be prepared for strong and differing opinions. (Facts to be checked by a reviewer.) // Die Verfassung von BiH bestimmt, dass die Europäische Menschenrechtskonvention unmittelbar gilt und Vorrang vor anderem Recht hat. Wer seine Rechte verletzt sieht, kann sich an Gerichte, das Verfassungsgericht und die Institution des Ombudsmanns für Menschenrechte wenden, nach Erschöpfung des Rechtswegs an den EGMR in Straßburg. Oft diskutiert wird das Urteil Sejdić und Finci gegen BiH (2009): Der Gerichtshof sah den Ausschluss von Bürgern, die sich nicht als Bosniaken, Kroaten oder Serben erklären, von der Kandidatur für Präsidium und Haus der Völker als diskriminierend an. Wie das umgesetzt werden soll, wird seit Jahren debattiert. Der Kurs stellt solche Themen beschreibend dar. (Noch zu prüfen.) // Bosna-Hersek Anayasası, Avrupa İnsan Hakları Sözleşmesi’nin ülkede doğrudan uygulanacağını ve diğer hukuka göre öncelikli olduğunu öngörür. Haklarının ihlal edildiğini düşünen vatandaşlar mahkemelere, Anayasa Mahkemesi’ne ve Bosna-Hersek İnsan Hakları Ombudsmanı Kurumu’na başvurabilir; iç hukuk yollarını tükettikten sonra Strazburg’daki Avrupa İnsan Hakları Mahkemesi’ne gidebilirler. Sık tartışılan bir karar Sejdić ve Finci – Bosna-Hersek (2009) davasıdır: Mahkeme, kendini Boşnak, Hırvat ya da Sırp olarak tanımlamayan vatandaşların Başkanlık Konseyi ve Halklar Meclisi’ne aday olmasını engelleyen kuralların ayrımcı olduğuna hükmetti. Bu ve benzeri kararların nasıl uygulanacağı yıllardır tartışılıyor. Kurs bu konuları betimleyici biçimde sunar. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Građani se mogu obratiti ombudsmanu ukoliko smatraju da su im povrijeđena prava.', 'Citizens can turn to the ombudsman if they believe their rights have been violated. // Bürger können sich an den Ombudsmann wenden, wenn sie ihre Rechte verletzt sehen. // Vatandaşlar haklarının ihlal edildiğini düşünürlerse ombudsmana başvurabilir.', 'ombudsmanu'),
    ],
    xa: 'r0 t0',
    x: [
      C('specific_information', 'What did the court find in Sejdić and Finci, according to the note? // Was stellte das Gericht fest? // Mahkeme ne tespit etti?', ['certain eligibility rules were discriminatory // bestimmte Wählbarkeitsregeln waren diskriminierend // bazı seçilme kuralları ayrımcıydı', 'the elections were cancelled // die Wahlen wurden annulliert // seçimler iptal edildi', 'the constitution is perfect // die Verfassung ist perfekt // anayasa kusursuz'], 0),
      C('true_false', 'According to the note, the European Convention applies directly in BiH. // Gilt die Konvention unmittelbar? // Sözleşme doğrudan uygulanır mı?', ['true // richtig // doğru', 'false // falsch // yanlış'], 0),
      C('scenario_decision', 'A discussion about this topic becomes heated. What is a good contribution? // Die Diskussion wird hitzig. Guter Beitrag? // Tartışma kızışıyor. İyi bir katkı ne olur?', ['Pokušajmo razdvojiti šta presuda kaže od toga kako je ko tumači.', 'Vi ništa ne razumijete.', 'O tome se ne smije govoriti.'], 0),
    ],
  },
  8: {
    i: 'Write a summary (180–230 words) of an (invented) legal text for non-lawyers. // Fasse einen (erfundenen) Rechtstext für Laien zusammen. // (Uydurma) bir hukuk metnini hukukçu olmayanlar için özetleyin.',
    r: 'ukratko-receno',
    v: [
      v('to konkretno znači', 'phrase', 'specifically, this means // konkret heißt das // somut olarak bu şu demek'),
    ],
    s: [
      s('Ukratko rečeno, zakon štiti stanare, ali traži i da redovno plaćaju kiriju.', 'In short, the law protects tenants but also requires them to pay rent regularly. // Kurz gesagt schützt das Gesetz Mieter, verlangt aber regelmäßige Mietzahlung. // Kısacası kanun kiracıları korur ama düzenli kira ödemelerini de ister.', 'Ukratko rečeno'),
    ],
    xa: 't0',
    x: [
      W('summarization', 'Summarise the invented regulation below for residents (180–230 words): who it concerns, main obligations, deadlines, exceptions, what happens if rules are broken. Plain style; mention that it is invented. // Fasse die erfundene Verordnung für Bewohner zusammen (180–230 Wörter). // Uydurma yönetmeliği sakinler için özetleyin (180–230 kelime).', 180, 230,
        'Šta donosi nova odluka o kućnom redu? (izmišljena odluka)\n\nOpćina je usvojila novu odluku o kućnom redu u stambenim zgradama. Ona se odnosi na sve stanare i vlasnike stanova, ali i na one koji stan iznajmljuju.\n\nUkratko rečeno, odluka uvodi tri glavne obaveze. Prvo, od 22 do 6 sati i nedjeljom od 14 do 16 sati u zgradi treba poštovati mir: nema bušenja, glasne muzike ni radova. Drugo, zajednički prostori – hodnici, podrumi i tavani – moraju biti slobodni, pa se tu ne smiju ostavljati bicikli, namještaj ni otpad. Treće, svaka zgrada mora imati izabranog predstavnika stanara, i to najkasnije u roku od šest mjeseci.\n\nPostoje i izuzeci. Hitni popravci, na primjer kad pukne cijev, dozvoljeni su u svako doba. To konkretno znači da majstor može doći i noću ako je kvar ozbiljan.\n\nAko neko ne poštuje pravila, predstavnik stanara ga prvo pismeno upozori. Ukoliko se prekršaj ponovi, komunalna inspekcija može izreći novčanu kaznu.\n\nOdluka stupa na snagu osmog dana od objavljivanja u službenom glasniku općine.',
        ck3('Plain language; who, what, when, exceptions, sanctions. // Einfache Sprache; wer, was, wann, Ausnahmen, Sanktionen. // Sade dil; kim, ne, ne zaman, istisnalar, yaptırımlar.', 'fic', 'len'), { rubric: ['task', 'clarity', 'structure', 'grammar'], src: 'Odluka o kućnom redu (izmišljen propis). Član 3: Stanari su dužni poštovati mir u vremenu od 22 do 6 sati i nedjeljom od 14 do 16 sati. Član 5: Zabranjeno je ostavljanje predmeta u zajedničkim prostorijama zgrade. Član 8: Stanari biraju predstavnika u roku od šest mjeseci od stupanja na snagu ove odluke. Član 9: Izuzetno od člana 3., dozvoljeni su hitni popravci. Član 12: Za prekršaj iz članova 3. i 5. izriče se novčana kazna. Član 15: Odluka stupa na snagu osmog dana od dana objavljivanja.' }),
    ],
  },
  9: {
    i: 'Present a (real or invented) legal case clearly and neutrally. // Stell einen Rechtsfall klar und neutral vor. // Bir hukuki vakayı açık ve tarafsız biçimde sunun.',
    v: [
      v('činjenično stanje', 'phrase', 'the facts of the case // der Sachverhalt // maddi olay'),
      v('sporno je', 'phrase', 'what is disputed is|the issue is // strittig ist // tartışmalı olan'),
    ],
    s: [
      s('Činjenično stanje nije sporno; sporno je kako primijeniti zakon.', 'The facts are not disputed; what is disputed is how to apply the law. // Der Sachverhalt ist unstrittig; strittig ist die Rechtsanwendung. // Maddi olay tartışmalı değil; tartışmalı olan kanunun nasıl uygulanacağı.', 'Činjenično stanje'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Present a legal case in 2 minutes (e.g. the deposit case from lesson 6, or another invented case): parties, facts (činjenično stanje), what is disputed (sporno je), arguments of both sides, possible outcome. Stay neutral. // Stell einen Fall in 2 Minuten neutral vor. // Bir vakayı 2 dakikada tarafsızca sunun.', m: 'Predstavit ću jedan izmišljeni slučaj. Stranke su zakupkinja Maja Begić i njen bivši stanodavac. Činjenično stanje je jednostavno: Maja je iselila iz stana, a stanodavac joj nije vratio depozit. Sporno je da li je zid oštećen za vrijeme njenog stanovanja. Stanodavac tvrdi da jeste i da ima pravo zadržati dio depozita. Maja odgovara da nije sačinjen zapisnik o primopredaji, pa stanodavac ne može dokazati svoju tvrdnju. Ukoliko stanodavac ne ponudi dokaze, sud će vjerovatno presuditi u Majinu korist. Naravno, ovo je pojednostavljen primjer; svaki stvarni slučaj zavisi od detalja.' }, { rubric: ['task', 'structure', 'clarity', 'grammar'] }),
      C('appropriate_response', 'Someone asks you for your personal opinion on a case you are presenting neutrally. // Jemand fragt nach deiner Meinung. // Biri kişisel görüşünüzü soruyor.', ['Moje lično mišljenje je …, ali htio sam prvo predstaviti obje strane.', 'Nemam mišljenje ni o čemu.', 'Ona je kriva i tačka.'], 0),
    ],
  },
  10: {
    i: 'Review: legal and constitutional vocabulary, legal style, nominal chains. // Wiederholung: Recht, Rechtsstil, Nominalketten. // Tekrar: hukuk kelimeleri, hukuk üslubu, isim zincirleri.',
    r: '*', xm: 6,
    s: [
      s('Nakon izricanja presude okrivljeni je izjavio da će se žaliti.', 'After the judgment was pronounced, the defendant said he would appeal. // Nach der Urteilsverkündung erklärte der Angeklagte, er werde Berufung einlegen. // Karar açıklandıktan sonra sanık itiraz edeceğini söyledi.', 'izricanja presude'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Presuda protiv koje više nema redovne žalbe je ___.', ['pravosnažna', 'uslovna', 'nezakonita'], 0),
      I('sentence_transformation', 'Legal style: “Stanar mora prijaviti kvar.” → Stanar je … // Rechtsstil: // Hukuk üslubu:', 'Stanar je dužan prijaviti kvar.'),
      C('correct_sentence_selection', 'Which sentence contains a legal fiction? // Welcher Satz enthält eine Fiktion? // Hangisi hukuki varsayım içerir?', ['Pošiljka se smatra uručenom trećeg dana od slanja.', 'Pošiljka je stigla treći dan.', 'Mislim da je pošiljka stigla.'], 0),
      M('word_matching', [['uslovna kazna', 'suspended sentence // Bewährungsstrafe // ertelenmiş ceza'], ['branilac', 'defence counsel // Verteidiger // müdafi'], ['opomena', 'formal reminder // Mahnung // ihtar'], ['depozit', 'deposit // Kaution // depozito']]),
      W('short_message', 'Explain to a friend in 40–60 words, informally, what “presuda nije pravosnažna” means. // Erkläre einem Freund locker, was das bedeutet. // Bir arkadaşınıza bunun ne demek olduğunu samimi bir dille açıklayın.', 40, 60, 'Znači da presuda još nije konačna. Obje strane se mogu žaliti, obično u roku od petnaest dana. Ako se niko ne žali, ili ako viši sud potvrdi odluku, tek onda postaje pravosnažna i mora se izvršiti. Dakle, još nije gotovo.', ck3('task', 'len'), { rubric: ['task', 'clarity', 'grammar'] }),
    ],
  },
};
