// B2 c12 Pravo – Law and justice
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Law: court, lawsuit, prosecutor, defence, settlement. // Recht: Gericht, Klage, Staatsanwalt, Verteidigung, Vergleich. // Hukuk: mahkeme, dava, savcı, savunma, uzlaşma.',
    r: 'sud presuda advokat zakon svjedok sudija dokaz',
    v: [
      n('tužba', 'f', 'tužbe', 'lawsuit|legal action // die Klage // dava'),
      n('tužilac', 'm', 'tužioci', 'prosecutor // der Staatsanwalt // savcı', { n: 'Also tužitelj (used in some institutions). Feminine: tužiteljica/tužilica. // Auch tužitelj. Weiblich: tužiteljica. // tužitelj de denir. Dişil: tužiteljica.' }),
      n('tužilaštvo', 'n', 'tužilaštva', 'prosecutor’s office // die Staatsanwaltschaft // savcılık'),
      n('optuženi', 'm', 'optuženi', 'the accused|defendant // der Angeklagte // sanık', { n: 'Adjectival noun: optuženi, optužena. // Substantiviertes Adjektiv. // Sıfat kökenli isim.' }),
      n('odbrana', 'f', null, 'defence (legal) // die Verteidigung // savunma'),
      n('ročište', 'n', 'ročišta', 'court hearing // der Gerichtstermin|die Verhandlung // duruşma'),
      n('nagodba', 'f', 'nagodbe', 'settlement (out of court) // der Vergleich // uzlaşma|sulh'),
      n('odšteta', 'f', 'odštete', 'compensation|damages // der Schadenersatz // tazminat'),
      v('kriv', 'adjective', 'guilty // schuldig // suçlu', { f: { f: 'kriva', n: 'krivo' } }),
      v('nevin', 'adjective', 'innocent // unschuldig // masum', { f: { f: 'nevina', n: 'nevino' } }),
      vb('podnijeti tužbu', 'podnesem,podnesu,podnio', 'to file a lawsuit // Klage einreichen // dava açmak'),
    ],
    s: [
      s('Komšija je podnio tužbu, ali su se na kraju dogovorili o nagodbi.', 'The neighbour filed a lawsuit, but in the end they agreed on a settlement. // Der Nachbar reichte Klage ein, doch am Ende einigten sie sich auf einen Vergleich. // Komşu dava açtı ama sonunda uzlaşmaya vardılar.', 'nagodbi'),
      s('Optuženi se smatra nevinim dok se ne dokaže suprotno.', 'The accused is considered innocent until proven otherwise. // Der Angeklagte gilt als unschuldig, bis das Gegenteil bewiesen ist. // Sanık, aksi kanıtlanana kadar masum sayılır.', 'nevinim', { reg: 'formal' }),
      s('Ročište je odgođeno jer svjedok nije došao.', 'The hearing was postponed because the witness did not come. // Der Gerichtstermin wurde verschoben, weil der Zeuge nicht kam. // Tanık gelmediği için duruşma ertelendi.', 'Ročište'),
    ],
    xa: 'o0 t1 d0',
    x: [
      K('word_categorization', [['people // Personen // kişiler', ['tužilac', 'optuženi', 'advokat', 'sudija']], ['procedures // Verfahren // süreçler', ['tužba', 'ročište', 'nagodba']]]),
      M('definition_matching', [['nagodba', 'dogovor stranaka bez presude'], ['odšteta', 'novac za pretrpljenu štetu'], ['ročište', 'sastanak stranaka pred sudom'], ['odbrana', 'zastupanje optuženog']], { i: I2.def }),
      C('antonym_selection', 'kriv ↔ ?', ['nevin', 'optužen', 'osuđen'], 0, { i: I2.ant }),
      C('vocabulary_in_context', 'Tužilaštvo je podiglo optužnicu, a ___ tvrdi da je klijent nevin.', ['odbrana', 'nagodba', 'odšteta'], 0),
    ],
  },
  2: {
    i: 'Read a clause from a lease contract. The contract and the parties are invented. // Lies eine Klausel aus einem Mietvertrag. Vertrag und Parteien sind erfunden. // Bir kira sözleşmesinden bir madde okuyun. Sözleşme ve taraflar uydurmadır.',
    r: 'ugovor zakupac stanodavac kaucija otkazni-rok raskinuti',
    v: [
      n('zakupodavac', 'm', 'zakupodavci', 'lessor|landlord (legal term) // der Vermieter (juristisch) // kiraya veren'),
      n('ugovorna strana', 'f', 'ugovorne strane', 'contracting party // die Vertragspartei // sözleşme tarafı'),
      n('odredba', 'f', 'odredbe', 'provision|clause // die Bestimmung // hüküm'),
      n('raskid', 'm', null, 'termination (of a contract) // die Kündigung|die Auflösung // fesih'),
      v('pismenim putem', 'phrase', 'in writing // schriftlich // yazılı olarak'),
      v('stupiti na snagu', 'phrase', 'to come into force // in Kraft treten // yürürlüğe girmek'),
    ],
    rd: rd2('Ugovor o zakupu stana – član 9.', 'professional',
      'Ovo je izmišljen primjer. Imena i uslovi ne odnose se na stvarne osobe.\n\nČlan 9. – Raskid ugovora\n\n(1) Svaka ugovorna strana može raskinuti ovaj ugovor uz otkazni rok od 30 dana. Obavijest o raskidu dostavlja se drugoj strani pismenim putem.\n\n(2) Zakupodavac može raskinuti ugovor bez otkaznog roka ako zakupac ne plati zakupninu dva mjeseca zaredom ili ako stan koristi suprotno odredbama ovog ugovora.\n\n(3) U slučaju raskida, zakupac je dužan predati stan u stanju u kojem ga je primio, uzimajući u obzir uobičajeno korištenje. Kaucija se vraća u roku od 15 dana od predaje stana, umanjena za iznos eventualne štete utvrđene zapisnikom.\n\n(4) Ugovor se smatra raskinutim danom isteka otkaznog roka.\n\nČlan 10. – Završne odredbe\n\nOvaj ugovor stupa na snagu danom potpisivanja. Za sve što nije regulisano ovim ugovorom primjenjuju se odredbe važećeg zakona.',
      [['zakupnina', 'rent (legal term) // der Mietzins // kira bedeli'], ['zaredom', 'in a row // hintereinander // üst üste'], ['predati', 'to hand over // übergeben // teslim etmek'], ['umanjen', 'reduced // vermindert // düşülmüş'], ['istek', 'expiry // der Ablauf // bitiş|sona erme']],
      [
        qi('Šta regulišu ovi članovi?', ['kako i kada se ugovor može raskinuti', 'visinu zakupnine', 'kućni red u zgradi'], 0),
        qs('Kako se dostavlja obavijest o raskidu?', ['pismenim putem', 'telefonom', 'usmeno, pred svjedocima'], 0),
        qm('Kada zakupodavac može raskinuti ugovor bez otkaznog roka?', ['ako zakupac dva mjeseca zaredom ne plati zakupninu', 'ako zakupac dobije goste', 'kad god to želi'], 0),
        qt('Kaucija se uvijek vraća u punom iznosu.', 1),
        qv('Izraz „uzimajući u obzir uobičajeno korištenje“ znači da …', ['zakupac ne odgovara za normalnu istrošenost', 'stan mora biti potpuno nov', 'zakupac mora krečiti svake godine'], 0),
      ]),
    x: [
      C('main_idea', 'What protects the tenant in paragraph (3)? // Was schützt den Mieter in Absatz (3)? // (3). fıkrada kiracıyı ne koruyor?', ['normal wear and tear is taken into account // normale Abnutzung wird berücksichtigt // olağan yıpranma dikkate alınıyor', 'he never has to pay damages // er muss nie Schaden zahlen // hiçbir zaman tazminat ödemez', 'he can stay for free // er kann gratis wohnen // bedava kalabilir'], 0),
      M('word_matching', [['zakupodavac', 'landlord // Vermieter // kiraya veren'], ['raskid', 'termination // Kündigung // fesih'], ['odredba', 'provision // Bestimmung // hüküm'], ['stupiti na snagu', 'come into force // in Kraft treten // yürürlüğe girmek']]),
      C('multiple_choice_translation', '“Obavijest se dostavlja pismenim putem.” means … // bedeutet … // anlamı …', ['Notice is given in writing. // Die Mitteilung erfolgt schriftlich. // Bildirim yazılı olarak yapılır.', 'Notice is given by phone. // Die Mitteilung erfolgt telefonisch. // Bildirim telefonla yapılır.', 'No notice is needed. // Keine Mitteilung nötig. // Bildirim gerekmez.'], 0),
    ],
  },
  3: {
    i: 'The legal passive: ugovor se smatra raskinutim, zakupac je dužan … // Das juristische Passiv. // Hukuki edilgen yapı.',
    v: [
      vb('smatrati se', 'smatram,smatraju,smatrao', 'to be considered|to be deemed // gelten als // sayılmak|kabul edilmek'),
      v('zaključen', 'adjective', 'concluded (of a contract) // abgeschlossen // akdedilmiş', { f: { f: 'zaključena', n: 'zaključeno' } }),
      v('regulisan', 'adjective', 'regulated // geregelt // düzenlenmiş', { f: { f: 'regulisana', n: 'regulisano' } }),
      v('ništavan', 'adjective', 'null and void // nichtig // hükümsüz', { f: { f: 'ništavna', n: 'ništavno' }, reg: 'technical' }),
    ],
    s: [
      s('Ugovor je zaključen na period od godinu dana.', 'The contract has been concluded for a period of one year. // Der Vertrag wurde für ein Jahr abgeschlossen. // Sözleşme bir yıllık süre için akdedilmiştir.', 'zaključen', { reg: 'formal' }),
      s('Odredba koja je suprotna zakonu smatra se ništavnom.', 'A provision contrary to the law is deemed null and void. // Eine gesetzeswidrige Bestimmung gilt als nichtig. // Kanuna aykırı bir hüküm hükümsüz sayılır.', 'ništavnom', { reg: 'formal' }),
      s('Pitanja koja nisu regulisana ugovorom rješavaju se dogovorom stranaka.', 'Questions not regulated by the contract are resolved by agreement of the parties. // Nicht im Vertrag geregelte Fragen werden einvernehmlich gelöst. // Sözleşmede düzenlenmeyen konular tarafların anlaşmasıyla çözülür.', 'regulisana', { reg: 'formal' }),
    ],
    g: gn('bs-g-passive-biti', 'Legal texts avoid naming the actor. Typical patterns: biti + passive participle (Ugovor je zaključen, Stan je predat), se-passive (Kaucija se vraća, Obavijest se dostavlja), smatrati se + instrumental (smatra se raskinutim, smatra se ništavnim), and biti dužan + infinitive (Zakupac je dužan platiti). Agent, if needed: od strane (formal, use sparingly). // Rechtstexte vermeiden den Handelnden: biti + Partizip, se-Passiv, smatrati se + Instrumental, biti dužan + Infinitiv. // Hukuk metinleri eylemciyi belirtmez: biti + edilgen ortaç, se-edilgeni, smatrati se + araç hali, biti dužan + mastar.',
      [['Zakupac je dužan čuvati stan pažnjom dobrog domaćina.', 'The tenant is obliged to look after the flat with the care of a good householder. // Der Mieter hat die Wohnung mit der Sorgfalt eines guten Hausherrn zu behandeln. // Kiracı daireye iyi bir ev sahibi özeniyle bakmakla yükümlüdür.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Legal style: “Stranke su raskinule ugovor.” → Ugovor … // Juristischer Stil: // Hukuki üslup:', 'Ugovor je raskinut.|Ugovor se smatra raskinutim.'),
      Z('affix_exercise', 'Ugovor se smatra raskinut___ danom isteka roka. :: im,i,a', ['im'], 'The contract is deemed terminated on the day the notice period expires. // Der Vertrag gilt mit Fristablauf als gekündigt. // Sözleşme sürenin bittiği gün feshedilmiş sayılır.'),
      Z('multiple_blanks', 'Zakupac je ___ platiti zakupninu do petog u mjesecu, a kaucija se ___ nakon predaje stana. :: dužan,vraća,smatra,zaključen', ['dužan', 'vraća'], 'The tenant must pay the rent by the 5th of the month, and the deposit is returned after the flat is handed over. // Der Mieter muss die Miete bis zum 5. zahlen, die Kaution wird nach Übergabe zurückgezahlt. // Kiracı kirayı ayın beşine kadar ödemekle yükümlüdür, depozito daire teslim edildikten sonra iade edilir.'),
      C('case_selection', 'Odredba se smatra ___.', ['ništavnom', 'ništavna', 'ništavne'], 0),
    ],
  },
  4: {
    i: 'Listen: in court. The case and people are invented. // Hör zu: vor Gericht. Fall und Personen sind erfunden. // Dinleyin: mahkemede. Dava ve kişiler uydurmadır.',
    v: [
      n('sudnica', 'f', 'sudnice', 'courtroom // der Gerichtssaal // mahkeme salonu'),
      vb('svjedočiti', 'svjedočim,svjedoče,svjedočio', 'to testify // aussagen|bezeugen // tanıklık etmek'),
      n('vještak', 'm', 'vještaci', 'expert witness // der Sachverständige // bilirkişi'),
      vb('saslušati', 'saslušam,saslušaju,saslušao', 'to hear (a witness)|to question // anhören|vernehmen // dinlemek|ifadesini almak'),
    ],
    s: [
      s('Sud je saslušao dva svjedoka i jednog vještaka.', 'The court heard two witnesses and one expert. // Das Gericht hörte zwei Zeugen und einen Sachverständigen. // Mahkeme iki tanığı ve bir bilirkişiyi dinledi.', 'saslušao'),
      s('U sudnici je vladala tišina dok je svjedokinja govorila.', 'There was silence in the courtroom while the witness spoke. // Im Gerichtssaal herrschte Stille, während die Zeugin sprach. // Tanık konuşurken mahkeme salonunda sessizlik vardı.', 'sudnici'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the dispute about? // Worum geht der Streit? // Anlaşmazlık ne hakkında?', ['water damage from the flat above // Wasserschaden aus der Wohnung darüber // üst kattaki daireden gelen su hasarı', 'an unpaid car // ein unbezahltes Auto // ödenmemiş bir araba', 'a stolen bicycle // ein gestohlenes Fahrrad // çalınan bir bisiklet'], 0, { i: LISTEN, a: 'Ovo je izmišljen primjer. Sudija: Nastavljamo ročište u predmetu Hodžić protiv Marića. Tužiteljica traži odštetu za štetu koju je voda iz stana iznad napravila u njenoj kuhinji. Pozivam vještaka. Vještak: Časni sude, pregledao sam oba stana. Šteta je nastala zbog pukle cijevi u stanu tuženog. Cijev je bila stara, ali nije bila održavana. Sudija: Hvala. Ima li odbrana pitanja za vještaka? Advokat: Ima, časni sude. Da li je moguće da je cijev pukla zbog radova u zgradi, a ne zbog lošeg održavanja?' }),
      C('speaker_intention', 'Why does the defence lawyer ask about building works? // Warum fragt der Verteidiger nach Bauarbeiten? // Savunma avukatı neden inşaat çalışmalarını soruyor?', ['to suggest that his client is not responsible // um anzudeuten, dass sein Mandant nicht verantwortlich ist // müvekkilinin sorumlu olmadığını ima etmek için', 'to change the topic // um das Thema zu wechseln // konuyu değiştirmek için', 'to praise the expert // um den Sachverständigen zu loben // bilirkişiyi övmek için'], 0, { a: 'Da li je moguće da je cijev pukla zbog radova u zgradi, a ne zbog lošeg održavanja?' }),
      C('listen_select', 'How is the judge addressed? // Wie wird der Richter angesprochen? // Hâkime nasıl hitap ediliyor?', ['Časni sude', 'Gospodine sudija', 'Poštovani predsjedniče'], 0, { a: 'Časni sude, pregledao sam oba stana.' }),
      I('listen_type', I2.listen, 'Sud je saslušao dva svjedoka i jednog vještaka.', { a: 'Sud je saslušao dva svjedoka i jednog vještaka.' }),
    ],
  },
  5: {
    i: 'At the lawyer’s: a tenant asks for advice. The people are invented. // Beim Anwalt: eine Mieterin bittet um Rat. Erfunden. // Avukatta: bir kiracı danışıyor. Kişiler uydurmadır.',
    r: 'kaucija zapisnik zastupati',
    v: [
      n('punomoć', 'f', 'punomoći', 'power of attorney // die Vollmacht // vekâletname'),
      n('pravna pomoć', 'f', null, 'legal aid|legal assistance // die Rechtshilfe // hukuki yardım'),
      v('sudskim putem', 'phrase', 'through the courts // auf dem Rechtsweg // yargı yoluyla'),
    ],
    d: dl('Kod advokata // Beim Anwalt // Avukatta', 'Lana Kovačević, a student, did not get her deposit back and consults a lawyer (invented scene). // Lana bekam ihre Kaution nicht zurück und geht zum Anwalt (erfunden). // Lana depozitosunu geri alamadı ve avukata danışıyor (uydurma sahne).', [
      ['Advokatica', 'Izvolite, sjednite. Recite mi ukratko u čemu je problem.', 'Please, sit down. Tell me briefly what the problem is. // Bitte, setzen Sie sich. Sagen Sie mir kurz, worum es geht. // Buyurun, oturun. Sorunun ne olduğunu kısaca anlatın.'],
      ['Lana', 'Iselila sam se iz stana prije dva mjeseca, a stanodavac mi još nije vratio kauciju. Kaže da sam oštetila parket.', 'I moved out of the flat two months ago and the landlord still hasn’t returned my deposit. He says I damaged the parquet. // Ich bin vor zwei Monaten ausgezogen, und der Vermieter hat die Kaution noch nicht zurückgezahlt. Er sagt, ich hätte das Parkett beschädigt. // İki ay önce daireden çıktım, ev sahibi depozitomu hâlâ geri vermedi. Parkeye zarar verdiğimi söylüyor.'],
      ['Advokatica', 'Je li pri predaji stana sačinjen zapisnik? I šta piše u ugovoru o kauciji?', 'Was a record made when you handed over the flat? And what does the contract say about the deposit? // Wurde bei der Übergabe ein Protokoll erstellt? Und was steht im Vertrag zur Kaution? // Daire tesliminde tutanak tutuldu mu? Sözleşmede depozito hakkında ne yazıyor?'],
      ['Lana', 'Zapisnika nema, ali imam fotografije s dana useljenja i iseljenja. U ugovoru piše da se kaucija vraća u roku od petnaest dana.', 'There’s no record, but I have photos from the day I moved in and out. The contract says the deposit is returned within fifteen days. // Ein Protokoll gibt es nicht, aber ich habe Fotos vom Ein- und Auszug. Im Vertrag steht, die Kaution wird binnen fünfzehn Tagen zurückgezahlt. // Tutanak yok ama giriş ve çıkış günlerine ait fotoğraflarım var. Sözleşmede depozitonun on beş gün içinde iade edileceği yazıyor.'],
      ['Advokatica', 'Dobro. Prvo ćemo mu poslati pismenu opomenu. Ako ne reaguje, možemo pokušati sudskim putem. Za to mi trebate potpisati punomoć.', 'Good. First we’ll send him a written warning. If he doesn’t react, we can try the courts. For that you need to sign a power of attorney. // Gut. Zuerst schicken wir ihm eine schriftliche Mahnung. Reagiert er nicht, können wir den Rechtsweg versuchen. Dafür müssen Sie eine Vollmacht unterschreiben. // Peki. Önce ona yazılı bir ihtar göndereceğiz. Tepki vermezse yargı yoluna gidebiliriz. Bunun için bir vekâletname imzalamanız gerekiyor.'],
      ['Lana', 'A koliko bi to koštalo? Ja sam studentica…', 'And how much would that cost? I’m a student… // Und was würde das kosten? Ich bin Studentin … // Peki bu ne kadar tutar? Ben öğrenciyim…'],
      ['Advokatica', 'Razumijem. Postoje i organizacije koje pružaju besplatnu pravnu pomoć – dat ću vam kontakt, pa uporedite.', 'I understand. There are also organisations that provide free legal aid – I’ll give you a contact so you can compare. // Verstehe. Es gibt auch Organisationen mit kostenloser Rechtshilfe – ich gebe Ihnen einen Kontakt, dann vergleichen Sie. // Anlıyorum. Ücretsiz hukuki yardım veren kuruluşlar da var – size bir iletişim bilgisi vereyim, karşılaştırın.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What evidence does Lana have? // Welche Beweise hat Lana? // Lana’nın elinde hangi kanıt var?', ['photos from moving in and out // Fotos vom Ein- und Auszug // giriş ve çıkış fotoğrafları', 'a signed record // ein unterschriebenes Protokoll // imzalı bir tutanak', 'a witness // einen Zeugen // bir tanık'], 0),
      C('dialogue_comprehension', 'What is the first step the lawyer suggests? // Was ist der erste Schritt? // Avukatın önerdiği ilk adım ne?', ['a written warning // eine schriftliche Mahnung // yazılı bir ihtar', 'a lawsuit at once // sofort Klage // hemen dava', 'calling the police // die Polizei rufen // polisi aramak'], 0),
      C('scenario_decision', 'You can’t afford a lawyer. What is the most sensible step? // Du kannst dir keinen Anwalt leisten. // Avukata paranız yetmiyor. En mantıklı adım ne?', ['Raspitati se o besplatnoj pravnoj pomoći.', 'Odustati od svega.', 'Uzeti stvari stanodavca dok ne vrati kauciju.'], 0),
      R('roleplay', 'You are the client. Explain your problem to the lawyer (a deposit, a faulty product or a work contract). // Du bist der Mandant. Erkläre dem Anwalt dein Problem. // Müvekkil sizsiniz. Sorununuzu avukata anlatın.', [
        ['Advokat', 'Dobar dan, izvolite. O čemu se radi?', 'Good afternoon, go ahead. What is it about? // Guten Tag, bitte. Worum geht es? // İyi günler, buyurun. Konu nedir?'],
        ['Ti', '…', true],
        ['Advokat', 'Imate li ugovor ili neki drugi dokaz?', 'Do you have a contract or other evidence? // Haben Sie einen Vertrag oder andere Beweise? // Sözleşmeniz ya da başka bir kanıtınız var mı?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  6: {
    i: 'Formal connectors: u skladu s, shodno, na osnovu, u vezi s. // Formelle Konnektoren. // Resmî bağlaçlar.',
    r: 'u-vezi-s',
    v: [
      v('u skladu s', 'phrase', 'in accordance with // gemäß|im Einklang mit // uyarınca|uygun olarak', { n: '+ instrumental: u skladu sa zakonom. // + Instrumental. // + araç hali.' }),
      v('shodno', 'preposition', 'pursuant to|according to (Bosnian: + dative) // gemäß (bosn.: + Dativ) // uyarınca (Boşnakçada + yönelme hali)', { reg: 'formal' }),
      v('na osnovu', 'phrase', 'on the basis of (Bosnian: + genitive) // auf Grund (bosn.: + Genitiv) // esasına göre|dayanarak'),
      v('naveden', 'adjective', 'stated|mentioned // angegeben|genannt // belirtilen', { f: { f: 'navedena', n: 'navedeno' } }),
    ],
    s: [
      s('U skladu sa članom 9. ugovora, obavještavam Vas o raskidu.', 'In accordance with Article 9 of the contract, I hereby notify you of the termination. // Gemäß Artikel 9 des Vertrags teile ich Ihnen die Kündigung mit. // Sözleşmenin 9. maddesi uyarınca sizi fesih hakkında bilgilendiriyorum.', 'U skladu', { reg: 'formal' }),
      s('Shodno navedenom, molim Vas da mi kauciju vratite u roku od osam dana.', 'In view of the above, I ask you to return my deposit within eight days. // Angesichts des Vorstehenden bitte ich Sie, mir die Kaution binnen acht Tagen zurückzuzahlen. // Yukarıda belirtilenler uyarınca depozitomu sekiz gün içinde iade etmenizi rica ediyorum.', 'Shodno', { reg: 'formal' }),
      s('U vezi s Vašim dopisom, dostavljamo tražene dokumente.', 'Regarding your letter, we are sending the requested documents. // Bezüglich Ihres Schreibens senden wir die angeforderten Unterlagen. // Yazınızla ilgili olarak istenen belgeleri gönderiyoruz.', 'U vezi', { reg: 'formal' }),
    ],
    g: gn('bs-g-formal-register', 'Official and legal Bosnian links ideas with fixed formal connectors: u skladu s(a) + instr., shodno + dat., na osnovu + gen., u vezi s(a) + instr., s obzirom na + acc., shodno navedenom / s tim u vezi (therefore). They make texts precise but heavy; use them in complaints, requests and contracts, not in everyday speech (instead of “zbog toga” in a chat). // Amtliches Bosnisch nutzt feste Konnektoren mit festen Kasus. Präzise, aber schwer – für Beschwerden, Anträge, Verträge, nicht für den Alltag. // Resmî Boşnakçada sabit bağlaçlar belirli hallerle kullanılır. Şikâyet, dilekçe ve sözleşmelerde; gündelik konuşmada değil.',
      [['Na osnovu priloženih fotografija vidljivo je da stan nije oštećen.', 'On the basis of the attached photos it is evident that the flat was not damaged. // Aus den beigefügten Fotos geht hervor, dass die Wohnung nicht beschädigt wurde. // Ekteki fotoğraflara dayanarak dairenin hasar görmediği açıktır.']]),
    xa: 'o0 t1',
    x: [
      Z('fill_blank', '___ zakonu, imate pravo na povrat novca. :: Shodno,U skladu,Na osnovu', ['Shodno'], 'Pursuant to the law, you are entitled to a refund. // Gemäß Gesetz haben Sie Anspruch auf Erstattung. // Kanun uyarınca para iadesi hakkınız var.'),
      C('case_selection', 'Na osnovu ___ fotografija …', ['priloženih', 'priloženim', 'priložene'], 0),
      I('sentence_transformation', 'Formal: “Zbog toga tražim da mi vratite novac.” → (use shodno navedenom) // Formell: // Resmî:', 'Shodno navedenom, tražim da mi vratite novac.|Shodno navedenom, molim Vas da mi vratite novac.'),
      C('correct_sentence_selection', 'Which sentence fits a formal complaint? // Welcher Satz passt zu einer Beschwerde? // Hangi cümle resmî bir şikâyete uyar?', ['U vezi s Vašom odlukom od 3. marta, podnosim prigovor.', 'Hej, nije mi jasna ta vaša odluka.', 'Ma pustite, nema veze.'], 0),
    ],
  },
  7: {
    i: 'Culture: the judicial system of Bosnia and Herzegovina. // Kultur: das Justizsystem von BiH. // Kültür: Bosna-Hersek’in yargı sistemi.',
    r: 'entitet kanton nadlezan',
    v: [
      n('pravosuđe', 'n', null, 'judiciary|justice system // die Justiz // yargı'),
      n('ustavni sud', 'm', null, 'constitutional court // das Verfassungsgericht // anayasa mahkemesi'),
      n('nadležnost', 'f', 'nadležnosti', 'jurisdiction|competence // die Zuständigkeit // yetki alanı'),
      v('višestepen', 'adjective', 'multi-level // mehrstufig // çok kademeli', { f: { f: 'višestepena', n: 'višestepeno' } }),
    ],
    c: 'The judiciary of Bosnia and Herzegovina reflects the country’s complex structure. At state level there is the Court of Bosnia and Herzegovina (Sud BiH), which deals among other things with war crimes, organised crime and cases under state law, and the Constitutional Court of BiH (Ustavni sud BiH). The two entities, the Federation of BiH and Republika Srpska, have their own court systems with municipal/basic, cantonal/district and supreme courts, and Brčko District has its own courts as well. Judges and prosecutors are appointed by the High Judicial and Prosecutorial Council (Visoko sudsko i tužilačko vijeće, VSTV). For citizens this means that it is not always obvious which court or office is competent; that is why legal advice, including free legal aid offered by some organisations and institutions, is important. Terminology also varies: advokat/odvjetnik, tužilac/tužitelj. (Simplified overview; details to be checked by a reviewer.) // Die Justiz von BiH spiegelt die komplexe Staatsstruktur. Auf Staatsebene gibt es den Gerichtshof von BiH (u. a. Kriegsverbrechen, organisierte Kriminalität) und das Verfassungsgericht von BiH. Die Entitäten Föderation BiH und Republika Srpska haben eigene Gerichtssysteme, ebenso der Distrikt Brčko. Richter und Staatsanwälte ernennt der Hohe Justiz- und Staatsanwaltschaftsrat (VSTV). Für Bürger ist nicht immer klar, welches Gericht zuständig ist; daher ist Rechtsberatung, auch kostenlose, wichtig. Auch die Begriffe variieren: advokat/odvjetnik, tužilac/tužitelj. (Vereinfacht; noch zu prüfen.) // BiH’nin yargısı ülkenin karmaşık yapısını yansıtır. Devlet düzeyinde Bosna-Hersek Mahkemesi (diğerlerinin yanı sıra savaş suçları ve organize suçlar) ve BiH Anayasa Mahkemesi vardır. İki entite, Bosna-Hersek Federasyonu ve Sırp Cumhuriyeti, kendi mahkeme sistemlerine sahiptir; Brčko Bölgesi’nin de kendi mahkemeleri vardır. Hâkim ve savcıları Yüksek Yargı ve Savcılık Konseyi (VSTV) atar. Vatandaşlar için hangi mahkemenin yetkili olduğu her zaman açık değildir; bu yüzden ücretsiz olanlar dahil hukuki danışmanlık önemlidir. Terimler de değişir: advokat/odvjetnik, tužilac/tužitelj. (Basitleştirilmiş özet; gözden geçirilmelidir.)',
    s: [
      s('Pravosuđe u BiH je višestepeno i organizovano na više nivoa vlasti.', 'The judiciary in BiH is multi-level and organised on several levels of government. // Die Justiz in BiH ist mehrstufig und auf mehreren Verwaltungsebenen organisiert. // BiH’de yargı çok kademelidir ve birkaç yönetim düzeyinde örgütlenmiştir.', 'Pravosuđe'),
      s('Prije nego što podnesete tužbu, provjerite koji sud je nadležan.', 'Before you file a lawsuit, check which court has jurisdiction. // Bevor Sie Klage einreichen, prüfen Sie, welches Gericht zuständig ist. // Dava açmadan önce hangi mahkemenin yetkili olduğunu kontrol edin.', 'nadležan'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Ko imenuje sudije i tužioce?', ['Visoko sudsko i tužilačko vijeće', 'građani na izborima', 'advokatska komora'], 0, { p: 'Sudije i tužioce u Bosni i Hercegovini imenuje Visoko sudsko i tužilačko vijeće (VSTV).' }),
      C('true_false', 'Brčko District has its own courts. // Der Distrikt Brčko hat eigene Gerichte. // Brčko Bölgesi’nin kendi mahkemeleri var.', ['true // richtig // doğru', 'false // falsch // yanlış'], 0),
      M('word_matching', [['odvjetnik', 'advokat'], ['tužitelj', 'tužilac'], ['nadležnost', 'jurisdiction // Zuständigkeit // yetki'], ['pravosuđe', 'judiciary // Justiz // yargı']]),
    ],
  },
  8: {
    i: 'Write a formal complaint (prigovor). // Schreib einen formellen Einspruch. // Resmî bir itiraz yazın.',
    r: 'prilog u-prilogu',
    v: [
      n('prigovor', 'm', 'prigovori', 'objection|formal complaint // der Einspruch|die Beschwerde // itiraz'),
      n('podnosilac', 'm', 'podnosioci', 'applicant|complainant // der Antragsteller // başvuran|dilekçe sahibi', { reg: 'formal' }),
    ],
    s: [
      s('U prilogu dostavljam kopiju ugovora i fotografije stana.', 'Attached I am sending a copy of the contract and photos of the flat. // Anbei sende ich eine Kopie des Vertrags und Fotos der Wohnung. // Ekte sözleşmenin bir kopyasını ve dairenin fotoğraflarını gönderiyorum.', 'U prilogu', { reg: 'formal' }),
    ],
    xa: 't0',
    x: [
      W('formal_email', 'Write a formal complaint (160–200 words) to a company or landlord (invented): reference (predmet), facts in order, legal or contractual basis (u skladu s, shodno), your request with a deadline, attachments, formal closing. Do not invent laws: refer to “the contract” or “the applicable law” in general. // Schreib einen formellen Einspruch (160–200 Wörter) an eine (erfundene) Firma oder einen Vermieter. Erfinde keine Gesetze. // (Uydurma) bir şirkete ya da ev sahibine resmî bir itiraz yazın (160–200 kelime). Kanun uydurmayın.', 160, 200,
        'Predmet: Prigovor zbog nevraćene kaucije\n\nPoštovani gospodine Mariću,\n\nu skladu sa članom 9. Ugovora o zakupu stana, zaključenog 1. septembra prošle godine, stan u Vašem vlasništvu predala sam Vam 30. juna ove godine. Ključeve ste tada preuzeli lično.\n\nShodno istom članu, kaucija se vraća u roku od 15 dana od predaje stana, umanjena samo za štetu utvrđenu zapisnikom. Zapisnik prilikom predaje nije sačinjen, a na fotografijama snimljenim na dan useljenja i iseljenja vidljivo je da je parket u istom stanju.\n\nDo danas mi kaucija nije vraćena, niti sam dobila pisano obrazloženje.\n\nS obzirom na navedeno, molim Vas da mi kauciju vratite na moj račun u roku od osam dana od prijema ovog prigovora. U suprotnom ću biti primorana zaštitu svojih prava potražiti sudskim putem.\n\nU prilogu dostavljam kopiju ugovora i fotografije stana.\n\nS poštovanjem,\nLana Kovačević\n(izmišljen primjer)',
        ck2('formal', 'Facts are in chronological order and a deadline is stated. // Fakten chronologisch, Frist genannt. // Olaylar kronolojik, son tarih belirtildi.', 'facts', 'len'), { rubric: ['task', 'formality', 'structure', 'grammar'] }),
      C('appropriate_response', 'Which closing line fits a formal complaint? // Welcher Schlusssatz passt? // Hangi kapanış cümlesi uyar?', ['U suprotnom ću zaštitu svojih prava potražiti sudskim putem.', 'Ako ne vratite, vidjet ćete vi svoje!', 'Hajde, vrati to, molim te.'], 0),
    ],
  },
  9: {
    i: 'Explain a legal problem clearly and calmly. // Erkläre ein rechtliches Problem klar und ruhig. // Hukuki bir sorunu açık ve sakin biçimde anlatın.',
    v: [
      v('koliko mi je poznato', 'phrase', 'as far as I know // soweit mir bekannt ist // bildiğim kadarıyla'),
      vb('ostvariti pravo', 'ostvarim,ostvare,ostvario', 'to exercise a right|to obtain one’s right // ein Recht geltend machen // hakkını kullanmak|elde etmek'),
    ],
    s: [
      s('Koliko mi je poznato, imam pravo na povrat novca u roku od četrnaest dana.', 'As far as I know, I am entitled to a refund within fourteen days. // Soweit mir bekannt ist, habe ich Anspruch auf Erstattung binnen vierzehn Tagen. // Bildiğim kadarıyla on dört gün içinde para iadesi hakkım var.', 'Koliko mi je poznato', { reg: 'formal' }),
    ],
    xa: 'r0 t0',
    x: [
      P('answer_spoken_question', { q: 'Explain (1.5–2 minutes) a legal problem you or someone you know had (or an invented one): what happened, which documents exist, what you think your rights are (use hedging: koliko mi je poznato, koliko znam), and what you plan to do. // Erkläre (1,5–2 Minuten) ein rechtliches Problem (echt oder erfunden). // Hukuki bir sorunu anlatın (1,5–2 dakika; gerçek ya da uydurma).', m: 'Opisat ću jedan izmišljen slučaj. Prije mjesec dana kupio sam preko interneta mašinu za veš. Kada je stigla, primijetio sam da ne radi program za centrifugu. Imam račun, garantni list i mailove s prodavačem. Prodavač kaže da je kvar nastao zbog moje greške, ali mašinu sam koristio samo dva puta. Koliko mi je poznato, u garantnom roku imam pravo na popravku ili zamjenu, ali nisam siguran kakva su tačno pravila za kupovinu preko interneta. Zato ću se prvo obratiti udruženju za zaštitu potrošača i tek onda, ako bude potrebno, advokatu.' }, { rubric: ['task', 'structure', 'clarity', 'grammar'] }),
      P('read_aloud', { t: 'Shodno navedenom, molim Vas da mi kauciju vratite u roku od osam dana.' }),
      C('appropriate_response', 'You are not sure about your rights. What do you say? // Du bist dir unsicher über deine Rechte. // Haklarınızdan emin değilsiniz. Ne dersiniz?', ['Koliko mi je poznato, imam pravo na zamjenu, ali to bih još provjerio.', 'Imam pravo na sve, to je sigurno.', 'Ne znam ništa i neću ništa.'], 0),
    ],
  },
  10: {
    i: 'Review: legal vocabulary, the legal passive, formal connectors. // Wiederholung: Rechtswortschatz, juristisches Passiv, formelle Konnektoren. // Tekrar: hukuk kelimeleri, hukuki edilgen, resmî bağlaçlar.',
    r: '*', xm: 6,
    s: [
      s('Na osnovu iskaza svjedoka sud je odbio tužbu.', 'On the basis of the witness statements the court dismissed the lawsuit. // Auf Grund der Zeugenaussagen wies das Gericht die Klage ab. // Tanık ifadelerine dayanarak mahkeme davayı reddetti.', 'Na osnovu'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Stranke su izbjegle suđenje jer su postigle ___.', ['nagodbu', 'tužbu', 'presudu'], 0),
      Z('fill_blank', 'Ugovor ___ na snagu danom potpisivanja. :: stupa,stoji,smatra', ['stupa'], 'The contract comes into force on the day of signing. // Der Vertrag tritt mit Unterzeichnung in Kraft. // Sözleşme imzalandığı gün yürürlüğe girer.'),
      I('grammar_correction', 'Correct the case: “U skladu sa zakon, vraćamo novac.” // Korrigiere den Kasus: // Hali düzeltin:', 'U skladu sa zakonom, vraćamo novac.'),
      I('translate_sentence', 'Translate: “The accused is considered innocent.” // Übersetze: „Der Angeklagte gilt als unschuldig.“ // Çevirin: “Sanık masum sayılır.”', 'Optuženi se smatra nevinim.'),
      C('listen_select', 'What does the announcement say? // Was sagt die Durchsage? // Duyuru ne diyor?', ['the hearing is postponed // der Termin ist verschoben // duruşma ertelendi', 'the court is closed forever // das Gericht schließt für immer // mahkeme kalıcı olarak kapandı', 'the verdict is announced now // das Urteil wird jetzt verkündet // karar şimdi açıklanıyor'], 0, { i: LISTEN, a: 'Obavještavamo stranke u predmetu broj sedam da je današnje ročište odgođeno. Novi termin bit će dostavljen pismenim putem.' }),
    ],
  },
};
