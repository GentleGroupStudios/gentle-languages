// B2 c17 Poljoprivreda – Agriculture (all figures in this chapter are invented and marked as such)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Agriculture: crops, harvest, livestock, subsidies, food safety. // Landwirtschaft: Kulturen, Ernte, Vieh, Subventionen, Lebensmittelsicherheit. // Tarım: ekinler, hasat, hayvancılık, sübvansiyonlar, gıda güvenliği.',
    r: 'poljoprivreda poljoprivrednik stoka njiva berba otkupna-cijena',
    v: [
      n('usjev', 'm', 'usjevi', 'crop // die Feldfrucht|die Kultur // ekin|mahsul'),
      n('žetva', 'f', 'žetve', 'harvest (grain) // die Ernte (Getreide) // hasat (tahıl)'),
      n('sjetva', 'f', 'sjetve', 'sowing // die Aussaat // ekim'),
      n('prinos', 'm', 'prinosi', 'yield // der Ertrag // verim|rekolte'),
      n('đubrivo', 'n', 'đubriva', 'fertiliser // der Dünger // gübre'),
      n('poticaj', 'm', 'poticaji', 'subsidy|incentive // die Förderung|die Subvention // teşvik|sübvansiyon', { n: 'Also subvencija. // Auch subvencija. // subvencija da denir.' }),
      n('stočarstvo', 'n', null, 'livestock farming // die Viehzucht // hayvancılık'),
      n('ratarstvo', 'n', null, 'arable farming // der Ackerbau // tarla tarımı'),
      n('sigurnost hrane', 'f', null, 'food safety // die Lebensmittelsicherheit // gıda güvenliği'),
      v('organski', 'adjective', 'organic // biologisch|Bio- // organik', { f: { f: 'organska', n: 'organsko' } }),
    ],
    s: [
      s('Zbog suše je prinos pšenice ove godine bio manji, pa farmeri traže veće poticaje.', 'Because of the drought the wheat yield was lower this year, so farmers are asking for higher subsidies. // Wegen der Dürre war der Weizenertrag dieses Jahr geringer, also fordern Landwirte höhere Förderungen. // Kuraklık nedeniyle bu yıl buğday verimi düşük oldu, bu yüzden çiftçiler daha fazla teşvik istiyor.', 'prinos'),
      s('U brdskim krajevima više je razvijeno stočarstvo nego ratarstvo.', 'In hilly regions livestock farming is more developed than arable farming. // In hügeligen Gegenden ist Viehzucht stärker entwickelt als Ackerbau. // Dağlık bölgelerde hayvancılık tarla tarımından daha gelişmiş.', 'stočarstvo'),
      s('Organska proizvodnja ne koristi umjetna đubriva ni pesticide.', 'Organic production uses neither artificial fertilisers nor pesticides. // Bioproduktion verwendet weder Kunstdünger noch Pestizide. // Organik üretim yapay gübre ya da tarım ilacı kullanmaz.', 'Organska'),
    ],
    xa: 'o0 t1 d0',
    x: [
      K('word_categorization', [['farming types // Landwirtschaftsarten // tarım türleri', ['stočarstvo', 'ratarstvo', 'pčelarstvo']], ['stages of the year // Phasen im Jahr // yılın aşamaları', ['sjetva', 'žetva', 'berba']]]),
      M('definition_matching', [['prinos', 'količina koja se dobije s jedne njive'], ['poticaj', 'novac koji država daje proizvođačima'], ['sjetva', 'stavljanje sjemena u zemlju'], ['đubrivo', 'sredstvo koje hrani biljke']], { i: I2.def }),
      C('vocabulary_in_context', 'Kontrola ___ provjerava da li su proizvodi zdravi za potrošače.', ['sigurnosti hrane', 'sjetve', 'žetve'], 0),
      C('antonym_selection', 'sjetva ↔ ?', ['žetva', 'đubrivo', 'prinos'], 0, { i: I2.ant }),
    ],
  },
  2: {
    i: 'Read: “Domaće je najbolje” – is it? A blog post; the author is invented. // Lies: „Domaće je najbolje“ – stimmt das? Erfundener Blog. // Okuyun: “Yerli malı en iyisidir” – öyle mi? Uydurma bir blog.',
    r: 'domaci porijeklo pijaca',
    v: [
      n('uvoz', 'm', null, 'import(s) // der Import|die Einfuhr // ithalat'),
      n('izvoz', 'm', null, 'export(s) // der Export|die Ausfuhr // ihracat'),
      v('uvozni', 'adjective', 'imported // importiert|Import- // ithal', { f: { f: 'uvozna', n: 'uvozno' } }),
      n('lanac snabdijevanja', 'm', 'lanci snabdijevanja', 'supply chain // die Lieferkette // tedarik zinciri'),
      vb('zavaravati', 'zavaravam,zavaravaju,zavaravao', 'to mislead|to deceive // täuschen // yanıltmak'),
    ],
    rd: rd2('Je li domaće uvijek najbolje?', 'essay',
      'Ovo je izmišljen blog izmišljene autorice.\n\nNa pijaci kod nas na svakoj tezgi piše „domaće“. Domaći sir, domaći med, domaći paradajz. Riječ prodaje bolje od bilo kakve reklame. Ali šta ona zaista znači?\n\nPrvo, „domaće“ nije zaštićen pojam. Na tezgi ga može napisati svako, i niko ne provjerava da li je paradajz zaista iz obližnjeg sela ili iz uvoza. Neki prodavači su pošteni, a neki, nažalost, zavaravaju kupce.\n\nDrugo, i istinski domaći proizvod nije automatski bolji. Ako se u bašti koristi previše hemije, „domaće“ može biti lošije od uvoznog proizvoda koji je prošao strogu kontrolu sigurnosti hrane.\n\nS druge strane, kupovina od lokalnih proizvođača ima prednosti koje ne treba zanemariti: kraći lanac snabdijevanja, manje transporta, svježija roba i novac koji ostaje u lokalnoj zajednici. Za mnoge male farme pijaca je jedini izvor prihoda.\n\nMoj zaključak: „domaće“ nije garancija, ali može biti dobar izbor – ako znate od koga kupujete. Zato imam „svoju“ teta-Zlatu, kod koje kupujem sir već deset godina. Poznajem njene krave po imenu. Ne šalim se.',
      [['tezga', 'market stall // der Marktstand // tezgâh'], ['pošten', 'honest // ehrlich // dürüst'], ['zanemariti', 'to neglect|to overlook // vernachlässigen // göz ardı etmek'], ['roba', 'goods // die Ware // mal|ürün'], ['izvor prihoda', 'source of income // die Einkommensquelle // gelir kaynağı']],
      [
        qi('Kakav stav ima autorica prema „domaćim“ proizvodima?', ['izbalansiran: vidi i prednosti i rizike', 'potpuno negativan', 'potpuno pozitivan, bez kritike'], 0),
        qs('Zašto „domaće“ nije garancija kvaliteta, prema tekstu?', ['jer pojam nije zaštićen i niko ga ne provjerava', 'jer je uvoz uvijek bolji', 'jer je zakonom zabranjen'], 0),
        qm('Koju prednost lokalne kupovine autorica NE spominje?', ['niže cijene', 'kraći lanac snabdijevanja', 'novac ostaje u zajednici'], 0),
        qt('Autorica kaže da je uvozna roba uvijek lošija.', 1),
        qv('„Ne šalim se“ na kraju teksta znači da autorica …', ['ozbiljno misli ono što je rekla', 'priča vic', 'ne zna imena krava'], 0),
      ]),
    x: [
      C('main_idea', 'What is the function of the last paragraph? // Welche Funktion hat der letzte Absatz? // Son paragrafın işlevi ne?', ['conclusion with a personal, humorous example // Fazit mit persönlichem, humorvollem Beispiel // kişisel, esprili bir örnekle sonuç', 'new statistics // neue Statistiken // yeni istatistikler', 'an advert for cheese // Werbung für Käse // peynir reklamı'], 0),
      M('word_matching', [['uvoz', 'import // Import // ithalat'], ['izvoz', 'export // Export // ihracat'], ['tezga', 'market stall // Marktstand // tezgâh'], ['lanac snabdijevanja', 'supply chain // Lieferkette // tedarik zinciri']]),
      C('contextual_vocabulary', '„Neki prodavači zavaravaju kupce“ – šta rade ti prodavači?', ['govore kupcima nešto što nije istina', 'daju popust', 'ne rade vikendom'], 0),
    ],
  },
  3: {
    i: 'Statistics: percentages and fractions – trećina, četvrtina, porasti za / na. // Statistik: Prozente und Brüche. // İstatistik: yüzdeler ve kesirler.',
    r: 'procenat prosjek tabela posto',
    v: [
      n('trećina', 'f', 'trećine', 'a third // ein Drittel // üçte bir'),
      n('četvrtina', 'f', 'četvrtine', 'a quarter // ein Viertel // dörtte bir'),
      n('polovina', 'f', 'polovine', 'half // die Hälfte // yarı', { id: 'polovina-b2' }),
      vb('udvostručiti se', 'udvostručim,udvostruče,udvostručio', 'to double // sich verdoppeln // ikiye katlanmak'),
      vb('prepoloviti se', 'prepolovim,prepolove,prepolovio', 'to halve // sich halbieren // yarıya inmek'),
      n('ispitanik', 'm', 'ispitanici', 'respondent (survey) // der Befragte // katılımcı (anket)', { n: 'Feminine: ispitanica. // Weiblich: ispitanica. // Dişil: ispitanica.' }),
    ],
    s: [
      s('U izmišljenoj anketi trećina ispitanika je rekla da kupuje na pijaci svake sedmice.', 'In an invented survey a third of respondents said they buy at the market every week. // In einer erfundenen Umfrage sagte ein Drittel der Befragten, dass sie jede Woche auf dem Markt kaufen. // Uydurma bir ankette katılımcıların üçte biri her hafta pazardan alışveriş yaptığını söyledi.', 'trećina'),
      s('Prema izmišljenim podacima, broj pčelara se za deset godina udvostručio.', 'According to invented data, the number of beekeepers doubled in ten years. // Laut erfundenen Daten hat sich die Zahl der Imker in zehn Jahren verdoppelt. // Uydurma verilere göre arıcı sayısı on yılda ikiye katlandı.', 'udvostručio'),
      s('Cijena je porasla za deset posto, na pet maraka po kilogramu. (izmišljen primjer)', 'The price rose by ten percent, to five marks a kilo. (invented example) // Der Preis stieg um zehn Prozent auf fünf Mark pro Kilo. (erfundenes Beispiel) // Fiyat yüzde on artarak kilosu beş marka çıktı. (uydurma örnek)', 'za deset posto'),
    ],
    g: gn('bs-g-numbers-statistics', 'posto is invariable and takes the genitive plural: dvadeset posto ispitanika. Fractions: polovina, trećina, četvrtina, dvije trećine + genitive; the verb agrees with the fraction (Trećina je rekla). Change: porasti/pasti/povećati se/smanjiti se ZA (by) and NA (to); udvostručiti se, prepoloviti se. Always name a real source and year for real data; in exercises, mark invented figures. // posto unveränderlich + Gen. Pl.; Brüche + Gen., Verb kongruiert mit dem Bruch; za = um, na = auf. Echte Daten mit Quelle; erfundene kennzeichnen. // posto çekimsiz + çoğul -in hali; kesirler + -in hali, fiil kesirle uyumlu; za = kadar, na = -e. Gerçek veriler kaynaklı; uydurmalar belirtilmeli.',
      [['Prodaja je pala za četvrtinu. (izmišljen primjer)', 'Sales fell by a quarter. (invented example) // Der Verkauf fiel um ein Viertel. (erfunden) // Satışlar dörtte bir düştü. (uydurma)']]),
    xa: 'o0 t1',
    x: [
      Z('fill_blank', 'Broj farmi se smanjio ___ trećinu. :: za,na,od', ['za'], 'The number of farms decreased by a third. // Die Zahl der Höfe sank um ein Drittel. // Çiftlik sayısı üçte bir azaldı.'),
      Z('fill_blank', 'Cijena je porasla ___ šest maraka. (= nova cijena je 6 KM) :: na,za,do', ['na'], 'The price rose to six marks. // Der Preis stieg auf sechs Mark. // Fiyat altı marka çıktı.'),
      C('case_selection', 'Dvadeset posto ___ (ispitanik) …', ['ispitanika', 'ispitanici', 'ispitanicima'], 0),
      M('word_matching', [['50 %', 'polovina'], ['33 %', 'trećina'], ['25 %', 'četvrtina'], ['×2', 'udvostručiti se']], { i: 'Match. // Zuordnen. // Eşleştirin.' }),
    ],
  },
  4: {
    i: 'Listen to an interview on a family farm. The farmer is invented. // Hör ein Interview auf einem Familienhof. Erfunden. // Bir aile çiftliğinde röportaj dinleyin. Uydurma.',
    r: 'plastenik pcelar kosnica isplatiti-se',
    v: [
      n('farma', 'f', 'farme', 'farm // der Bauernhof|die Farm // çiftlik', { id: 'farma-b2' }),
      n('otkupljivač', 'm', 'otkupljivači', 'buyer|wholesale purchaser // der Aufkäufer // toptancı alıcı'),
      v('od jutra do mraka', 'phrase', 'from dawn to dusk // von früh bis spät // sabahtan akşama kadar'),
    ],
    s: [
      s('Na farmi se radi od jutra do mraka, a vikend ne postoji.', 'On a farm you work from dawn to dusk, and there’s no such thing as a weekend. // Auf dem Hof arbeitet man von früh bis spät, Wochenende gibt es nicht. // Çiftlikte sabahtan akşama kadar çalışılır, hafta sonu diye bir şey yoktur.', 'od jutra do mraka'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the farmer’s main problem? // Was ist das Hauptproblem? // Çiftçinin asıl sorunu ne?', ['low prices from buyers and young people leaving // niedrige Aufkaufpreise und Abwanderung der Jungen // alıcıların düşük fiyatları ve gençlerin gitmesi', 'too much rain only // nur zu viel Regen // sadece çok yağmur', 'no electricity // kein Strom // elektrik yok'], 0, { i: LISTEN, a: 'Ovo je izmišljen intervju. Novinarka: Koliko dugo se bavite poljoprivredom? Farmer: Cijeli život. Imam dvadesetak krava i nešto plastenika. Novinarka: Isplati li se? Farmer: Nekad da, nekad ne. Mlijeko predajemo otkupljivaču, a on diktira cijenu. Kad cijena padne, a stočna hrana poskupi, radimo od jutra do mraka skoro za ništa. Ali najveći problem nije novac – nego to što mladi odlaze. Moj sin je u Austriji. Kaže da će se vratiti, ali ne znam. Novinarka: Šta bi pomoglo? Farmer: Stabilni poticaji i da se ljudi udruže, pa da zajedno prodajemo, a ne svako sam.' }),
      C('speaker_intention', 'What does he suggest at the end? // Was schlägt er am Ende vor? // Sonunda ne öneriyor?', ['that farmers cooperate and sell together // dass Bauern zusammenarbeiten und gemeinsam verkaufen // çiftçilerin birleşip birlikte satmasını', 'that he will sell the farm // dass er den Hof verkauft // çiftliği satacağını', 'that his son should stay abroad // dass sein Sohn im Ausland bleibt // oğlunun yurt dışında kalmasını'], 0, { a: 'Stabilni poticaji i da se ljudi udruže, pa da zajedno prodajemo, a ne svako sam.' }),
      C('listen_select', 'How many cows does he have? // Wie viele Kühe hat er? // Kaç ineği var?', ['about twenty // etwa zwanzig // yirmi kadar', 'two // zwei // iki', 'two hundred // zweihundert // iki yüz'], 0, { a: 'Imam dvadesetak krava i nešto plastenika.' }),
      I('listen_type', I2.listen, 'Na farmi se radi od jutra do mraka.', { a: 'Na farmi se radi od jutra do mraka.' }),
    ],
  },
  5: {
    i: 'At the farmers’ market: asking about origin and production. // Auf dem Bauernmarkt: nach Herkunft und Produktion fragen. // Pazarda: menşe ve üretim hakkında sormak.',
    r: 'pijaca kajmak sir domaci cjenkati-se',
    v: [
      v('odakle je', 'phrase', 'where is it from // woher ist es // nereden', { n: 'Odakle je ovaj sir? // Woher ist dieser Käse? // Bu peynir nereden?' }),
      v('prskan', 'adjective', 'sprayed (with pesticides) // gespritzt // ilaçlanmış', { f: { f: 'prskana', n: 'prskano' } }),
    ],
    d: dl('Na gradskoj pijaci // Auf dem Stadtmarkt // Şehir pazarında', 'Selma buys vegetables and cheese at the market and asks questions (invented scene). // Selma kauft Gemüse und Käse und stellt Fragen (erfunden). // Selma pazarda sebze ve peynir alıyor ve sorular soruyor (uydurma sahne).', [
      ['Selma', 'Dobro jutro. Je li ovaj paradajz vaš ili iz uvoza?', 'Good morning. Are these tomatoes yours or imported? // Guten Morgen. Sind die Tomaten von Ihnen oder importiert? // Günaydın. Bu domatesler sizin mi, ithal mi?'],
      ['Prodavač', 'Moj, iz bašte, iz Visokog. Nije prskan, ja to ne koristim.', 'Mine, from the garden, from Visoko. Not sprayed, I don’t use that. // Meine, aus dem Garten, aus Visoko. Nicht gespritzt, so etwas benutze ich nicht. // Benim, bahçeden, Visoko’dan. İlaçlanmadı, ben öyle şey kullanmam.'],
      ['Selma', 'Vidi se, nisu baš svi isti, ali tako i treba. A ovaj sir – je li od kravljeg ili ovčijeg mlijeka?', 'You can tell, they’re not all the same, but that’s how it should be. And this cheese – cow’s or sheep’s milk? // Man sieht es, sie sind nicht alle gleich, aber so soll es sein. Und dieser Käse – Kuh- oder Schafsmilch? // Belli oluyor, hepsi aynı değil ama öyle olmalı. Peki bu peynir – inek sütünden mi, koyun sütünden mi?'],
      ['Prodavač', 'Kravlji, mladi. Probajte slobodno.', 'Cow’s, young. Go ahead, taste it. // Kuhmilch, jung. Probieren Sie ruhig. // İnek, taze. Tadına bakın lütfen.'],
      ['Selma', 'Odličan je. Hoćete li mi spustiti malo ako uzmem kilo paradajza i pola kile sira?', 'It’s excellent. Will you give me a bit off if I take a kilo of tomatoes and half a kilo of cheese? // Ausgezeichnet. Geben Sie mir etwas Rabatt, wenn ich ein Kilo Tomaten und ein halbes Kilo Käse nehme? // Harika. Bir kilo domates ve yarım kilo peynir alırsam biraz indirim yapar mısınız?'],
      ['Prodavač', 'E, sa vama se ne isplati cjenkati – zaokružit ću na manje, pa da dođete opet.', 'Ah, it doesn’t pay to haggle with you – I’ll round it down, so you’ll come again. // Ach, mit Ihnen lohnt sich Feilschen nicht – ich runde ab, damit Sie wiederkommen. // Eh, sizinle pazarlık etmeye değmez – aşağı yuvarlarım, yine gelin diye.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does Selma want to know about the tomatoes? // Was will Selma über die Tomaten wissen? // Selma domatesler hakkında ne öğrenmek istiyor?', ['whether they are local or imported // ob sie heimisch oder importiert sind // yerli mi ithal mi olduğunu', 'their price in euros // den Preis in Euro // euro fiyatını', 'their colour // die Farbe // rengini'], 0),
      C('dialogue_comprehension', 'How does the seller react to haggling? // Wie reagiert der Verkäufer? // Satıcı pazarlığa nasıl tepki veriyor?', ['he rounds the price down with humour // er rundet humorvoll ab // esprili biçimde fiyatı aşağı yuvarlıyor', 'he refuses angrily // er lehnt wütend ab // öfkeyle reddediyor', 'he raises the price // er erhöht den Preis // fiyatı artırıyor'], 0),
      C('appropriate_response', 'You want to know if the honey is local. What do you ask? // Du willst wissen, ob der Honig von hier ist. // Balın yerli olup olmadığını öğrenmek istiyorsunuz.', ['Odakle je ovaj med – je li vaš?', 'Koliko je sati?', 'Imate li uvozni paradajz?'], 0),
      R('roleplay', 'You are at a market. Ask about origin, production and price, then try to haggle politely. // Frag auf dem Markt nach Herkunft, Produktion und Preis und feilsche höflich. // Pazarda menşe, üretim ve fiyatı sorun, sonra kibarca pazarlık edin.', [
        ['Prodavačica', 'Izvolite, šta vam treba?', 'Go ahead, what do you need? // Bitte, was brauchen Sie? // Buyurun, ne lazım?'],
        ['Ti', '…', true],
        ['Prodavačica', 'Sve je domaće, iz našeg sela.', 'Everything is home-grown, from our village. // Alles ist von hier, aus unserem Dorf. // Her şey yerli, köyümüzden.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  6: {
    i: 'Produced, imported, certified: passive participles on labels. // Produziert, importiert, zertifiziert: Partizipien auf Etiketten. // Üretilmiş, ithal edilmiş: etiketlerde edilgen ortaçlar.',
    v: [
      v('proizveden', 'adjective', 'produced|made // hergestellt // üretilmiş', { f: { f: 'proizvedena', n: 'proizvedeno' } }),
      v('uvezen', 'adjective', 'imported // eingeführt // ithal edilmiş', { f: { f: 'uvezena', n: 'uvezeno' } }),
      v('certificiran', 'adjective', 'certified // zertifiziert // sertifikalı', { f: { f: 'certificirana', n: 'certificirano' } }),
      v('pakovan', 'adjective', 'packed|packaged // verpackt // paketlenmiş', { f: { f: 'pakovana', n: 'pakovano' } }),
      n('deklaracija', 'f', 'deklaracije', 'label|product declaration // die Kennzeichnung|das Etikett // etiket|ürün bilgisi'),
    ],
    s: [
      s('Na deklaraciji piše: proizvedeno u BiH, pakovano u Hrvatskoj.', 'The label says: produced in BiH, packed in Croatia. // Auf dem Etikett steht: hergestellt in BiH, verpackt in Kroatien. // Etikette şöyle yazıyor: BiH’de üretilmiştir, Hırvatistan’da paketlenmiştir.', 'proizvedeno'),
      s('Med je certificiran kao organski proizvod.', 'The honey is certified as an organic product. // Der Honig ist als Bioprodukt zertifiziert. // Bal organik ürün olarak sertifikalı.', 'certificiran'),
      s('Riža je uvezena, a začini su pakovani u Sarajevu.', 'The rice is imported, and the spices are packed in Sarajevo. // Der Reis ist importiert, die Gewürze wurden in Sarajevo verpackt. // Pirinç ithal, baharatlar ise Saraybosna’da paketlenmiş.', 'uvezena'),
    ],
    g: gn('bs-g-passive-participle', 'Labels and official texts use passive participles as adjectives: proizveden (-a, -o), uvezen, pakovan, certificiran, testiran. The neuter form is typical on labels, agreeing with an implied “proizvod” or used impersonally: Proizvedeno u BiH. Formation: -iti → -en (proizvesti → proizveden, uvesti → uvezen), -ati → -an (pakovati → pakovan, testirati → testiran). // Etiketten nutzen Partizipien als Adjektive; Neutrum typisch: Proizvedeno u BiH. -iti → -en, -ati → -an. // Etiketler edilgen ortaçları sıfat olarak kullanır; nötr biçim tipiktir: Proizvedeno u BiH. -iti → -en, -ati → -an.',
      [['Ovaj sok je proizveden od jabuka uzgojenih u Gradačcu.', 'This juice is made from apples grown in Gradačac. // Dieser Saft ist aus in Gradačac angebauten Äpfeln hergestellt. // Bu meyve suyu Gradačac’ta yetiştirilen elmalardan üretilmiştir.']]),
    xa: 'o0 t1',
    x: [
      Z('affix_exercise', 'Ova čokolada je proizved___ u Tuzli. :: ena,en,eno', ['ena'], 'This chocolate was produced in Tuzla. // Diese Schokolade wurde in Tuzla hergestellt. // Bu çikolata Tuzla’da üretilmiştir.'),
      I('sentence_transformation', 'Label style: “Firma je pakovala čaj u Mostaru.” → Čaj je … // Etikettenstil: // Etiket üslubu:', 'Čaj je pakovan u Mostaru.'),
      M('word_matching', [['proizvesti', 'proizveden'], ['uvesti', 'uvezen'], ['pakovati', 'pakovan'], ['testirati', 'testiran']], { i: 'Match infinitive and participle. // Infinitiv und Partizip zuordnen. // Mastar ve ortacı eşleştirin.' }),
      C('correct_sentence_selection', 'Which label is correct? // Welches Etikett ist richtig? // Hangi etiket doğru?', ['Proizvedeno u Bosni i Hercegovini.', 'Proizvedeni u Bosni i Hercegovini.', 'Proizvodilo u Bosni i Hercegovini.'], 0),
    ],
  },
  7: {
    i: 'Culture: Herzegovinian wine and honey. // Kultur: Wein und Honig aus der Herzegowina. // Kültür: Hersek şarabı ve balı.',
    r: 'med grozdje',
    v: [
      n('vinarija', 'f', 'vinarije', 'winery // das Weingut|die Kellerei // şarap evi'),
      n('vinova loza', 'f', null, 'grapevine // die Weinrebe // asma'),
      n('sorta', 'f', 'sorte', 'variety (of plant) // die Sorte // çeşit'),
      n('kadulja', 'f', null, 'sage (plant) // der Salbei // adaçayı', { n: 'Also žalfija. // Auch žalfija. // žalfija da denir.' }),
      v('kraški', 'adjective', 'karst // Karst- // karstik', { f: { f: 'kraška', n: 'kraško' } }),
    ],
    c: 'Herzegovina, in the south of BiH, has a Mediterranean-influenced climate with hot, sunny summers and karst landscape. Besides tobacco and fruit such as figs and pomegranates, the region is known for wine-growing around Mostar, Čapljina, Ljubuški, Međugorje and Trebinje. The best-known local grape varieties are Žilavka (white) and Blatina (red). Many small family wineries welcome visitors for tastings, and wine routes have become part of the tourist offer. Herzegovina is also known for honey, especially from Mediterranean herbs such as sage, which grow on the karst. Not everyone in BiH drinks alcohol, for religious or personal reasons; for them the region’s honey, juices and figs are just as much part of the culinary heritage. (Facts to be checked by a reviewer.) // Die Herzegowina im Süden von BiH hat ein mediterran geprägtes Klima mit heißen Sommern und Karstlandschaft. Neben Tabak und Obst wie Feigen und Granatäpfeln ist die Region für Weinbau um Mostar, Čapljina, Ljubuški, Međugorje und Trebinje bekannt. Die bekanntesten heimischen Rebsorten sind Žilavka (weiß) und Blatina (rot). Viele kleine Familienweingüter bieten Verkostungen an. Bekannt ist auch der Honig, besonders aus mediterranen Kräutern wie Salbei. Nicht alle in BiH trinken Alkohol – aus religiösen oder persönlichen Gründen; für sie gehören Honig, Säfte und Feigen ebenso zum kulinarischen Erbe. (Noch zu prüfen.) // BiH’nin güneyindeki Hersek, sıcak ve güneşli yazları ve karstik arazisiyle Akdeniz etkili bir iklime sahiptir. Tütün ve incir, nar gibi meyvelerin yanında bölge Mostar, Čapljina, Ljubuški, Međugorje ve Trebinje çevresindeki bağcılığıyla tanınır. En bilinen yerli üzüm çeşitleri Žilavka (beyaz) ve Blatina’dır (kırmızı). Birçok küçük aile şarap evi tadım için ziyaretçi kabul eder. Bölge ayrıca özellikle karst üzerinde yetişen adaçayı gibi Akdeniz bitkilerinden elde edilen balıyla bilinir. BiH’de herkes alkol tüketmez – dinî ya da kişisel nedenlerle; onlar için bal, meyve suları ve incirler de mutfak mirasının parçasıdır. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Žilavka je bijela, a Blatina crvena sorta grožđa iz Hercegovine.', 'Žilavka is a white and Blatina a red grape variety from Herzegovina. // Žilavka ist eine weiße, Blatina eine rote Rebsorte aus der Herzegowina. // Žilavka beyaz, Blatina ise kırmızı bir Hersek üzüm çeşidi.', 'sorta'),
      s('Pčele na kraškim brdima skupljaju nektar s kadulje.', 'Bees on the karst hills collect nectar from sage. // Bienen auf den Karsthügeln sammeln Nektar vom Salbei. // Karstik tepelerdeki arılar adaçayından nektar topluyor.', 'kadulje'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Zašto je Hercegovina pogodna za vinovu lozu?', ['zbog toplih, sunčanih ljeta i mediteranske klime', 'zbog hladnih zima i snijega', 'zbog velikih ravnica i kiše'], 0, { p: 'Hercegovina ima klimu pod uticajem Mediterana: ljeta su topla i sunčana, a tlo je kraško. Takvi uslovi odgovaraju vinovoj lozi, smokvama i ljekovitom bilju.' }),
      M('word_matching', [['Žilavka', 'bijela sorta'], ['Blatina', 'crvena sorta'], ['kadulja', 'ljekovita biljka'], ['vinarija', 'mjesto gdje se pravi vino']]),
      C('true_false', 'The text says everyone in BiH drinks wine. // Laut Text trinken alle in BiH Wein. // Metne göre BiH’de herkes şarap içiyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  8: {
    i: 'Describe a graph. All data are invented. // Beschreib ein Diagramm. Alle Daten sind erfunden. // Bir grafiği betimleyin. Tüm veriler uydurmadır.',
    v: [
      n('grafikon', 'm', 'grafikoni', 'chart|graph // das Diagramm // grafik'),
      n('osa', 'f', 'ose', 'axis // die Achse // eksen'),
      v('nagli', 'adjective', 'sudden|sharp // plötzlich|steil // ani|keskin', { f: { f: 'nagla', n: 'naglo' } }),
      v('postepen', 'adjective', 'gradual // allmählich // kademeli', { f: { f: 'postepena', n: 'postepeno' } }),
      n('trend', 'm', 'trendovi', 'trend // der Trend // eğilim'),
    ],
    s: [
      s('Grafikon pokazuje postepen rast do 2020. i nagli pad nakon toga. (izmišljeni podaci)', 'The chart shows gradual growth until 2020 and a sharp fall after that. (invented data) // Das Diagramm zeigt ein allmähliches Wachstum bis 2020 und danach einen steilen Rückgang. (erfundene Daten) // Grafik 2020’ye kadar kademeli bir artış ve sonrasında keskin bir düşüş gösteriyor. (uydurma veriler)', 'postepen'),
    ],
    xa: 't0',
    x: [
      W('description', 'Describe this INVENTED chart in 120–150 words: “Number of registered beekeepers in an invented municipality, 2015–2023: 2015: 40; 2017: 55; 2019: 80; 2021: 78; 2023: 120.” Introduce the chart, describe the main trend, compare years (za/na, udvostručiti se), mention exceptions and draw a cautious conclusion. Say that the data are invented. // Beschreib dieses ERFUNDENE Diagramm (120–150 Wörter). // Bu UYDURMA grafiği betimleyin (120–150 kelime).', 120, 150,
        'Grafikon prikazuje broj registrovanih pčelara u jednoj izmišljenoj općini od 2015. do 2023. godine. Podaci su izmišljeni i služe samo kao vježba.\n\nNa prvi pogled vidi se jasan trend rasta. Godine 2015. bilo je registrovano četrdeset pčelara, a dvije godine kasnije pedeset i pet. Najveći skok desio se između 2017. i 2019., kada je broj porastao za dvadeset pet, na osamdeset.\n\nJedini izuzetak je 2021. godina, kada je broj neznatno pao, na sedamdeset osam. Mogući razlog može biti loša sezona, ali iz grafikona se to ne može zaključiti.\n\nNakon toga slijedi nagli rast: 2023. godine u općini je bilo sto dvadeset pčelara, što znači da se njihov broj u osam godina utrostručio.\n\nZaključno, pčelarstvo u ovoj općini pokazuje stabilan rast, ali za objašnjenje uzroka trebali bismo više podataka.',
        ck2('Introduces the chart and says the data are invented. // Diagramm eingeführt; Daten als erfunden gekennzeichnet. // Grafik tanıtıldı; verilerin uydurma olduğu belirtildi.', 'Uses za/na correctly and draws a cautious conclusion. // za/na korrekt, vorsichtiges Fazit. // za/na doğru, temkinli sonuç.', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('vocabulary_in_context', 'Od 40 do 120 – broj se ___.', ['utrostručio', 'prepolovio', 'udvostručio'], 0),
    ],
  },
  9: {
    i: 'Present statistics orally. // Statistiken mündlich präsentieren. // İstatistikleri sözlü sunmak.',
    r: 'kao-sto-vidite',
    v: [
      v('valja istaći', 'phrase', 'it is worth pointing out // es ist hervorzuheben // belirtmek gerekir ki', { reg: 'formal' }),
      vb('ukazivati na', 'ukazujem,ukazuju,ukazivao', 'to point to|to indicate // hinweisen auf // işaret etmek'),
    ],
    s: [
      s('Kao što vidite na grafikonu, potrošnja je rasla sve do posljednje godine. (izmišljeni podaci)', 'As you can see on the chart, consumption grew until the last year. (invented data) // Wie Sie im Diagramm sehen, stieg der Verbrauch bis zum letzten Jahr. (erfundene Daten) // Grafikte gördüğünüz gibi tüketim son yıla kadar arttı. (uydurma veriler)', 'Kao što vidite'),
      s('Valja istaći da podaci ukazuju na trend, ali ne objašnjavaju uzrok.', 'It is worth pointing out that the data indicate a trend but do not explain the cause. // Hervorzuheben ist, dass die Daten auf einen Trend hinweisen, aber nicht die Ursache erklären. // Belirtmek gerekir ki veriler bir eğilime işaret ediyor ama nedenini açıklamıyor.', 'Valja istaći'),
    ],
    xa: 'r0 t1',
    x: [
      P('presentation', { q: 'Present the invented beekeeper chart from lesson 8 (or invented data of your own, clearly marked) in 1.5 minutes: introduce, describe the trend, point out one exception, conclude cautiously. // Präsentiere die erfundenen Daten (1,5 Minuten). // Uydurma verileri sunun (1,5 dakika).', m: 'Dobar dan. Pokazat ću vam grafikon o broju pčelara u jednoj izmišljenoj općini – dakle, podaci nisu stvarni. Kao što vidite, od 2015. do 2023. broj pčelara je porastao s četrdeset na sto dvadeset, što znači da se utrostručio. Najveći rast bio je između 2017. i 2019. godine. Valja istaći jedan izuzetak: 2021. broj je blago pao. Ovi podaci ukazuju na pozitivan trend, ali ne govore nam ništa o uzrocima – za to bi trebalo razgovarati s pčelarima. Hvala na pažnji.' }, { rubric: ['task', 'structure', 'clarity', 'grammar'] }),
      C('appropriate_response', 'Someone asks the cause of a trend you can’t explain from the data. // Jemand fragt nach der Ursache. // Biri nedenini soruyor.', ['Iz ovih podataka to ne možemo zaključiti; trebalo bi dodatno istraživanje.', 'Sigurno zbog klime, to svi znaju.', 'Nije bitno.'], 0),
    ],
  },
  10: {
    i: 'Review: agriculture vocabulary, statistics, passive participles. // Wiederholung: Landwirtschaft, Statistik, Partizipien. // Tekrar: tarım kelimeleri, istatistik, edilgen ortaçlar.',
    r: '*', xm: 6,
    s: [
      s('Prema izmišljenim podacima, četvrtina povrća na pijaci je uvezena.', 'According to invented data, a quarter of the vegetables at the market are imported. // Laut erfundenen Daten ist ein Viertel des Gemüses auf dem Markt importiert. // Uydurma verilere göre pazardaki sebzelerin dörtte biri ithal.', 'četvrtina'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Zbog suše je ___ kukuruza bio mnogo manji.', ['prinos', 'poticaj', 'izvoz'], 0),
      Z('fill_blank', 'Pedeset ___ ispitanika kupuje domaće. (izmišljeno) :: posto,posta,postu', ['posto'], 'Fifty percent of respondents buy local. (invented) // Fünfzig Prozent der Befragten kaufen heimisch. (erfunden) // Katılımcıların yüzde ellisi yerli alıyor. (uydurma)'),
      I('sentence_transformation', 'Label: “Firma je proizvela sok u Gradačcu.” → Sok je … // Etikett: // Etiket:', 'Sok je proizveden u Gradačcu.'),
      C('listen_select', 'What does the market announcement say? // Was sagt die Marktdurchsage? // Pazar duyurusu ne diyor?', ['local producers get free stalls on Saturdays // Erzeuger aus der Region bekommen samstags kostenlose Stände // yerel üreticiler cumartesi ücretsiz tezgâh alıyor', 'the market is closing // der Markt schließt // pazar kapanıyor', 'only imported goods are allowed // nur Importware erlaubt // sadece ithal mallara izin var'], 0, { i: LISTEN, a: 'Ovo je izmišljena obavijest. Od iduće sedmice lokalni proizvođači subotom mogu besplatno koristiti tezge u novom dijelu pijace. Prijave u upravi pijace.' }),
      W('short_message', 'Write a short review (40–60 words) of a market or shop where you buy food. // Schreib eine kurze Bewertung (40–60 Wörter) eines Marktes oder Ladens. // Yiyecek aldığınız bir pazar ya da dükkân için kısa bir değerlendirme yazın (40–60 kelime).', 40, 60, 'Pijacu u mom kvartu obožavam subotom ujutro. Povrće je svježe, a većina prodavača rado kaže odakle je roba. Cijene nisu najniže, ali kvalitet je odličan. Jedina mana: nema dovoljno mjesta za parking, pa je bolje doći pješice ili biciklom. Preporučujem tezgu sa sirom na kraju reda!', ck2('task', 'len'), { rubric: ['task', 'vocabulary', 'grammar'] }),
    ],
  },
};
