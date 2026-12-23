// C1 c08 Lingvistika – Linguistics: accents, word formation, history and scripts (balanced on language naming)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Linguistic terms: accent, morpheme, phoneme, syntax, dialect features. // Linguistische Begriffe. // Dilbilim terimleri.',
    r: 'naglasak narjecje dijalekt prefiks sufiks korijen',
    v: [
      n('akcenat', 'm', 'akcenti', 'accent (pitch accent, stress) // der Akzent // vurgu (ton vurgusu)', { n: 'Also akcent. // Auch akcent. // akcent da denir.' }),
      n('morfem', 'm', 'morfemi', 'morpheme // das Morphem // biçimbirim'),
      n('fonem', 'm', 'fonemi', 'phoneme // das Phonem // sesbirim'),
      n('sintaksa', 'f', null, 'syntax // die Syntax // sözdizimi'),
      n('morfologija', 'f', null, 'morphology // die Morphologie // biçimbilim'),
      n('osnova', 'f', 'osnove', 'stem (of a word) // der Stamm // gövde', { id: 'osnova-ling' }),
      n('složenica', 'f', 'složenice', 'compound (word) // das Kompositum // birleşik sözcük'),
      n('izvedenica', 'f', 'izvedenice', 'derivative (word) // die Ableitung // türemiş sözcük'),
      v('ijekavski', 'adjective', 'ijekavian (with ije/je from old jat) // ijekavisch // ijekavca', { f: { f: 'ijekavska', n: 'ijekavsko' }, n: 'mlijeko, rijeka, djevojka (ijekavski) – mleko, reka (ekavski) – mliko, rika (ikavski) // ijekavisch – ekavisch – ikavisch // ijekavca – ekavca – ikavca' }),
      n('štokavština', 'f', null, 'Štokavian (dialect group using što/šta) // das Štokavische // Ştokav lehçe grubu'),
    ],
    s: [
      s('Riječ „nepravedan“ ima tri morfema: prefiks ne-, osnovu pravad- i sufiks -an.', 'The word “nepravedan” has three morphemes: the prefix ne-, the stem pravad- and the suffix -an. // Das Wort hat drei Morpheme: Präfix ne-, Stamm pravad-, Suffix -an. // “Nepravedan” sözcüğünün üç biçimbirimi var: ne- öneki, pravad- gövdesi ve -an soneki.', 'morfema', { no: true }),
      s('Standardni bosanski jezik zasniva se na ijekavskoj štokavštini.', 'Standard Bosnian is based on ijekavian Štokavian. // Das Standardbosnische beruht auf dem ijekavischen Štokavischen. // Standart Boşnakça ijekavca Ştokav lehçesine dayanır.', 'ijekavskoj štokavštini'),
    ],
    xa: 'o1 t1 d1',
    x: [
      M('definition_matching', [['fonem', 'najmanja glasovna jedinica koja razlikuje značenje'], ['morfem', 'najmanja jedinica s vlastitim značenjem'], ['složenica', 'riječ nastala od dvije osnove'], ['izvedenica', 'riječ nastala dodavanjem prefiksa ili sufiksa']], { i: I3.def }),
      K('word_categorization', [['složenice // Komposita // birleşik', ['zemljopis', 'vodovod', 'brodogradnja']], ['izvedenice // Ableitungen // türemiş', ['učiteljica', 'nesretan', 'pjevač']]]),
      C('vocabulary_in_context', 'Oblici „rijeka“ i „mlijeko“ su ___, a „reka“ i „mleko“ ekavski.', ['ijekavski', 'ikavski', 'kajkavski'], 0),
      M('word_matching', [['sintaksa', 'syntax // Syntax // sözdizimi'], ['morfologija', 'morphology // Morphologie // biçimbilim'], ['akcenat', 'accent // Akzent // vurgu'], ['osnova', 'stem // Stamm // gövde']]),
    ],
  },
  2: {
    i: 'Read a short, balanced overview of the history of the Bosnian language. // Lies einen ausgewogenen Überblick über die Geschichte des Bosnischen. // Boşnakçanın tarihine dengeli bir bakış okuyun.',
    r: 'standardizacija pravopis cirilica latinica povelja jezicka-norma medjusobno-razumljiv',
    v: [
    ],
    rd: rd2('Kratka historija jednog jezika', 'academic',
      'Na prostoru današnje Bosne i Hercegovine stoljećima se govore štokavski govori, uglavnom ijekavski, a u nekim krajevima i ikavski. Jedan od najstarijih sačuvanih pisanih spomenika s tog područja je Povelja Kulina bana iz 1189. godine, trgovački ugovor s Dubrovnikom, napisan bosančicom, posebnim oblikom ćirilice.\n\nPismenost je u Bosni bila višestruka. Pored bosančice, koristila se latinica, a u osmanskom periodu i arebica, pismo zasnovano na arapskom, kojim su se pisali tekstovi na bosanskom jeziku. Franjevci su pisali i štampali knjige na narodnom jeziku, a u gradovima su nastajali rukopisi na arapskom, turskom i perzijskom.\n\nU 19. stoljeću, u vrijeme stvaranja modernih nacionalnih standarda u regiji, postavljeni su temelji zajedničkog štokavskog standarda za više naroda. Tokom 20. stoljeća taj standard je u Jugoslaviji imao različite nazive i varijante. Nakon raspada Jugoslavije, u Bosni i Hercegovini u upotrebi su tri standardna jezika – bosanski, hrvatski i srpski – koji su međusobno razumljivi, ali imaju vlastite norme, pravopise i rječnike.\n\nZa standardni bosanski jezik važni su pravopisni priručnici objavljeni od devedesetih godina, među kojima se često navodi „Pravopis bosanskoga jezika“ Senahida Halilovića iz 1996. godine. O nazivu i statusu jezika i danas se vode javne i stručne rasprave. Za lingvistiku je bitno razlikovati dva pitanja: koliko su sistemi slični i kako ih govornici nazivaju i doživljavaju.',
      [['spomenik', 'monument; here: written record // Denkmal; hier: Schriftdenkmal // anıt; burada: yazılı belge'], ['višestruk', 'multiple|manifold // vielfältig // çok yönlü'], ['temelj', 'foundation // das Fundament // temel'], ['raspad', 'break-up|dissolution // der Zerfall // dağılma'], ['priručnik', 'handbook|manual // das Handbuch // el kitabı']],
      [
        qi('Šta je glavni cilj teksta?', ['dati kratak i neutralan pregled razvoja jezika i pisama', 'dokazati da postoji samo jedan jezik', 'opisati gramatiku turskog'], 0),
        qs('Kojim je pismom napisana Povelja Kulina bana?', ['bosančicom', 'arebicom', 'glagoljicom'], 0),
        qm('Šta tekst kaže o tri standardna jezika u BiH?', ['međusobno su razumljivi, ali imaju vlastite norme', 'potpuno su različiti', 'imaju isti pravopis'], 0),
        qt('Prema tekstu, arebicom su se pisali samo tekstovi na arapskom jeziku.', 1),
        qv('„Jezička norma“ je …', ['skup pravila standardnog jezika', 'narodna pjesma', 'vrsta pisma'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Put the periods in chronological order. // Ordne die Epochen. // Dönemleri kronolojik sıraya koyun.', 'Povelja Kulina bana || arebica u osmanskom periodu || zajednički standard u 19. stoljeću || tri standardna jezika nakon raspada Jugoslavije'),
      C('main_idea', 'Which two questions does the last paragraph separate? // Welche zwei Fragen trennt der letzte Absatz? // Son paragraf hangi iki soruyu ayırıyor?', ['how similar the systems are vs. how speakers name them // Ähnlichkeit der Systeme vs. Benennung durch Sprecher // sistemlerin benzerliği – konuşanların adlandırması', 'grammar vs. spelling // Grammatik vs. Rechtschreibung // dilbilgisi – yazım', 'past vs. future // Vergangenheit vs. Zukunft // geçmiş – gelecek'], 0),
      C('contextual_vocabulary', '„Pismenost je bila višestruka“ znači da …', ['se pisalo s više pisama i na više jezika', 'su svi bili nepismeni', 'se pisalo samo jednom'], 0),
    ],
  },
  3: {
    i: 'The four accents of Bosnian: short/long, falling/rising, and post-accent length. // Die vier Akzente: kurz/lang, fallend/steigend. // Dört vurgu: kısa/uzun, düşen/yükselen.',
    v: [
      v('silazni', 'adjective', 'falling (accent) // fallend // düşen', { f: { f: 'silazna', n: 'silazno' } }),
      v('uzlazni', 'adjective', 'rising (accent) // steigend // yükselen', { f: { f: 'uzlazna', n: 'uzlazno' } }),
      n('postakcenatska dužina', 'f', null, 'post-accent length // die Nachakzentlänge // vurgu sonrası uzunluk'),
    ],
    s: [
      s('Silazni akcenti u standardnom jeziku stoje samo na prvom slogu.', 'In the standard language the falling accents occur only on the first syllable. // Im Standard stehen fallende Akzente nur auf der ersten Silbe. // Standart dilde düşen vurgular yalnızca ilk hecede bulunur.', 'Silazni akcenti'),
      s('Jednosložne riječi mogu imati samo silazni akcenat.', 'Monosyllabic words can only have a falling accent. // Einsilbige Wörter können nur fallenden Akzent haben. // Tek heceli sözcükler yalnızca düşen vurgu alabilir.', 'Jednosložne'),
    ],
    g: gn('bs-g-accent-system', 'Standard Bosnian has four accents (pitch + length): kratkosilazni ȁ (kȕća), dugosilazni ȃ (grȃd), kratkouzlazni à (vòda), dugouzlazni á (rúka). Unstressed vowels may be long: post-accent length (ā), e.g. jùnāk. Rules of the standard: falling accents only on the first syllable; rising accents on any syllable except the last; monosyllables only falling. Minimal pairs: grȃd (city) – grȁd (hail), lȗk (arch) – lȕk (onion). Many speakers in Sarajevo and elsewhere have simplified systems; dictionaries mark accents, ordinary texts do not. // Vier Akzente (Ton + Länge): kurz fallend (kȕća), lang fallend (grȃd), kurz steigend (vòda), lang steigend (rúka); Nachakzentlänge (jùnāk). Regeln: fallend nur auf der 1. Silbe, steigend nie auf der letzten, Einsilber nur fallend. Minimalpaare: grȃd – grȁd, lȗk – lȕk. Viele Sprecher haben vereinfachte Systeme. // Dört vurgu (ton + uzunluk): kısa düşen (kȕća), uzun düşen (grȃd), kısa yükselen (vòda), uzun yükselen (rúka); vurgu sonrası uzunluk (jùnāk). Kurallar: düşen yalnızca ilk hecede, yükselen son hecede asla, tek heceliler yalnızca düşen. Asgari çiftler: grȃd – grȁd, lȗk – lȕk. Birçok konuşur sadeleşmiş sistem kullanır.',
      [['Pao je grȁd, ali grȃd je ostao miran.', 'Hail fell, but the city remained calm. // Es hagelte, aber die Stadt blieb ruhig. // Dolu yağdı ama şehir sakin kaldı.']]),
    xa: 'r0 r1',
    x: [
      C('correct_sentence_selection', 'Which statement follows the standard accent rules? // Welche Aussage entspricht den Regeln? // Hangi ifade kurallara uygun?', ['A falling accent can be on the first syllable only. // Fallend nur auf der ersten Silbe. // Düşen vurgu yalnızca ilk hecede olabilir.', 'A rising accent can be on the last syllable. // Steigend auf der letzten Silbe. // Yükselen vurgu son hecede olabilir.', 'Monosyllables have rising accents. // Einsilber steigend. // Tek heceliler yükselen vurgu alır.'], 0),
      M('word_matching', [['kȕća', 'kratkosilazni'], ['grȃd', 'dugosilazni'], ['vòda', 'kratkouzlazni'], ['rúka', 'dugouzlazni']], { i: 'Match the word with its accent. // Ordne Wort und Akzent zu. // Sözcüğü vurgusuyla eşleştirin.' }),
      P('pronunciation', { t: 'grȃd – grȁd; lȗk – lȕk', e: ['grad', 'grad', 'luk', 'luk'] }, { i: 'Listen and repeat the minimal pairs; pay attention to length and pitch. // Wiederhole die Minimalpaare. // Asgari çiftleri tekrarlayın.' }),
      C('identify_spoken_word', 'Which meaning do you hear (long falling)? // Welche Bedeutung hörst du? // Hangi anlamı duyuyorsunuz?', ['city // Stadt // şehir', 'hail // Hagel // dolu'], 0, { a: 'grȃd', i: I3.spot }),
    ],
  },
  4: {
    i: 'Listen to an invented lecture on dialects in Bosnia and Herzegovina. // Hör eine erfundene Vorlesung über Dialekte in BiH. // Bosna-Hersek’teki ağızlar üzerine uydurma bir ders dinleyin.',
    v: [
      n('dijalektologija', 'f', null, 'dialectology // die Dialektologie // diyalektoloji|ağız bilimi'),
      n('izoglosa', 'f', 'izoglose', 'isogloss (boundary line of a dialect feature) // die Isoglosse // eşdil çizgisi'),
      v('ikavski', 'adjective', 'ikavian (with i from old jat) // ikavisch // ikavca', { f: { f: 'ikavska', n: 'ikavsko' } }),
    ],
    s: [
      s('Izoglose rijetko prate državne ili entitetske granice.', 'Isoglosses rarely follow state or entity borders. // Isoglossen folgen selten Staats- oder Entitätsgrenzen. // Eşdil çizgileri nadiren devlet ya da entite sınırlarını izler.', 'Izoglose'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the lecturer’s main point? // Was ist die Hauptaussage? // Öğretim üyesinin ana fikri ne?', ['dialect features do not follow ethnic or political borders // Dialektmerkmale folgen keinen ethnischen oder politischen Grenzen // ağız özellikleri etnik ya da siyasi sınırları izlemez', 'dialects are disappearing everywhere // Dialekte verschwinden überall // ağızlar her yerde yok oluyor', 'only one dialect is correct // nur ein Dialekt ist richtig // yalnızca bir ağız doğrudur'], 0, { i: I3.lect, a: 'Ovo je izmišljeno predavanje. Profesor: Danas govorimo o dijalektologiji. Ako na kartu Bosne i Hercegovine ucrtamo izoglose, recimo granicu između ijekavskih i ikavskih oblika, vidjet ćemo nešto zanimljivo: te linije ne prate ni etničke ni političke granice. Ikavske oblike poput „mliko“ ili „lipo“ čut ćete u dijelovima zapadne Bosne i Hercegovine, i to kod govornika različitih nacionalnosti. Govor je stariji od današnjih granica. Zato je dijalektologija dobar lijek protiv jednostavnih priča o jeziku.' }),
      C('speaker_intention', 'Why does the professor call dialectology “a good remedy”? // Warum „ein gutes Heilmittel“? // Neden “iyi bir ilaç” diyor?', ['it shows that language is more complex than simple stories // sie zeigt, dass Sprache komplexer ist // dilin basit hikâyelerden karmaşık olduğunu gösterdiği için', 'it is part of medicine // sie gehört zur Medizin // tıbbın parçası olduğu için', 'it is easy // sie ist einfach // kolay olduğu için'], 0, { a: 'Zato je dijalektologija dobar lijek protiv jednostavnih priča o jeziku.', i: I3.tone }),
      M('listen_match', [['mlijeko', 'ijekavski'], ['mleko', 'ekavski'], ['mliko', 'ikavski']], { i: LISTEN, a: 'mlijeko, mleko, mliko' }),
      I('listen_type', I3.listen, 'Govor je stariji od današnjih granica.', { a: 'Govor je stariji od današnjih granica.' }),
    ],
  },
  5: {
    i: 'Advanced word formation: prefixes, suffixes, compounds and productive patterns. // Wortbildung für Fortgeschrittene. // İleri düzey sözcük türetme.',
    v: [
      n('tvorba riječi', 'f', null, 'word formation // die Wortbildung // sözcük türetme'),
      v('produktivan', 'adjective', 'productive (pattern) // produktiv // üretken', { f: { f: 'produktivna', n: 'produktivno' } }),
    ],
    s: [
      s('Sufiks -ost je vrlo produktivan: od pridjeva pravi apstraktne imenice.', 'The suffix -ost is very productive: it makes abstract nouns from adjectives. // Das Suffix -ost ist sehr produktiv. // -ost soneki çok üretkendir: sıfatlardan soyut isimler yapar.', 'produktivan'),
      s('Riječ „nepovjerenje“ nastala je tvorbom od riječi „povjerenje“.', 'The word “nepovjerenje” (distrust) was formed from “povjerenje” (trust). // „Nepovjerenje“ ist aus „povjerenje“ gebildet. // “Nepovjerenje” sözcüğü “povjerenje”den türetilmiştir.', 'tvorbom', { no: true }),
    ],
    g: gn('bs-g-word-formation-advanced', 'Productive patterns at C1: abstract nouns -ost/-nost (odgovornost, prolaznost), -stvo (prijateljstvo, čovječanstvo), -izam (sekularizam); agent nouns -lac/-telj/-ač (posmatrač, istraživač, podnosilac), feminine -ica/-ka (istraživačica, novinarka); adjectives -ski/-čki/-ački (jezički, naučni), -iv/-ljiv (razumljiv, prihvatljiv), negation ne- (neprihvatljiv), prefixes pre-/nad-/pod-/pro-/raz- (preispitati, nadmašiti, podcijeniti, raspraviti); compounds with linking -o-/-e- (jezikoslovlje, zemljotres, brodogradnja). Knowing the pattern lets you guess new words: neprihvatljivost = ne + prihvat + ljiv + ost. // Produktive Muster: -ost, -stvo, -izam; -lac/-telj/-ač; -ica/-ka; -ski/-čki, -iv/-ljiv; ne-; Präfixe pre-/nad-/pod-/raz-; Komposita mit -o-/-e-. So lassen sich neue Wörter erschließen. // Üretken kalıplar: -ost, -stvo, -izam; -lac/-telj/-ač; -ica/-ka; -ski/-čki, -iv/-ljiv; ne-; pre-/nad-/pod-/raz- önekleri; -o-/-e- ile birleşikler. Kalıbı bilmek yeni sözcükleri tahmin ettirir.',
      [['Neprihvatljivost takvog prijedloga bila je očigledna.', 'The unacceptability of such a proposal was obvious. // Die Unannehmbarkeit eines solchen Vorschlags war offensichtlich. // Böyle bir önerinin kabul edilemezliği açıktı.']]),
    xa: 'o0 t1',
    x: [
      Z('affix_exercise', 'prihvatiti → prihvat___ (adjective) → ne-prihvat___ (abstract noun)', ['ljiv :: ljiv,nost,ač', 'ljivost :: ljivost,ljiv,anje'], 'acceptable → unacceptability // annehmbar → Unannehmbarkeit // kabul edilebilir → kabul edilemezlik', { i: I3.aff }),
      Z('affix_exercise', 'istražiti → istraživ___ (person, m.) → istraživač___ (f.)', ['ač :: ač,ost,stvo', 'ica :: ica,ka,ski'], 'researcher (m./f.) // Forscher/Forscherin // araştırmacı (e./k.)', { i: I3.aff }),
      K('word_categorization', [['abstract nouns // Abstrakta // soyut isimler', ['odgovornost', 'prijateljstvo', 'sekularizam']], ['agent nouns // Täterbezeichnungen // yapan adları', ['posmatrač', 'podnosilac', 'istraživačica']], ['adjectives // Adjektive // sıfatlar', ['razumljiv', 'jezički', 'neprihvatljiv']]]),
      C('vocabulary_in_context', 'Šta znači „podcijeniti“?', ['procijeniti nešto kao manje vrijedno nego što jeste', 'precijeniti', 'cijeniti iznad svega'], 0),
    ],
  },
  6: {
    i: 'Read about the scripts used in Bosnia over the centuries. // Lies über die Schriften, die in Bosnien verwendet wurden. // Bosna’da yüzyıllar boyunca kullanılan yazılar hakkında okuyun.',
    r: 'cirilica latinica natpis',
    v: [
      n('bosančica', 'f', null, 'Bosnian Cyrillic (bosančica) // die Bosančica (bosnische Kyrilliza) // Bosna Kiril yazısı', { n: 'Also called bosanska ćirilica. // Auch bosanska ćirilica. // bosanska ćirilica da denir.' }),
      n('arebica', 'f', null, 'arebica (Arabic-based script for Bosnian) // die Arebica // arebica (Boşnakça için Arap temelli yazı)'),
    ],
    rd: rd2('Jedan jezik, mnogo pisama', 'culture',
      'Malo je jezika koji su kroz historiju pisani s toliko različitih pisama kao jezik na prostoru Bosne i Hercegovine.\n\nU srednjem vijeku najvažnije je bilo pismo koje danas nazivamo bosančicom. To je regionalni oblik ćirilice, kojim su pisane povelje, pisma vladara i natpisi na nadgrobnim spomenicima – stećcima. Bosančica se u nekim sredinama, posebno među franjevcima, koristila još stoljećima nakon srednjeg vijeka.\n\nOd osmanskog perioda kao pismo se koristi i arebica, prilagođeno arapsko pismo. Njome su ispisivane pjesme, molitve i ljubavna pisma na bosanskom jeziku – takva književnost naziva se alhamijado književnost. Početkom 20. stoljeća arebica je reformisana, a ubrzo zatim izašla je iz šire upotrebe.\n\nLatinica i ćirilica u modernom obliku standardizovane su u 19. stoljeću. Danas se u BiH koriste oba pisma; u institucijama su ravnopravna, a u svakodnevnom životu jedno ili drugo prevladava zavisno od sredine. Ovaj kurs koristi samo latinicu.\n\nZa lingviste je ova raznolikost dragocjena: ona pokazuje da pismo nije isto što i jezik, nego alat koji zajednice biraju i mijenjaju kroz historiju.',
      [['nadgrobni spomenik', 'gravestone // der Grabstein // mezar taşı'], ['stećak', 'medieval tombstone of BiH // mittelalterlicher Grabstein // ortaçağ Bosna mezar taşı'], ['prilagođen', 'adapted // angepasst // uyarlanmış'], ['ravnopravan', 'equal (in rights) // gleichberechtigt // eşit haklı'], ['raznolikost', 'diversity // die Vielfalt // çeşitlilik']],
      [
        qi('Koja je glavna poruka teksta?', ['pismo je alat koji se mijenjao, a nije isto što i jezik', 'bosanski se može pisati samo latinicom', 'arebica je najstarije pismo na svijetu'], 0),
        qs('Šta je alhamijado književnost?', ['tekstovi na bosanskom pisani arebicom', 'latinske hronike', 'natpisi na stećcima'], 0),
        qm('Gdje se, prema tekstu, nalaze natpisi bosančicom?', ['na stećcima', 'na tramvajima', 'samo u Beču'], 0),
        qt('Prema tekstu, u BiH se danas koristi samo jedno pismo.', 1),
        qv('„Ravnopravna pisma“ su pisma koja …', ['imaju isti status', 'se pišu jednako', 'nemaju slova'], 0),
      ]),
    x: [
      M('match_headings', [['2. pasus', 'srednjovjekovna bosančica'], ['3. pasus', 'arebica i alhamijado'], ['4. pasus', 'moderna latinica i ćirilica'], ['5. pasus', 'zaključak: pismo kao alat']], { i: I3.head }),
      C('specific_information', 'When was arebica reformed, according to the text? // Wann wurde die Arebica reformiert? // Arebica ne zaman reforme edildi?', ['at the beginning of the 20th century // Anfang des 20. Jh. // 20. yüzyılın başında', 'in 1189 // 1189 // 1189’da', 'in the 21st century // im 21. Jh. // 21. yüzyılda'], 0),
    ],
  },
  7: {
    i: 'Culture: language and politics – how to talk about language names respectfully. // Kultur: Sprache und Politik – respektvoll über Sprachnamen sprechen. // Kültür: dil ve siyaset – dil adları hakkında saygılı konuşmak.',
    v: [
      n('naziv jezika', 'm', 'nazivi jezika', 'name of a language // der Sprachname // dilin adı'),
      v('osjetljivo pitanje', 'phrase', 'a sensitive issue // eine heikle Frage // hassas bir konu'),
      n('jezička politika', 'f', null, 'language policy // die Sprachpolitik // dil politikası'),
    ],
    c: 'The names and status of the standard languages in Bosnia and Herzegovina are a sensitive topic. In the Federation of BiH, Bosnian, Croatian and Serbian are official, and Latin and Cyrillic scripts are equal; schools often teach in the language of the pupils’ community, which leads to debates about the “two schools under one roof” model and about textbooks. Some people, especially in Republika Srpska, use the term “bošnjački jezik” instead of “bosanski jezik”; Bosniak linguists and institutions generally insist on “bosanski”. Many speakers simply say “naš jezik”. For a learner, a good rule is to use the name your interlocutor uses, to avoid claims about which name is “right”, and to remember that mutual intelligibility and separate standards can exist at the same time. Linguists, too, distinguish between a linguistic system and the identity attached to it. (Facts to be checked by a reviewer.) // Namen und Status der Standardsprachen in BiH sind ein heikles Thema. In der Föderation BiH sind Bosnisch, Kroatisch und Serbisch Amtssprachen, Latein- und Kyrilliza gleichberechtigt; Schulen unterrichten oft in der Sprache der jeweiligen Gemeinschaft, was Debatten über „zwei Schulen unter einem Dach“ und über Schulbücher auslöst. Manche, besonders in der Republika Srpska, sagen „bošnjački jezik“ statt „bosanski jezik“; bosniakische Linguisten bestehen meist auf „bosanski“. Viele sagen einfach „naš jezik“. Für Lernende: den Namen des Gegenübers verwenden, keine Urteile über den „richtigen“ Namen, und bedenken, dass gegenseitige Verständlichkeit und eigene Standards gleichzeitig bestehen können. (Noch zu prüfen.) // Bosna-Hersek’teki standart dillerin adları ve statüsü hassas bir konudur. Bosna-Hersek Federasyonu’nda Boşnakça, Hırvatça ve Sırpça resmîdir; Latin ve Kiril alfabeleri eşittir; okullar çoğu zaman öğrencilerin topluluğunun dilinde eğitim verir ve bu “bir çatı altında iki okul” modeli ile ders kitapları hakkında tartışmalara yol açar. Bazıları, özellikle Sırp Cumhuriyeti’nde, “bosanski jezik” yerine “bošnjački jezik” der; Boşnak dilbilimciler ve kurumlar genellikle “bosanski”de ısrar eder. Pek çok kişi sadece “naš jezik” (dilimiz) der. Öğrenciler için iyi bir kural: muhatabınızın kullandığı adı kullanın, hangi adın “doğru” olduğu konusunda iddiada bulunmayın ve karşılıklı anlaşılabilirlik ile ayrı standartların aynı anda var olabileceğini unutmayın. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Naziv jezika je osjetljivo pitanje, pa je najbolje koristiti naziv koji koristi sagovornik.', 'The name of the language is a sensitive issue, so it is best to use the name your interlocutor uses. // Der Sprachname ist heikel; am besten verwendet man den Namen des Gegenübers. // Dilin adı hassas bir konu; en iyisi muhatabın kullandığı adı kullanmak.', 'osjetljivo pitanje'),
      s('Mnogi govornici jednostavno kažu „naš jezik“.', 'Many speakers simply say “our language”. // Viele Sprecher sagen einfach „unsere Sprache“. // Birçok konuşur sadece “dilimiz” der.', 'naš jezik'),
    ],
    xa: 'r0 t0',
    x: [
      C('scenario_decision', 'A colleague in Banja Luka calls the language “srpski”, you learned “bosanski”. What do you do? // Ein Kollege nennt die Sprache anders. // Bir meslektaşınız dile farklı bir ad veriyor.', ['I continue the conversation without arguing about the name. // Ich spreche weiter, ohne über den Namen zu streiten. // Ad hakkında tartışmadan konuşmaya devam ederim.', 'I correct him firmly. // Ich korrigiere ihn. // Onu düzeltirim.', 'I stop speaking. // Ich höre auf zu sprechen. // Konuşmayı keserim.'], 0),
      C('true_false', 'According to the note, mutual intelligibility and separate standards exclude each other. // Schließen sie einander aus? // Birbirini dışlar mı?', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      W('short_message', 'A German friend asks you: “Ist Bosnisch nicht einfach Serbokroatisch?” Write a balanced answer in Bosnian (50–80 words). // Antworte ausgewogen (50–80 Wörter). // Dengeli bir cevap yazın (50–80 kelime).', 50, 80, 'To pitanje je složenije nego što izgleda. Lingvistički gledano, bosanski, hrvatski i srpski su veoma slični i međusobno razumljivi. Ipak, danas su to tri standarda s vlastitim pravopisima, rječnicima i nazivima, koji su važni za identitet govornika. Zato je najbolje koristiti naziv koji koriste sami govornici, a o sličnosti i razlikama govoriti s poštovanjem.', ck3('bal', 'nuance', 'len'), { rubric: ['task', 'coherence', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a commentary (250–320 words) on a language question. // Schreib einen Kommentar (250–320 Wörter) zu einer Sprachfrage. // Bir dil sorunu üzerine yorum yazın (250–320 kelime).',
    v: [
      v('jezički purizam', 'phrase', 'linguistic purism // der Sprachpurismus // dil saflığı akımı'),
      v('s lingvističkog stanovišta', 'phrase', 'from a linguistic point of view // aus linguistischer Sicht // dilbilimsel açıdan'),
    ],
    s: [
      s('S lingvističkog stanovišta, posuđenice nisu prijetnja, nego znak kontakta.', 'From a linguistic point of view, loanwords are not a threat but a sign of contact. // Aus linguistischer Sicht sind Lehnwörter keine Bedrohung, sondern ein Zeichen von Kontakt. // Dilbilimsel açıdan alıntı sözcükler tehdit değil, temasın işaretidir.', 'S lingvističkog stanovišta'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a commentary (250–320 words): “Da li engleske riječi ugrožavaju bosanski jezik?” Present the purist view fairly, give a linguistic perspective (loanwords, Turkisms as historical example), distinguish registers, and conclude with a nuanced position. No invented statistics. // Schreib einen Kommentar (250–320 Wörter): Bedrohen englische Wörter das Bosnische? Keine erfundenen Statistiken. // Yorum yazın (250–320 kelime): İngilizce sözcükler Boşnakçayı tehdit ediyor mu? İstatistik uydurmayın.', 250, 320,
        'Lajkam, dakle postojim?\n\nSve češće se čuje da engleske riječi „ugrožavaju“ bosanski jezik. Mladi lajkaju, šeraju i imaju dedlajn, a u firmama se održavaju mitinzi umjesto sastanaka. Zabrinutost purista je razumljiva: jezik je dio identiteta, a nagli priliv stranih riječi može izgledati kao gubitak.\n\nIpak, s lingvističkog stanovišta, posuđenice nisu ništa novo. Bosanski je stoljećima primao riječi iz turskog, arapskog, perzijskog, njemačkog i italijanskog. Riječi poput „čarapa“, „šećer“ ili „šrafciger“ danas niko ne doživljava kao prijetnju. Jezik koji posuđuje nije slab jezik, nego jezik u kontaktu sa svijetom.\n\nPitanje je, prije svega, pitanje registra. U razgovoru među prijateljima „lajkati“ je sasvim prirodno. U službenom dopisu, naučnom radu ili zakonu, međutim, treba birati domaću riječ kad postoji i kad je jednako precizna: „rok“ umjesto „dedlajn“, „sastanak“ umjesto „miting“. Problem nastaje tek kada govornik više ne zna domaću riječ, pa mu engleska postaje jedina mogućnost.\n\nZato mislim da rješenje nije u zabranama, nego u obrazovanju. Škola i mediji trebali bi razvijati osjećaj za stil, a ne loviti „strane“ riječi. Jezik ne ugrožavaju nove riječi, nego siromašenje izbora.\n\nZaključno, engleske riječi same po sebi ne ugrožavaju bosanski. Ugrožava ga, možda, samo naša nespremnost da u svakoj situaciji izaberemo pravu riječ.',
        ck3('struct', 'counter', 'bal', 'reg', 'len'), { rubric: R4 }),
    ],
  },
  9: {
    i: 'Explain a linguistic phenomenon to a non-specialist in two minutes. // Erkläre ein sprachliches Phänomen einem Laien. // Bir dil olgusunu uzman olmayan birine açıklayın.',
    v: [
      v('pojednostavljeno rečeno', 'phrase', 'put simply // vereinfacht gesagt // basitçe söylemek gerekirse'),
      v('uzmimo za primjer', 'phrase', 'let us take as an example // nehmen wir als Beispiel // örnek olarak alalım'),
    ],
    s: [
      s('Pojednostavljeno rečeno, akcenat je melodija riječi.', 'Put simply, the accent is the melody of the word. // Vereinfacht gesagt ist der Akzent die Melodie des Wortes. // Basitçe söylemek gerekirse vurgu sözcüğün ezgisidir.', 'Pojednostavljeno rečeno'),
      s('Uzmimo za primjer riječ „mlijeko“ i njene tri izgovorne varijante.', 'Let us take as an example the word “mlijeko” and its three pronunciations. // Nehmen wir als Beispiel das Wort „mlijeko“. // Örnek olarak “mlijeko” sözcüğünü ve üç söyleyişini alalım.', 'Uzmimo za primjer'),
    ],
    xa: 'r0 r1',
    x: [
      P('presentation', { q: 'Explain to a non-specialist in 2 minutes ONE of: (a) ijekavian/ekavian/ikavian, (b) the four accents, (c) why loanwords are normal. Use “pojednostavljeno rečeno”, “uzmimo za primjer”, one comparison with a language your listener knows. // Erkläre einem Laien in 2 Minuten ein Thema. // Bir konuyu 2 dakikada uzman olmayana açıklayın.', m: 'Pojednostavljeno rečeno, u našem jeziku postoji jedan stari glas koji se danas u različitim krajevima izgovara različito. Uzmimo za primjer riječ „mlijeko“. U Sarajevu ćete čuti „mlijeko“, u Beogradu „mleko“, a u nekim selima u Hercegovini „mliko“. To su ijekavski, ekavski i ikavski izgovor. Slično je kao u njemačkom, gdje se u različitim krajevima ista riječ izgovara drugačije, ali se piše uglavnom isto. Standardni bosanski je ijekavski. Važno je reći da ijekavski, ekavski i ikavski govori nisu vezani za jednu naciju, nego za regije.' }, { rubric: ['task', 'clarity', 'structure', 'grammar'] }),
      C('appropriate_response', 'A listener asks: “Je li ikavski pogrešan?” Best answer? // „Ist Ikavisch falsch?“ // “İkavca yanlış mı?”', ['Nije pogrešan, to je dijalekat; standardni jezik je ijekavski.', 'Da, to je nepismeno.', 'Ne znam, svejedno je.'], 0),
    ],
  },
  10: {
    i: 'Review: linguistic terms, accents, word formation, scripts. // Wiederholung: Begriffe, Akzente, Wortbildung, Schriften. // Tekrar: terimler, vurgular, sözcük türetme, yazılar.',
    r: '*', xm: 6,
    s: [
      s('Izvedenica „prolaznost“ nastala je od pridjeva „prolazan“ i sufiksa -ost.', 'The derivative “prolaznost” comes from the adjective “prolazan” and the suffix -ost. // Die Ableitung „prolaznost“ entstand aus „prolazan“ und -ost. // “Prolaznost” türevi “prolazan” sıfatı ve -ost sonekinden oluşur.', 'Izvedenica', { no: true }),
    ],
    xa: 'd0',
    x: [
      C('vocabulary_in_context', 'Riječ „zemljotres“ je ___.', ['složenica', 'izvedenica', 'fonem'], 0),
      Z('affix_exercise', 'odgovoran → odgovor___ (noun); razumjeti → razum___ (adjective)', ['nost :: nost,stvo,ač', 'ljiv :: ljiv,ost,ica'], 'responsibility; understandable // Verantwortung; verständlich // sorumluluk; anlaşılır', { i: I3.aff }),
      C('correct_sentence_selection', 'Which statement is correct? // Welche Aussage stimmt? // Hangi ifade doğru?', ['Bosančica je regionalni oblik ćirilice.', 'Bosančica je vrsta latinice.', 'Bosančica je arapsko pismo.'], 0),
      I('vocabulary_recall', 'Bosnian word for “isogloss”: // Bosnisch für „Isoglosse“: // “Eşdil çizgisi” Boşnakça:', 'izoglosa'),
      C('synonym_selection', 'akcenat = ?', ['naglasak', 'nastavak', 'natpis'], 0, { i: I3.syn }),
    ],
  },
};
