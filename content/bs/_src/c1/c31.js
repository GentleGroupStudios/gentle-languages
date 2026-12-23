// C1 c31 Ironija – Humour, irony and wordplay. The satirical texts and show are original and invented; real cultural facts are listed in REVIEW_NOTES.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Vocabulary of humour: satire, irony, pun, punchline, allusion, subtext. // Wortschatz Humor. // Mizah kelimeleri.',
    r: 'satira ironija sarkazam igra-rijeci vic fora parodija komicar ironican podtekst',
    v: [
      n('satiričar', 'm', 'satiričari', 'satirist // der Satiriker // hicivci', { n: 'f. satiričarka. // f. satiričarka. // Kadın: satiričarka.' }),
      n('dosjetka', 'f', 'dosjetke', 'witticism|quip // der Geistesblitz|Witz // nükte'),
      n('skeč', 'm', 'skečevi', 'sketch (comedy) // der Sketch // skeç'),
      n('karikatura', 'f', 'karikature', 'caricature|cartoon // die Karikatur // karikatür'),
      n('poanta', 'f', 'poante', 'punchline|point // die Pointe // espri noktası|asıl nokta'),
      n('aluzija', 'f', 'aluzije', 'allusion // die Anspielung // ima|gönderme'),
      n('dvosmislenost', 'f', null, 'ambiguity|double meaning // die Zweideutigkeit // iki anlamlılık'),
      n('kalambur', 'm', 'kalamburi', 'pun // das Wortspiel|der Kalauer // cinas|kelime oyunu', { reg: 'literary' }),
      n('podsmijeh', 'm', null, 'derision|mockery // der Hohn // alay'),
    ],
    s: [
      s('Poanta vica krije se u dvosmislenosti jedne jedine riječi.', 'The punchline of the joke lies in the double meaning of a single word. // Die Pointe liegt in der Zweideutigkeit … // Fıkranın esprisi tek bir kelimenin iki anlamlılığında saklı.', 'Poanta vica'),
      s('Satiričar je aluzijom na poznatu reklamu ismijao političko obećanje.', 'With an allusion to a well-known advert, the satirist mocked a political promise. // Mit einer Anspielung auf eine bekannte Werbung … // Hicivci, bilinen bir reklama göndermeyle siyasi bir vaadi alaya aldı.', 'aluzijom'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['poanta', 'iznenađujući završetak koji vic čini smiješnim'], ['aluzija', 'posredno upućivanje na nešto poznato'], ['podtekst', 'značenje koje nije izrečeno, ali se podrazumijeva'], ['kalambur', 'igra riječi zasnovana na sličnom zvuku ili dvostrukom značenju']], { i: I3.def }),
      K('word_categorization', [['genres // Gattungen // türler', ['skeč', 'karikatura', 'parodija']], ['devices // Mittel // araçlar', ['aluzija', 'kalambur', 'dvosmislenost']]]),
      C('vocabulary_in_context', 'Nije rekao ništa direktno, ali svi su razumjeli ___.', ['podtekst', 'skeč', 'karikaturu'], 0),
      C('synonym_selection', 'dosjetka ≈ ?', ['duhovita opaska', 'dugačak roman', 'ozbiljna kritika'], 0, { i: I3.syn }),
    ],
  },
  2: {
    i: 'Read an original satirical column (invented). // Lies eine erfundene satirische Kolumne. // Uydurma bir hiciv köşe yazısı okuyun.',
    r: 'kolumna',
    v: [
      v('svečano otvoriti', 'phrase', 'to open ceremonially // feierlich eröffnen // törenle açmak'),
    ],
    rd: rd2('Svečano otvoren semafor', 'essay',
      '(Ovo je izmišljen satirični tekst; grad, osobe i događaji su izmišljeni.)\n\nU prisustvu najviših zvaničnika, predstavnika medija i jednog slučajnog prolaznika, u našem gradu je jučer svečano otvoren novi semafor. Projekat, koji je pripreman punih jedanaest godina, predstavlja, kako je istaknuto, „historijski iskorak u oblasti saobraćajne svjetlosne signalizacije“.\n\nGradonačelnik je u emotivnom obraćanju podsjetio da su mnogi sumnjali. „Govorili su nam: nemoguće je postaviti semafor za manje od deset godina. Danas im odgovaramo: jedanaest je sasvim dovoljno.“ Ministar je, presjecajući vrpcu, dodao da je semafor „u potpunosti usklađen s evropskim standardima, posebno u pogledu crvenog svjetla“.\n\nPrisutni su s posebnim ponosom istakli da semafor ima sva tri svjetla. Zeleno svjetlo, doduše, zasad ne radi, ali je, prema riječima nadležnih, „u fazi tendera“. Do tada se građanima preporučuje strpljenje, koje je, kako su naglasili, „naša najveća tradicija“.\n\nNa kraju svečanosti podijeljene su zahvalnice svima koji su doprinijeli projektu, uključujući i tri prethodne vlade, koje su, svaka u svom mandatu, projekat uspješno odgađale. Slučajni prolaznik, upitan za utisak, kratko je izjavio: „Lijepo. Samo ne znam kako ću sad preći ulicu.“',
      [['zvaničnik', 'official // der Funktionär // yetkili'], ['iskorak', 'step forward // der Schritt nach vorn // ileri adım'], ['presjeći vrpcu', 'to cut the ribbon // das Band durchschneiden // kurdele kesmek'], ['tender', 'tender|public procurement // die Ausschreibung // ihale'], ['zahvalnica', 'certificate of thanks // die Dankesurkunde // teşekkür belgesi']],
      [
        qi('Šta je glavna meta satire?', ['sporost i hvalisanje vlasti u javnim projektima', 'saobraćajne nesreće', 'evropski standardi'], 0),
        qs('Koliko je, prema tekstu, trajala priprema projekta?', ['jedanaest godina', 'deset dana', 'tri mjeseca'], 0),
        qm('Šta je ironično u rečenici o „sva tri svjetla“?', ['zeleno svjetlo ne radi, pa ponos nije opravdan', 'semafor ima četiri svjetla', 'svjetla su previše jaka'], 0),
        qt('Prethodne vlade su, prema tekstu, projekat ubrzavale.', 1),
        qv('„U fazi tendera“ u ovom kontekstu ironično znači …', ['da se neće uskoro riješiti', 'da je završeno', 'da je besplatno'], 0),
      ]),
    x: [
      C('long_reading', 'What is the function of the “slučajni prolaznik”? // Welche Funktion hat der Passant? // Tesadüfi yayanın işlevi ne?', ['the ordinary citizen whose plain remark reveals the absurdity // der Bürger, dessen schlichte Bemerkung die Absurdität zeigt // sade sözüyle saçmalığı açığa çıkaran sıradan vatandaş', 'a politician in disguise // verkleideter Politiker // kılık değiştirmiş politikacı', 'the author’s enemy // Feind des Autors // yazarın düşmanı'], 0),
      C('mc_comprehension', '“… koje su projekat uspješno odgađale.” – Which device? // Welches Mittel? // Hangi araç?', ['irony through an unexpected positive word // Ironie durch unerwartetes positives Wort // beklenmedik olumlu kelimeyle ironi', 'a pun on sound // Klangwortspiel // ses cinası', 'a neutral fact // neutrale Tatsache // tarafsız olgu'], 0),
    ],
  },
  3: {
    i: 'Irony markers: exaggerated praise, kao bajagi, tobože, baš, ma nemoj, quotation marks, mismatch of register. // Ironiesignale. // İroni işaretleri.',
    v: [
      v('tobože', 'particle', 'supposedly|allegedly (ironic) // angeblich|vorgeblich // sözde|güya'),
      v('bajagi', 'particle', 'as if|supposedly (colloquial) // angeblich|als ob // güya|sanki', { reg: 'colloquial', n: 'Often kao bajagi. // Oft kao bajagi. // Çoğunlukla kao bajagi.' }),
      v('ma nemoj', 'interjection', 'you don’t say (ironic) // ach was|nicht doch // yok canım|deme', { reg: 'colloquial' }),
    ],
    s: [
      s('Tobože su radili cijelu noć, a ujutro ništa nije bilo gotovo.', 'They supposedly worked all night, and in the morning nothing was finished. // Angeblich arbeiteten sie die ganze Nacht … // Güya bütün gece çalıştılar, sabah hiçbir şey bitmemişti.', 'Tobože'),
      s('„Baš si se potrudio“, rekla je gledajući neoprane sudove.', '“You really made an effort,” she said, looking at the unwashed dishes. // „Du hast dir ja richtig Mühe gegeben“ … // “Çok uğraşmışsın”, dedi yıkanmamış bulaşıklara bakarak.', 'Baš si se potrudio'),
    ],
    g: gn('bs-g-wordplay', 'Irony says the opposite of, or something different from, what is meant; the listener must detect a mismatch. Common markers: particles tobože, bajagi / kao bajagi (claimed but not true), baš (Baš lijepo! said of something bad), interjections ma nemoj, ma da, kako da ne; exaggerated praise or officialese for trivial things (historijski iskorak for a traffic light); quotation marks in writing („stručnjaci“); register mismatch; a deadpan understatement. Wordplay (igra riječi, kalambur) uses homonymy and similar sound. In writing, irony needs context; without it, readers may take it literally. // Ironie: Gegenteil oder anderes als gemeint; Signale: tobože, (kao) bajagi, baš, ma nemoj, kako da ne; übertriebenes Lob, Amtssprache für Triviales, Anführungszeichen, Registerbruch, Understatement. Wortspiel durch Homonymie und Klang. // İroni: kastedilenin tersi ya da başkası; işaretler: tobože, (kao) bajagi, baš, ma nemoj, kako da ne; abartılı övgü, önemsiz şey için resmî dil, tırnak işareti, üslup kırılması, hafife alma. Kelime oyunu eş seslilik ve ses benzerliğiyle.',
      [['Kako da ne, sigurno će autobus doći na vrijeme.', 'Oh sure, the bus will certainly come on time. // Na klar, der Bus kommt sicher pünktlich. // Tabii canım, otobüs kesin vaktinde gelir.']]),
    xa: 'o0 t1',
    x: [
      C('mc_comprehension', '„Kako da ne, sigurno će autobus doći na vrijeme.“ – What does the speaker really think? // Was denkt der Sprecher wirklich? // Konuşan aslında ne düşünüyor?', ['the bus will be late // der Bus kommt zu spät // otobüs geç kalacak', 'the bus is always punctual // immer pünktlich // otobüs hep dakik', 'there is no bus // kein Bus // otobüs yok'], 0, { i: I3.imp }),
      Z('fill_blank', '___ je bio bolestan, a vidjeli su ga na utakmici.', ['Tobože :: Tobože,Zaista,Srećom'], 'He was supposedly ill, but they saw him at the match. // Angeblich krank … // Güya hastaydı ama onu maçta görmüşler.'),
      K('word_categorization', [['ironic markers // Ironiesignale // ironi işaretleri', ['tobože', 'kao bajagi', 'ma nemoj', 'kako da ne']], ['sincere intensifiers // aufrichtige Verstärker // içten pekiştireçler', ['zaista', 'stvarno', 'uistinu']]]),
      I('sentence_transformation', 'Make the sentence ironic with an exaggerated official tone: “Popravili su jednu rupu na cesti.” // Ironisch umschreiben. // İronik hâle getirin.', 'U historijskom poduhvatu svečano je popravljena jedna rupa na cesti.|Nakon višegodišnjih napora, historijski je popravljena jedna rupa na cesti.'),
    ],
  },
  4: {
    i: 'Listen to an excerpt from an invented satirical radio show. // Hör einen Ausschnitt aus einer erfundenen Satiresendung. // Uydurma bir hiciv programından bir bölüm dinleyin.',
    v: [
      n('voditelj', 'm', 'voditelji', 'presenter|host // der Moderator // sunucu', { id: 'voditelj-c1' }),
      v('stoji na raspolaganju', 'phrase', 'is available (officialese) // steht zur Verfügung // emre hazırdır'),
    ],
    s: [
      s('Ministarstvo vam stoji na raspolaganju svakog drugog utorka od deset do deset i petnaest.', 'The ministry is at your disposal every second Tuesday from ten to quarter past ten. // Das Ministerium steht jeden zweiten Dienstag … zur Verfügung. // Bakanlık her iki salıda bir ondan on biri çeyrek geçeye kadar hizmetinizdedir.', 'stoji na raspolaganju'),
    ],
    xa: 'd0 t0',
    x: [
      C('extended_listening', 'What is being satirised? // Was wird satirisch dargestellt? // Neyle alay ediliyor?', ['inaccessible bureaucracy presented as excellent service // unzugängliche Bürokratie als Top-Service // ulaşılamayan bürokrasinin mükemmel hizmet gibi sunulması', 'sports results // Sportergebnisse // spor sonuçları', 'the weather // das Wetter // hava durumu'], 0, { i: LISTEN, a: 'Ovo je izmišljen satirični skeč. – Dobro veče, dragi slušaoci. Imamo sjajne vijesti: novi šalter za građane otvoren je danas i stoji vam na raspolaganju svakog drugog utorka od deset do deset i petnaest. Zahtjeve primamo isključivo lično, ali je ulaz u zgradu zbog renoviranja privremeno zatvoren. Za sve informacije možete nazvati broj koji je, nažalost, trenutno nedostupan. Ministarstvo ovim putem zahvaljuje građanima na razumijevanju, koje im, kako kažu, nikad nije nedostajalo.' }),
      C('speaker_intention', 'What is the effect of the calm, official tone? // Wirkung des ruhigen Amtstons? // Sakin resmî tonun etkisi ne?', ['it makes the absurd conditions sound normal, which creates irony // Absurdes klingt normal – Ironie // saçma koşulları normal gibi gösterip ironi yaratıyor', 'it informs neutrally // neutral // tarafsız bilgi veriyor', 'it is rude // unhöflich // kaba'], 0, { a: 'Ministarstvo ovim putem zahvaljuje građanima na razumijevanju, koje im, kako kažu, nikad nije nedostajalo.' }),
      M('listen_match', [['šalter', 'svaki drugi utorak, 15 minuta'], ['zahtjevi', 'samo lično'], ['ulaz u zgradu', 'zatvoren zbog renoviranja'], ['broj telefona', 'nedostupan']], { i: LISTEN, a: 'Šalter radi svakog drugog utorka od deset do deset i petnaest. Zahtjeve primamo samo lično. Ulaz je zatvoren zbog renoviranja. Broj je trenutno nedostupan.' }),
      I('dictation', I3.listen, 'Ministarstvo ovim putem zahvaljuje građanima na razumijevanju.', { a: 'Ministarstvo ovim putem zahvaljuje građanima na razumijevanju.' }),
    ],
  },
  5: {
    i: 'Idioms in context: understanding and using idioms with nuance. // Redewendungen im Kontext. // Bağlam içinde deyimler.',
    v: [
      v('praviti se Englez', 'phrase', 'to play dumb|pretend not to notice // sich dumm stellen // anlamamazlıktan gelmek', { reg: 'colloquial' }),
      v('prodavati maglu', 'phrase', 'to sell hot air|make empty promises // leere Versprechungen machen // boş vaatte bulunmak|palavra satmak', { reg: 'colloquial' }),
      v('bacati pijesak u oči', 'phrase', 'to throw dust in someone’s eyes // Sand in die Augen streuen // göz boyamak'),
    ],
    s: [
      s('Kad sam ga pitala za dug, pravio se Englez.', 'When I asked him about the debt, he played dumb. // Als ich nach den Schulden fragte, stellte er sich dumm. // Ona borcu sorduğumda anlamamazlıktan geldi.', 'pravio se Englez'),
      s('Nova kampanja je samo bacanje pijeska u oči.', 'The new campaign is just throwing dust in people’s eyes. // Die Kampagne ist nur Sand in die Augen. // Yeni kampanya sadece göz boyama.', 'bacanje pijeska u oči'),
    ],
    g: gn('bs-g-idioms', 'Using idioms at C1: (1) know the register – many idioms are colloquial (praviti se Englez, prodavati maglu) and do not fit formal reports; (2) adapt grammar inside the idiom: tense, person and nominalisation (baca pijesak u oči → bacanje pijeska u oči); (3) do not change fixed lexical parts (not *prodavati dim); (4) idioms often carry evaluation – prodavati maglu implies dishonesty; (5) in irony and satire idioms can be taken literally for comic effect (… i zaista je prodavao maglu – u bocama). // Redewendungen: Register beachten; Grammatik anpassen (bacanje pijeska u oči), feste Teile nicht ändern; Wertung beachten; in der Satire wörtlich nehmen. // Deyimler: üsluba dikkat; dilbilgisini uyarlayın (bacanje pijeska u oči), sabit kısımları değiştirmeyin; değerlendirme içerir; hicivde gerçek anlamda kullanılabilir.',
      [['Političar je godinama prodavao maglu, a birači su je kupovali.', 'For years the politician sold hot air, and the voters bought it. // Jahrelang leere Versprechen … // Politikacı yıllarca palavra sattı, seçmenler de aldı.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['praviti se Englez', 'pretvarati se da ne razumiješ'], ['prodavati maglu', 'davati prazna obećanja'], ['bacati pijesak u oči', 'zavaravati'], ['ni luk jeo ni luk mirisao', 'praviti se nevin']], { i: I3.idiom }),
      I('sentence_transformation', 'Nominalise the idiom: “Vlada baca pijesak u oči građanima.” → “To je ___.” // Nominalisieren. // İsimleştirin.', 'To je bacanje pijeska u oči građanima.|To je bacanje pijeska u oči.'),
      C('correct_sentence_selection', 'Which sentence uses an idiom appropriately for a formal report? // Was passt in einen formellen Bericht? // Resmî rapora hangisi uyar?', ['Mjere su ocijenjene kao nedovoljne i djelimično simbolične.', 'Mjere su čisto prodavanje magle, ono.', 'Vlada se pravi Englez, bre.'], 0),
      C('vocabulary_in_context', 'Obećao je metro u gradu od deset hiljada stanovnika – čisto ___.', ['prodavanje magle', 'pravljenje Engleza', 'presjecanje vrpce'], 0),
    ],
  },
  6: {
    i: 'Reading between the lines: a conversation full of implicit meaning (invented). // Zwischen den Zeilen lesen. // Satır aralarını okumak.',
    r: 'citati-izmedju-redova',
    v: [
      v('hvala na pitanju', 'phrase', 'thanks for asking (often ironic) // danke der Nachfrage // sorduğun için sağ ol'),
    ],
    d: dl('Kako je bilo? // Wie war es? // Nasıl geçti?', 'Two friends after a family lunch; names invented. // Zwei Freundinnen nach dem Familienessen. // Aile yemeğinden sonra iki arkadaş.', [
      ['Amra', 'Pa, kako je bilo kod svekrve?', 'So, how was it at your mother-in-law’s? // Und, wie war’s bei der Schwiegermutter? // Eee, kaynanandakiler nasıldı?'],
      ['Ivana', 'Hvala na pitanju. Ručak je bio divan, kao i uvijek. Rekla mi je da sam baš dobro izgledala – prije dvije godine.', 'Thanks for asking. Lunch was lovely, as always. She told me I looked really good – two years ago. // Sie sagte, ich sah gut aus – vor zwei Jahren. // Sorduğun için sağ ol. Yemek her zamanki gibi harikaydı. Bana çok iyi göründüğümü söyledi – iki yıl önce.'],
      ['Amra', 'Ma nemoj. A pita?', 'You don’t say. And the pie? // Ach was. Und die Pita? // Yok canım. Ya börek?'],
      ['Ivana', 'Pita je bila savršena. Toliko savršena da me pitala jesam li ikad pokušala napraviti „pravu“.', 'The pie was perfect. So perfect that she asked whether I had ever tried to make a “real” one. // So perfekt, dass sie fragte, ob ich je eine „richtige“ versucht habe. // Börek mükemmeldi. O kadar mükemmeldi ki bana hiç “gerçeğini” yapmayı denedin mi diye sordu.'],
      ['Amra', 'Znači, sve po starom.', 'So, the same as ever. // Also alles beim Alten. // Yani her şey eskisi gibi.'],
      ['Ivana', 'Sve po starom. Ali sljedeći put nosim kupovnu baklavu – da vidim šta će reći.', 'The same as ever. But next time I’m taking shop-bought baklava – let’s see what she says. // Nächstes Mal bringe ich gekaufte Baklava. // Her şey eskisi gibi. Ama bir dahaki sefere hazır baklava götürüyorum – bakalım ne diyecek.'],
    ]),
    x: [
      C('dialogue_comprehension', 'How did Ivana really experience the lunch? // Wie erlebte Ivana das Essen wirklich? // Ivana yemeği aslında nasıl yaşadı?', ['as unpleasant because of veiled criticism // unangenehm wegen versteckter Kritik // örtülü eleştiri yüzünden tatsız', 'as perfect // perfekt // mükemmel', 'she didn’t go // nicht hingegangen // gitmedi'], 0),
      C('mc_comprehension', 'Ivana: “… da sam baš dobro izgledala – prije dvije godine.” – What is the implied criticism? // Implizite Kritik? // Örtülü eleştiri ne?', ['that she looks worse now // dass sie jetzt schlechter aussieht // şimdi daha kötü göründüğü', 'that she is too young // zu jung // çok genç olduğu', 'that she should travel // reisen // seyahat etmesi gerektiği'], 0, { i: I3.imp }),
      C('dialogue_completion', 'Amra: “Znači, sve po starom.” – Which reply keeps the ironic tone? // Welche Antwort bleibt ironisch? // Hangi cevap ironik tonu sürdürür?', ['Naravno, tradicija se mora poštovati.', 'Ne, sve je bilo potpuno drugačije i iskreno.', 'Ne razumijem pitanje.'], 0),
    ],
  },
  7: {
    i: 'Culture: Zabranjeno pušenje and Top lista nadrealista. // Kultur: Zabranjeno pušenje und Top lista nadrealista. // Kültür: Zabranjeno pušenje ve Top lista nadrealista.',
    r: 'apsurd',
    v: [
      n('nadrealisti', 'm', null, 'the Surrealists (Top lista nadrealista, pl.) // die Surrealisten // gerçeküstücüler', { n: 'Plural; colloquial name of the comedy group. // Plural. // Çoğul; grubun halk dilindeki adı.' }),
    ],
    c: 'Zabranjeno pušenje (“No Smoking”) is a rock band formed in Sarajevo around 1980, and Top lista nadrealista (“The Surrealists’ Top List”) was a comedy group that began on Radio Sarajevo in the early 1980s and later had a television series on TV Sarajevo. Both were associated with the New Primitivism movement and shared members. Their humour played with Sarajevo slang, everyday absurdities of late Yugoslav society and self-irony. Some of the TV sketches from the late 1980s and early 1990s are often cited today because they ironically imagined the country falling apart, which audiences later reread in the light of the war. During the 1990s the band and the group split into separate lines in different cities. (Facts listed for review; no sketches or lyrics are quoted.) // Zabranjeno pušenje ist eine um 1980 in Sarajevo gegründete Rockband; Top lista nadrealista war eine Comedygruppe, die Anfang der 1980er im Radio Sarajevo begann und später eine Fernsehserie bei TV Sarajevo hatte. Beide gehörten zum Neuen Primitivismus und teilten Mitglieder. Ihr Humor spielte mit Sarajevoer Slang, Alltagsabsurditäten der späten jugoslawischen Gesellschaft und Selbstironie. Einige Sketche der späten 1980er/frühen 1990er werden heute oft zitiert, weil sie den Zerfall des Landes ironisch vorwegnahmen. In den 1990ern spalteten sich Band und Gruppe in getrennte Linien in verschiedenen Städten. (Zur Prüfung; keine Zitate.) // Zabranjeno pušenje 1980 civarında Saraybosna’da kurulan bir rock grubudur; Top lista nadrealista ise 1980’lerin başında Radyo Saraybosna’da başlayıp sonra TV Saraybosna’da televizyon dizisi olan bir komedi grubuydu. İkisi de Yeni İlkellik akımıyla ilişkiliydi ve ortak üyeleri vardı. Mizahları Saraybosna argosu, geç Yugoslav toplumunun gündelik saçmalıkları ve öz-ironiyle oynardı. 1980’lerin sonu ve 1990’ların başındaki bazı skeçler, ülkenin dağılmasını ironik biçimde hayal ettikleri için bugün sıkça anılır. 1990’larda grup ve topluluk farklı şehirlerde ayrı kollara bölündü. (Kontrol için; alıntı yok.)',
    s: [
      s('Njihov humor bio je apsurdan, ali je često pogađao u srž stvarnosti.', 'Their humour was absurd, but it often hit the core of reality. // Absurd, aber oft auf den Punkt. // Mizahları absürttü ama çoğu zaman gerçeğin özüne dokunurdu.', 'pogađao u srž'),
    ],
    xa: 't0 r0',
    x: [
      C('main_idea', 'What connects the band and the comedy group? // Was verbindet sie? // Grubu ve topluluğu ne birleştiriyor?', ['the New Primitivism movement, shared members and absurd humour // Neuer Primitivismus, gemeinsame Mitglieder, absurder Humor // Yeni İlkellik akımı, ortak üyeler ve absürt mizah', 'classical music // klassische Musik // klasik müzik', 'a political party // eine Partei // bir siyasi parti'], 0),
      C('specific_information', 'Why are some sketches often cited today? // Warum werden Sketche zitiert? // Bazı skeçler neden bugün anılıyor?', ['they ironically imagined the country falling apart // sie nahmen den Zerfall ironisch vorweg // ülkenin dağılmasını ironik biçimde hayal ettiler', 'they won Olympic medals // Olympiamedaillen // olimpiyat madalyası kazandılar', 'they were banned abroad // im Ausland verboten // yurt dışında yasaklandılar'], 0),
      W('open_question', 'Why can absurd humour sometimes describe reality better than serious analysis? (80–110 words) // Warum beschreibt absurder Humor die Realität manchmal besser? // Absürt mizah neden bazen gerçeği daha iyi anlatır?', 80, 110, 'Apsurdni humor pretjeruje, ali upravo tim pretjerivanjem pokazuje ono što u stvarnosti već postoji, samo što smo se na to navikli. Kad skeč prikaže birokratu koji traži potvrdu da ste živi, smijemo se – a onda se sjetimo da smo nešto slično zaista doživjeli. Ozbiljna analiza mora biti oprezna i dokazivati svaku tvrdnju, dok humor može jednom slikom pogoditi suštinu. Ipak, humor ne nudi rješenja; on samo otvara oči. Možda je zato najbolje kad se oboje dopunjuje.', ck3('nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a short satirical piece (220–270 words). // Schreib einen satirischen Text. // Kısa bir hiciv yazısı yazın.',
    v: [
      v('ismijati', 'verb', 'to ridicule|mock // verspotten // alaya almak'),
      v('s punim pravom', 'phrase', 'rightly|with every right // mit vollem Recht // haklı olarak'),
    ],
    s: [
      s('Satira smije ismijati moćne, ali ne i one koji su ionako nemoćni.', 'Satire may ridicule the powerful, but not those who are powerless anyway. // Satire darf die Mächtigen verspotten … // Hiciv güçlüleri alaya alabilir, ama zaten güçsüz olanları değil.', 'ismijati moćne'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a satirical news piece (220–270 words) about an invented everyday absurdity (e.g. a queue, a form, a public project). Use at least three irony markers (exaggerated officialese, tobože, quotation marks, understatement) and one idiom. Target institutions or habits, not vulnerable groups. Mark the text as invented. // Satirische Nachricht (220–270 Wörter). // Hiciv haberi (220–270 kelime).', 220, 270,
        'Uveden obrazac za podnošenje obrasca\n(Ovo je izmišljen satirični tekst.)\n\nU okviru ambicioznog programa „Manje papira, više reda“, nadležna služba izmišljenog grada Vrela od ponedjeljka uvodi novi obrazac kojim građani mogu zatražiti obrazac za podnošenje zahtjeva.\n\n„Do sada su građani morali lično dolaziti po obrazac, što je stvaralo gužve“, pojasnila je glasnogovornica službe. „Od sada će lično dolaziti po obrazac za obrazac, čime se gužve, tobože, dijele na dva dana.“\n\nNovi obrazac ima samo jedanaest strana, što je, kako je naglašeno, „značajno smanjenje u odnosu na prijedlog od dvadeset dvije“. Uz njega je potrebno priložiti kopiju lične karte, ovjerenu kopiju kopije i potvrdu da građanin nije već podnio isti zahtjev. Potvrda se, logično, izdaje na posebnom obrascu.\n\nKritičari, koji, kako kažu u službi, „ništa ne razumiju“, tvrde da je riječ o čistom prodavanju magle. Služba odgovara da je cijeli postupak „u potpunosti digitalizovan“: obrazac se, naime, može preuzeti s interneta, odštampati, popuniti rukom i lično donijeti.\n\nGrađani su reformu dočekali s razumijevanjem. „Lijepo je kad se neko brine o nama“, izjavila je jedna penzionerka u redu ispred šaltera. „Samo bih voljela doživjeti i obrazac za žalbu.“',
        ck3('fic', 'bal', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Explain a joke culturally to someone from another culture. // Einen Witz kulturell erklären. // Bir fıkrayı kültürel olarak açıklayın.',
    v: [
      v('da bi se shvatilo', 'phrase', 'in order to understand // um zu verstehen // anlamak için'),
      v('fora je u tome što', 'phrase', 'the point is that (colloquial) // der Witz ist, dass // işin esprisi şu ki', { reg: 'colloquial' }),
    ],
    s: [
      s('Fora je u tome što Mujo doslovno shvati ono što je Haso rekao u prenesenom značenju.', 'The point is that Mujo takes literally what Haso said figuratively. // Der Witz ist, dass Mujo wörtlich nimmt … // İşin esprisi Mujo’nun Haso’nun mecazi söylediğini harfiyen anlaması.', 'Fora je u tome što'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Explain an (invented or well-known, non-offensive) joke to a foreign colleague in 1–2 minutes: tell the joke, explain the cultural background, the wordplay or irony, and why it might not work in translation. // Erkläre einen Witz (1–2 Minuten). // Bir fıkrayı açıklayın (1–2 dakika).', m: 'Ispričat ću vam jedan izmišljeni vic. Mujo dođe kod doktora i kaže: „Doktore, svi me ignorišu.“ Doktor kaže: „Sljedeći!“ Da bi se shvatilo, treba znati da su Mujo i Haso likovi iz bosanskih viceva – nisu stvarne osobe, nego tipovi. Fora je u tome što doktor potvrđuje Mujin problem upravo time što ga ignoriše. Ovaj vic se lako prevodi, ali mnogi Mujo-Haso vicevi zasnivaju se na igri riječi ili dijalektu, i tada u prijevodu izgube poantu.' }, { rubric: ['task', 'structure', 'vocabulary', 'clarity'] }),
      C('appropriate_response', 'Colleague: “Ne razumijem – zašto je to smiješno?” Best start of an explanation: // Bester Anfang? // En iyi başlangıç?', ['Fora je u tome što riječ ima dva značenja, a lik izabere pogrešno.', 'Nije ni važno, pusti.', 'Ti nemaš smisla za humor.'], 0),
    ],
  },
  10: {
    i: 'Review: irony, wordplay, idioms. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Tobože je sve riješeno, a red ispred šaltera i dalje je dug.', 'Supposedly everything is solved, but the queue at the counter is still long. // Angeblich ist alles gelöst … // Güya her şey çözüldü ama gişe önündeki kuyruk hâlâ uzun.', 'Tobože'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Iznenađujući završetak koji vic čini smiješnim zove se ___.', ['poanta', 'aluzija', 'karikatura'], 0),
      C('mc_comprehension', '„Baš lijepo“, rekao je kad je vidio da mu je auto odšlepan. – Meaning? // Bedeutung? // Anlamı?', ['he is annoyed – irony // verärgert – Ironie // sinirli – ironi', 'he is delighted // erfreut // çok sevinmiş', 'he likes the tow truck // mag den Abschleppwagen // çekiciyi sevmiş'], 0, { i: I3.imp }),
      M('word_matching', [['prodavati maglu', 'davati prazna obećanja'], ['praviti se Englez', 'praviti se da ne razumiješ'], ['bacati pijesak u oči', 'zavaravati'], ['čitati između redova', 'razumjeti neizrečeno']], { i: I3.idiom }),
      Z('fill_blank', '„Ma ___, opet kasniš?“ rekla je ironično.', ['nemoj :: nemoj,hajde,daj'], '“You don’t say, you’re late again?” she said ironically. // „Ach was, schon wieder zu spät?“ // “Yok canım, yine mi geç kaldın?”'),
      C('reverse_translation', '“to read between the lines”', ['čitati između redova', 'prodavati maglu', 'presjeći vrpcu'], 0),
    ],
  },
};
