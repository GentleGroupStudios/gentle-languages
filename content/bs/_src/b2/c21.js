// B2 c21 Ravnopravnost – Equality
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Equality: gender, stereotype, pay gap, representation. // Gleichstellung: Geschlecht, Stereotyp, Lohnlücke, Vertretung. // Eşitlik: cinsiyet, kalıp yargı, ücret farkı, temsil.',
    r: 'diskriminacija predrasuda nasilje plata',
    v: [
      n('ravnopravnost', 'f', null, 'equality (of rights) // die Gleichberechtigung|Gleichstellung // eşitlik (hak eşitliği)'),
      n('spol', 'm', 'spolovi', 'sex|gender // das Geschlecht // cinsiyet', { n: 'Also pol (more common in Serbian usage). // Auch pol. // pol da denir.' }),
      n('stereotip', 'm', 'stereotipi', 'stereotype // das Stereotyp|Klischee // kalıp yargı'),
      n('patrijarhat', 'm', null, 'patriarchy // das Patriarchat // ataerkillik'),
      n('platni jaz', 'm', null, 'pay gap // die Lohnlücke // ücret farkı'),
      n('zastupljenost', 'f', null, 'representation (share) // die Vertretung|der Anteil // temsil oranı'),
      n('roditeljsko odsustvo', 'n', null, 'parental leave // die Elternzeit // ebeveyn izni'),
      n('uznemiravanje', 'n', null, 'harassment // die Belästigung // taciz'),
      v('rodno osjetljiv', 'adjective', 'gender-sensitive // geschlechtersensibel // toplumsal cinsiyete duyarlı', { f: { f: 'rodno osjetljiva', n: 'rodno osjetljivo' } }),
      n('uzor', 'm', 'uzori', 'role model // das Vorbild // rol model|örnek'),
    ],
    s: [
      s('Zakon garantuje ravnopravnost spolova, ali u praksi stereotipi još postoje.', 'The law guarantees gender equality, but in practice stereotypes still exist. // Das Gesetz garantiert die Gleichstellung der Geschlechter, doch in der Praxis gibt es noch Stereotype. // Yasa cinsiyet eşitliğini güvence altına alıyor ama pratikte kalıp yargılar hâlâ var.', 'ravnopravnost spolova'),
      s('Roditeljsko odsustvo mogu koristiti i majke i očevi.', 'Parental leave can be used by both mothers and fathers. // Elternzeit können Mütter und Väter nehmen. // Ebeveyn iznini hem anneler hem babalar kullanabilir.', 'Roditeljsko odsustvo'),
      s('Djevojčicama trebaju uzori u nauci i tehnici.', 'Girls need role models in science and technology. // Mädchen brauchen Vorbilder in Wissenschaft und Technik. // Kız çocuklarının bilim ve teknolojide rol modellere ihtiyacı var.', 'uzori'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['stereotip', 'pojednostavljena slika o grupi ljudi'], ['platni jaz', 'razlika u prosječnoj plati muškaraca i žena'], ['zastupljenost', 'udio neke grupe u instituciji'], ['uzor', 'osoba koju želimo slijediti']], { i: I2.def }),
      K('word_categorization', [['problems // Probleme // sorunlar', ['diskriminacija', 'uznemiravanje', 'platni jaz']], ['solutions // Lösungen // çözümler', ['roditeljsko odsustvo', 'rodno osjetljiv jezik', 'uzori']]]),
      C('vocabulary_in_context', 'U parlamentu je ___ žena i dalje manja od polovine.', ['zastupljenost', 'ravnopravnost', 'uznemiravanje'], 0),
      C('synonym_selection', 'ravnopravnost = ?', ['jednakost', 'razlika', 'stereotip'], 0, { i: I2.syn }),
    ],
  },
  2: {
    i: 'Read about women in science: an invented portrait of an invented researcher. // Lies ein erfundenes Porträt einer erfundenen Forscherin. // Uydurma bir araştırmacının uydurma bir portresini okuyun.',
    r: 'nauka ohrabriti',
    v: [
      n('naučnica', 'f', 'naučnice', 'scientist (female) // die Wissenschaftlerin // kadın bilim insanı'),
      n('istraživačica', 'f', 'istraživačice', 'researcher (female) // die Forscherin // kadın araştırmacı'),
      n('stakleni plafon', 'm', null, 'glass ceiling // die gläserne Decke // cam tavan'),
      n('mentorica', 'f', 'mentorice', 'mentor (female) // die Mentorin // kadın mentor'),
    ],
    rd: rd2('„Nisam htjela biti izuzetak“', 'article',
      'Ovo je izmišljen portret izmišljene naučnice.\n\nKad je dr. Lejla Hadžić prvi put ušla u laboratoriju za fiziku, bila je jedina djevojka na godini. „Profesor me je pitao jesam li pogriješila vrata“, priča danas, smijući se. „Nije to rekao zlobno. Jednostavno nije bio naviknut.“\n\nIako je diplomirala s najboljim prosjekom, morala je, kako kaže, „duplo dokazivati“. Na konferencijama su je pitali čija je asistentica. Kad je dobila prvi veliki projekat, jedan kolega je komentarisao da je to „zbog kvote“.\n\nDanas vodi istraživački tim od osam ljudi, od kojih su polovina žene. „Nisam htjela biti izuzetak. Htjela sam da budem normalna pojava.“ Za stakleni plafon kaže da postoji, ali da ga ne vidi kao zid, nego kao staklo koje se može razbiti – „najbolje zajedno, a ne svaka sama“.\n\nNjena najvažnija uloga, smatra, nije ni naučni rad ni nagrade, nego mentorstvo. Svake godine ohrabri nekoliko studentica da se prijave na doktorski studij. „Kad sam ja počinjala, nisam imala mentoricu. Nijedna djevojka danas ne bi trebala biti sama u toj sobi.“',
      [['zlobno', 'maliciously|spitefully // boshaft // kötü niyetle'], ['dokazivati', 'to prove (repeatedly) // beweisen // kanıtlamak'], ['izuzetak', 'exception // die Ausnahme // istisna'], ['pojava', 'phenomenon|occurrence // die Erscheinung // olgu'], ['razbiti', 'to break|to smash // zerschlagen // kırmak']],
      [
        qi('Šta je glavna poruka teksta?', ['žene u nauci trebaju biti normalna pojava, a mentorstvo im pomaže', 'fizika je preteška za žene', 'kvote su jedini put do uspjeha'], 0),
        qs('Šta su je pitali na konferencijama?', ['čija je asistentica', 'koliko ima djece', 'odakle je'], 0),
        qm('Kako ona vidi stakleni plafon?', ['kao staklo koje se zajedno može razbiti', 'kao zid koji se ne može preći', 'kao nešto što ne postoji'], 0),
        qt('Danas su u njenom timu samo muškarci.', 1),
        qv('„Morala je duplo dokazivati“ znači da je …', ['morala pokazati više nego drugi da bi bila priznata', 'dvaput diplomirala', 'imala dva posla'], 0),
      ]),
    x: [
      C('main_idea', 'Why did the professor’s question hurt, although it wasn’t malicious? // Warum verletzte die Frage, obwohl sie nicht böse war? // Profesörün sorusu kötü niyetli olmasa da neden incitti?', ['it showed she was seen as an exception // sie zeigte, dass sie als Ausnahme galt // onun bir istisna olarak görüldüğünü gösterdi', 'it was rude on purpose // sie war absichtlich unhöflich // bilerek kabaydı', 'she was in the wrong room // sie war im falschen Raum // yanlış odadaydı'], 0),
      M('word_matching', [['stakleni plafon', 'glass ceiling // gläserne Decke // cam tavan'], ['mentorica', 'mentor // Mentorin // mentor'], ['izuzetak', 'exception // Ausnahme // istisna'], ['ohrabriti', 'encourage // ermutigen // cesaretlendirmek']]),
      C('contextual_vocabulary', '„Nijedna djevojka ne bi trebala biti sama u toj sobi.“ „Soba“ ovdje simbolizira …', ['svijet nauke u kojem je malo žena', 'spavaću sobu', 'učionicu za matematiku'], 0),
    ],
  },
  3: {
    i: 'Feminine job titles: ministrica, direktorica, psihologinja. // Feminine Berufsbezeichnungen. // Dişil meslek adları.',
    v: [
      n('ministrica', 'f', 'ministrice', 'minister (female) // die Ministerin // kadın bakan', { n: 'Also ministarka. // Auch ministarka. // ministarka da denir.' }),
      n('direktorica', 'f', 'direktorice', 'director|headmistress (female) // die Direktorin // kadın müdür'),
      n('inženjerka', 'f', 'inženjerke', 'engineer (female) // die Ingenieurin // kadın mühendis'),
      n('poslanica', 'f', 'poslanice', 'MP|deputy (female) // die Abgeordnete // kadın milletvekili'),
      n('pilotkinja', 'f', 'pilotkinje', 'pilot (female) // die Pilotin // kadın pilot'),
    ],
    s: [
      s('Nova ministrica je ranije bila direktorica jedne škole.', 'The new (female) minister was previously the headmistress of a school. // Die neue Ministerin war vorher Direktorin einer Schule. // Yeni kadın bakan daha önce bir okulun müdürüydü.', 'ministrica'),
      s('Poštovane kolegice i kolege, predstavljam vam našu novu inženjerku.', 'Dear colleagues, let me introduce our new (female) engineer. // Liebe Kolleginnen und Kollegen, ich stelle Ihnen unsere neue Ingenieurin vor. // Değerli meslektaşlarım, size yeni kadın mühendisimizi tanıtıyorum.', 'inženjerku'),
    ],
    g: gn('bs-g-gender-sensitive-language', 'Feminine job titles: -ica (ministrica, direktorica, profesorica, doktorica), -ka/-kinja (inženjerka, novinarka, pilotkinja, studentkinja), -inja (psihologinja, biologinja). Use is spreading in BiH media and administration, but some women prefer the masculine title; respect the person’s choice. For mixed groups use doublets (kolegice i kolege), neutral words (zaposleni, osoblje) or slash forms in documents (kandidat/kinja). Be consistent within one text. // Feminine Berufsbezeichnungen: -ica, -ka/-kinja, -inja. Manche Frauen bevorzugen die maskuline Form – respektieren. Gemischte Gruppen: Doppelformen, neutrale Wörter, Schrägstrich. Konsequent bleiben. // Dişil meslek adları: -ica, -ka/-kinja, -inja. Bazı kadınlar eril unvanı tercih eder – saygı gösterin. Karma gruplar: ikili biçim, nötr sözcük, eğik çizgi. Tutarlı olun.',
      [['Konkurs je otvoren za kandidate i kandidatkinje sa završenim fakultetom.', 'The vacancy is open to male and female candidates with a university degree. // Die Ausschreibung richtet sich an Bewerber und Bewerberinnen mit Hochschulabschluss. // İlan üniversite mezunu kadın ve erkek adaylara açıktır.']]),
    xa: 'o0 t1',
    x: [
      M('word_matching', [['ministar', 'ministrica'], ['direktor', 'direktorica'], ['inženjer', 'inženjerka'], ['pilot', 'pilotkinja']], { i: 'Match masculine and feminine. // Maskulin und feminin zuordnen. // Eril ve dişili eşleştirin.' }),
      Z('affix_exercise', 'Naša nova direktor___ dolazi iz Tuzle. :: ica,ka,inja', ['ica'], 'Our new (female) director comes from Tuzla. // Unsere neue Direktorin kommt aus Tuzla. // Yeni kadın müdürümüz Tuzla’dan geliyor.'),
      I('sentence_transformation', 'Gender-sensitive: “Dragi studenti, …” → // Geschlechtersensibel: // Cinsiyete duyarlı:', 'Drage studentice i studenti, …|Drage studentice i dragi studenti, …|Dragi studenti i studentice, …'),
      C('correct_sentence_selection', 'Which sentence is consistent? // Welcher Satz ist konsequent? // Hangi cümle tutarlı?', ['Doktorica Ibrić je rekla da će doći.', 'Doktorica Ibrić je rekao da će doći.', 'Doktor Ibrić je rekla da će doktorica doći.'], 0),
    ],
  },
  4: {
    i: 'Listen to a podcast episode on equality. The hosts are invented. // Hör eine Podcastfolge über Gleichstellung. Erfunden. // Eşitlik üzerine bir podcast bölümü dinleyin. Uydurma.',
    v: [
      n('podcast', 'm', 'podcasti', 'podcast // der Podcast // podcast'),
      n('nevidljivi rad', 'm', null, 'invisible work|unpaid care work // die unsichtbare Arbeit // görünmez emek'),
      n('mentalno opterećenje', 'n', null, 'mental load // die mentale Last // zihinsel yük'),
    ],
    s: [
      s('Mentalno opterećenje znači da uvijek misliš na sve: od rođendana do frižidera.', 'Mental load means you always think of everything: from birthdays to the fridge. // Mentale Last heißt, man denkt immer an alles: von Geburtstagen bis zum Kühlschrank. // Zihinsel yük, doğum günlerinden buzdolabına kadar her şeyi hep düşünmek demek.', 'Mentalno opterećenje'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is “invisible work” according to the hosts? // Was ist „unsichtbare Arbeit“? // Sunuculara göre “görünmez emek” nedir?', ['unpaid care and household work, mostly done by women // unbezahlte Sorge- und Hausarbeit, meist von Frauen // çoğunlukla kadınların yaptığı ücretsiz bakım ve ev işi', 'night shifts // Nachtschichten // gece vardiyaları', 'secret jobs // geheime Jobs // gizli işler'], 0, { i: LISTEN, a: 'Ovo je izmišljen podcast. Amina: Dobro došli u novu epizodu. Danas pričamo o nevidljivom radu. Dino: Šta je to tačno? Amina: To je sav onaj neplaćeni rad u kući i oko porodice – kuhanje, briga o djeci, o starijima – koji u mnogim porodicama i dalje više rade žene. A tu je i mentalno opterećenje: ko pamti kad je doktor, šta fali u frižideru. Dino: Iskreno, kad sam ovo čuo, prvo sam mislio da se mene ne tiče. Onda sam napravio listu i shvatio da nisam znao ni broj cipela svog sina. Amina: Eto, prvi korak je primijetiti.' }),
      C('speaker_intention', 'Why does Dino mention his son’s shoe size? // Warum erwähnt Dino die Schuhgröße? // Dino neden oğlunun ayakkabı numarasından bahsediyor?', ['to admit honestly that he hadn’t noticed the mental load // um ehrlich zuzugeben, dass er die mentale Last nicht bemerkt hatte // zihinsel yükü fark etmediğini dürüstçe kabul etmek için', 'to sell shoes // um Schuhe zu verkaufen // ayakkabı satmak için', 'to change the topic // um das Thema zu wechseln // konuyu değiştirmek için'], 0, { a: 'Onda sam napravio listu i shvatio da nisam znao ni broj cipela svog sina.' }),
      C('listen_select', 'What is “the first step” according to Amina? // Was ist laut Amina der erste Schritt? // Amina’ya göre “ilk adım” ne?', ['to notice // bemerken // fark etmek', 'to complain // sich beschweren // şikâyet etmek', 'to hire help // Hilfe einstellen // yardımcı tutmak'], 0, { a: 'Eto, prvi korak je primijetiti.' }),
      I('listen_type', I2.listen, 'Prvi korak je primijetiti.', { a: 'Prvi korak je primijetiti.' }),
    ],
  },
  5: {
    i: 'Who does the dishes? A couple divides the housework. // Wer spült ab? Ein Paar teilt die Hausarbeit. // Bulaşığı kim yıkıyor? Bir çift ev işlerini paylaşıyor.',
    r: 'sudje preuzeti',
    v: [
      v('podjela poslova', 'phrase', 'division of tasks // die Arbeitsteilung // iş bölümü'),
      v('na smjenu', 'phrase', 'in turns|alternately // abwechselnd // sırayla'),
    ],
    d: dl('Ko pere suđe? // Wer spült ab? // Bulaşığı kim yıkıyor?', 'Ema and Amer, both working full-time, talk on a Sunday evening (invented). // Ema und Amer, beide Vollzeit berufstätig (erfunden). // Ema ve Amer, ikisi de tam zamanlı çalışıyor (uydurma).', [
      ['Ema', 'Amere, možemo li razgovarati o kući? Osjećam da ja radim većinu stvari.', 'Amer, can we talk about the house? I feel that I do most things. // Amer, können wir über den Haushalt reden? Ich habe das Gefühl, dass ich das meiste mache. // Amer, ev hakkında konuşabilir miyiz? İşlerin çoğunu ben yapıyormuşum gibi hissediyorum.'],
      ['Amer', 'Ali ja iznosim smeće i vozim auto na servis!', 'But I take out the rubbish and take the car to the garage! // Aber ich bringe den Müll raus und bringe das Auto zur Werkstatt! // Ama çöpü ben çıkarıyorum, arabayı servise ben götürüyorum!'],
      ['Ema', 'Tačno, i hvala ti. Ali to je jednom sedmično. Kuhanje, veš, suđe i sve oko djece je svaki dan.', 'True, and thank you. But that’s once a week. Cooking, laundry, dishes and everything with the kids is every day. // Stimmt, danke. Aber das ist einmal pro Woche. Kochen, Wäsche, Abwasch und alles mit den Kindern ist täglich. // Doğru, teşekkür ederim. Ama o haftada bir. Yemek, çamaşır, bulaşık ve çocuklarla ilgili her şey her gün.'],
      ['Amer', 'Hm… iako mi se to ne sviđa priznati, u pravu si. Šta predlažeš?', 'Hm… although I don’t like to admit it, you’re right. What do you suggest? // Hm … auch wenn ich es ungern zugebe, du hast recht. Was schlägst du vor? // Hmm… kabul etmek hoşuma gitmese de haklısın. Ne öneriyorsun?'],
      ['Ema', 'Da napravimo listu. Suđe i kuhanje na smjenu, a ti preuzmi jutra s djecom – vrtić i škola.', 'Let’s make a list. Dishes and cooking in turns, and you take over the mornings with the kids – kindergarten and school. // Lass uns eine Liste machen. Abwasch und Kochen abwechselnd, und du übernimmst die Morgen mit den Kindern. // Bir liste yapalım. Bulaşık ve yemek sırayla, sen de sabahları çocukları üstlen – kreş ve okul.'],
      ['Amer', 'Dogovoreno. Samo me nemoj ocjenjivati prvu sedmicu – moje pletenice nisu baš za izložbu.', 'Deal. Just don’t judge me the first week – my braids aren’t exactly exhibition quality. // Abgemacht. Bewerte mich nur in der ersten Woche nicht – meine Zöpfe sind nicht gerade ausstellungsreif. // Anlaştık. Sadece ilk hafta beni yargılama – ördüğüm saçlar pek sergilik değil.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is Ema’s argument? // Was ist Emas Argument? // Ema’nın argümanı ne?', ['her tasks are daily, his are weekly // ihre Aufgaben sind täglich, seine wöchentlich // onun işleri günlük, Amer’inkiler haftalık', 'she earns more // sie verdient mehr // daha çok kazanıyor', 'she wants a cleaner // sie will eine Putzhilfe // temizlikçi istiyor'], 0),
      C('dialogue_comprehension', 'What does Amer take over? // Was übernimmt Amer? // Amer neyi üstleniyor?', ['mornings with the children // die Morgen mit den Kindern // sabahları çocukları', 'all the cooking // das ganze Kochen // bütün yemeği', 'nothing // nichts // hiçbir şeyi'], 0),
      C('appropriate_response', 'Your partner says you do less at home. A constructive answer: // Konstruktive Antwort: // Yapıcı bir cevap:', ['Možda si u pravu. Hajde da napravimo podjelu poslova.', 'To nije istina, ja radim sve.', 'To je ženski posao.'], 0),
    ],
  },
  6: {
    i: 'Concessive clauses: iako, premda, mada, uprkos tome što, makar. // Konzessivsätze. // Ödünleme cümleleri.',
    r: 'iako premda mada uprkos makar',
    v: [
      v('uprkos tome što', 'phrase', 'despite the fact that // obwohl|trotz der Tatsache, dass // -mesine rağmen'),
      v('bez obzira na to što', 'phrase', 'regardless of the fact that // ungeachtet dessen, dass // -mesine bakmaksızın'),
      v('ma koliko', 'phrase', 'however much|no matter how // wie sehr auch // ne kadar … -se de'),
    ],
    s: [
      s('Uprkos tome što je zakon jasan, žene i dalje rjeđe zauzimaju rukovodeće pozicije.', 'Despite the law being clear, women still less often hold leading positions. // Obwohl das Gesetz klar ist, besetzen Frauen seltener Führungspositionen. // Yasa açık olmasına rağmen kadınlar hâlâ daha az yönetici pozisyonunda.', 'Uprkos tome što'),
      s('Ma koliko se trudila, uvijek je čula isti komentar.', 'No matter how hard she tried, she always heard the same comment. // Wie sehr sie sich auch bemühte, sie hörte immer denselben Kommentar. // Ne kadar uğraşırsa uğraşsın hep aynı yorumu duydu.', 'Ma koliko'),
    ],
    g: gn('bs-g-concessive-clauses', 'Concession = something is true, but it doesn’t change the main fact. Neutral: iako, mada, premda + clause (Iako je umorna, radi). Emphatic/formal: uprkos tome što, bez obzira na to što + clause; uprkos + dative, bez obzira na + accusative + noun (uprkos kiši, bez obzira na troškove). Intensive: ma koliko, ma šta, ma ko + present (Ma koliko radio, nije dovoljno). The main clause often has ipak/ipak je: Iako je teško, ipak ćemo uspjeti. // Einräumung: iako/mada/premda; uprkos tome što, bez obzira na to što; uprkos + Dativ; ma koliko. Hauptsatz oft mit ipak. // Ödünleme: iako/mada/premda; uprkos tome što, bez obzira na to što; uprkos + yönelme; ma koliko. Ana cümlede çoğu zaman ipak.',
      [['Iako to nije lako priznati, u pravu si.', 'Although it isn’t easy to admit, you’re right. // Auch wenn es nicht leicht zuzugeben ist, du hast recht. // Kabul etmek kolay olmasa da haklısın.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Use “uprkos tome što”: “Zakon postoji, ali razlike ostaju.” → // Mit „uprkos tome što“: // “uprkos tome što” ile:', 'Uprkos tome što zakon postoji, razlike ostaju.|Uprkos tome što zakon postoji, razlike i dalje ostaju.'),
      C('case_selection', 'Uprkos ___ (kritika), nastavila je raditi.', ['kritikama', 'kritike', 'kritiku'], 0),
      Z('multiple_blanks', '___ je imala najbolje rezultate, ___ je nisu unaprijedili. :: Iako,ipak,Zato,jer', ['Iako', 'ipak'], 'Although she had the best results, she still wasn’t promoted. // Obwohl sie die besten Ergebnisse hatte, wurde sie dennoch nicht befördert. // En iyi sonuçlara sahip olmasına rağmen yine de terfi ettirilmedi.'),
      C('correct_sentence_selection', 'Which sentence is concessive? // Welcher Satz ist konzessiv? // Hangi cümle ödünleme bildiriyor?', ['Bez obzira na to što je mlada, vodi cijeli tim.', 'Zato što je mlada, vodi cijeli tim.', 'Kad je bila mlada, vodila je tim.'], 0),
    ],
  },
  7: {
    i: 'Culture: women who shaped Bosnian history. // Kultur: Frauen, die die Geschichte Bosniens prägten. // Kültür: Bosna tarihini şekillendiren kadınlar.',
    v: [
      n('pionirka', 'f', 'pionirke', 'pioneer (female) // die Pionierin // öncü (kadın)'),
      n('pravo glasa', 'n', null, 'right to vote // das Wahlrecht // oy hakkı'),
      n('emancipacija', 'f', null, 'emancipation // die Emanzipation // özgürleşme|eşit haklar kazanma'),
      n('književnica', 'f', 'književnice', 'writer (female) // die Schriftstellerin // kadın yazar'),
    ],
    c: 'Among the women often remembered as pioneers in BiH are writers such as Nafija Sarajlić (1893–1970), regarded as one of the first Bosniak women prose writers, and Laura Papo Bohoreta (1891–1942), a Sephardic Jewish writer from Sarajevo who wrote about the lives of Sephardic women. In the Second World War many women took part in the partisan movement and in the Women’s Antifascist Front (AFŽ), founded in 1942. In socialist Yugoslavia women gained the right to vote after the war (1945) and access to education and employment expanded greatly, although traditional roles at home often remained. Today BiH has laws on gender equality and an agency for gender equality, and women are active in politics, science, culture and sport; at the same time, organisations point to under-representation in leadership positions and to domestic violence as continuing challenges. (Facts and dates to be checked by a reviewer.) // Zu den Frauen, die in BiH oft als Pionierinnen genannt werden, gehören Schriftstellerinnen wie Nafija Sarajlić (1893–1970), die als eine der ersten bosniakischen Prosaautorinnen gilt, und Laura Papo Bohoreta (1891–1942), eine sephardisch-jüdische Schriftstellerin aus Sarajevo, die über das Leben sephardischer Frauen schrieb. Im Zweiten Weltkrieg beteiligten sich viele Frauen an der Partisanenbewegung und an der 1942 gegründeten Antifaschistischen Frauenfront (AFŽ). Im sozialistischen Jugoslawien erhielten Frauen nach dem Krieg (1945) das Wahlrecht, Bildung und Beschäftigung wuchsen stark, auch wenn traditionelle Rollen zu Hause oft blieben. Heute hat BiH Gleichstellungsgesetze und eine Gleichstellungsagentur; Frauen sind in Politik, Wissenschaft, Kultur und Sport aktiv, doch Organisationen weisen auf Unterrepräsentation in Führungspositionen und häusliche Gewalt hin. (Noch zu prüfen.) // BiH’de sık sık öncü olarak anılan kadınlar arasında, ilk Boşnak kadın düzyazı yazarlarından sayılan Nafija Sarajlić (1893–1970) ve Sefarad kadınlarının hayatını yazan Saraybosnalı Sefarad Yahudi yazar Laura Papo Bohoreta (1891–1942) vardır. İkinci Dünya Savaşı’nda birçok kadın partizan hareketine ve 1942’de kurulan Kadınların Antifaşist Cephesi’ne (AFŽ) katıldı. Sosyalist Yugoslavya’da kadınlar savaştan sonra (1945) oy hakkı kazandı, eğitim ve istihdam büyük ölçüde genişledi, ama evdeki geleneksel roller çoğu zaman sürdü. Bugün BiH’nin cinsiyet eşitliği yasaları ve bir cinsiyet eşitliği ajansı var; kadınlar siyaset, bilim, kültür ve sporda aktif, ancak kuruluşlar yönetimde yetersiz temsil ve aile içi şiddete süregelen sorunlar olarak dikkat çekiyor. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Nafija Sarajlić se smatra jednom od prvih bošnjačkih književnica.', 'Nafija Sarajlić is considered one of the first Bosniak women writers. // Nafija Sarajlić gilt als eine der ersten bosniakischen Schriftstellerinnen. // Nafija Sarajlić ilk Boşnak kadın yazarlardan biri sayılır.', 'književnica'),
      s('Žene su u Jugoslaviji dobile pravo glasa nakon Drugog svjetskog rata.', 'In Yugoslavia women got the right to vote after the Second World War. // In Jugoslawien erhielten Frauen nach dem Zweiten Weltkrieg das Wahlrecht. // Yugoslavya’da kadınlar İkinci Dünya Savaşı’ndan sonra oy hakkı kazandı.', 'pravo glasa'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'O čemu je pisala Laura Papo Bohoreta?', ['o životu sefardskih žena', 'o fudbalu', 'o austrijskoj arhitekturi'], 0, { p: 'Laura Papo Bohoreta bila je sefardska jevrejska književnica iz Sarajeva. U svojim djelima pisala je o životu sefardskih žena i promjenama u njihovoj zajednici.' }),
      M('word_matching', [['Nafija Sarajlić', 'prozna književnica'], ['Laura Papo Bohoreta', 'sefardska književnica'], ['AFŽ', 'Antifašistički front žena'], ['1945.', 'pravo glasa za žene']]),
      C('true_false', 'The text says all challenges of equality are solved today. // Laut Text sind alle Probleme gelöst. // Metne göre bugün tüm eşitlik sorunları çözülmüş.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  8: {
    i: 'Write an argumentative text on equality. // Schreib einen argumentativen Text zur Gleichstellung. // Eşitlik üzerine tartışmacı bir metin yazın.',
    r: 'mjera-b1',
    v: [
      v('neosporno je da', 'phrase', 'it is indisputable that // es ist unbestreitbar, dass // tartışılmaz ki'),
    ],
    s: [
      s('Neosporno je da su potrebne konkretne mjere, a ne samo deklaracije.', 'It is indisputable that concrete measures are needed, not just declarations. // Unbestreitbar sind konkrete Maßnahmen nötig, nicht nur Erklärungen. // Somut önlemlere ihtiyaç olduğu tartışılmaz, sadece bildirgelere değil.', 'Neosporno je da'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an argumentative text (200–240 words): “Should parental leave be divided equally between mothers and fathers?” Thesis, two arguments, a counter-argument with a concessive clause (iako, uprkos tome što), conclusion. No invented statistics; you may refer to “some countries” in general. // Schreib einen argumentativen Text (200–240 Wörter). Keine erfundenen Statistiken. // Tartışmacı bir metin yazın (200–240 kelime). İstatistik uydurmayın.', 200, 240,
        'Treba li roditeljsko odsustvo podijeliti na pola?\n\nU mnogim porodicama i danas se podrazumijeva da će majka ostati kod kuće s bebom, a otac se vratiti na posao. Smatram da bi roditeljsko odsustvo trebalo biti ravnopravnije podijeljeno.\n\nKao prvo, dijete ima pravo na oba roditelja. Očevi koji od početka provode vrijeme s djetetom kasnije lakše preuzimaju brigu i odgovornost. Neosporno je da se veza gradi upravo u tim prvim mjesecima.\n\nKao drugo, dugo odsustvo samo jednog roditelja često šteti njegovoj karijeri. Ako je to uvijek majka, razlike u platama i napredovanju između muškaraca i žena teško će nestati.\n\nIstina je da svaka porodica ima svoje okolnosti: neki očevi rade sezonske poslove, neke majke doje. Iako ovi argumenti stoje, oni govore u prilog fleksibilnosti, a ne protiv ravnopravnosti. Neke zemlje su, prema dostupnim informacijama, uvele dio odsustva koji je rezervisan za očeve; o iskustvima takvih modela vrijedi otvoreno razgovarati.\n\nZaključno, ravnopravna podjela roditeljskog odsustva nije napad na tradiciju, nego šansa – za djecu, za majke, ali i za očeve.',
        ck2('struct', 'both', 'Uses at least two concessive constructions. // Mindestens zwei Konzessivkonstruktionen. // En az iki ödünleme yapısı.', 'facts', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'Which sentence supports a claim without inventing data? // Welcher Satz stützt eine These ohne erfundene Daten? // Hangi cümle veri uydurmadan bir iddiayı destekliyor?', ['Neke zemlje su uvele dio odsustva rezervisan za očeve.', 'Tačno 73 % očeva želi duže odsustvo.', 'Svi znaju da očevi ne žele odsustvo.'], 0),
    ],
  },
  9: {
    i: 'Debate equality respectfully. // Respektvoll über Gleichstellung debattieren. // Eşitliği saygılı biçimde tartışmak.',
    r: 'slazem-se-samo-djelimicno',
    v: [
      v('poštujem tvoje mišljenje, ali', 'phrase', 'I respect your opinion, but // ich respektiere deine Meinung, aber // fikrine saygı duyuyorum ama'),
    ],
    s: [
      s('Poštujem tvoje mišljenje, ali slažem se samo djelimično.', 'I respect your opinion, but I only partly agree. // Ich respektiere deine Meinung, stimme aber nur teilweise zu. // Fikrine saygı duyuyorum ama sadece kısmen katılıyorum.', 'slažem se samo djelimično'),
    ],
    xa: 'r0 t0',
    x: [
      R('free_conversation', 'Debate: “Quotas for women in parliaments and company boards – yes or no?” Present your view, respond respectfully, use concessive clauses. // Debatte: Frauenquote – ja oder nein? // Tartışma: meclislerde ve yönetim kurullarında kadın kotası – evet mi hayır mı?', [
        ['Lana', 'Ja mislim da su kvote potrebne – bez njih bi se promjene čekale još pedeset godina.', 'I think quotas are necessary – without them we’d wait another fifty years for change. // Ich finde Quoten nötig – ohne sie würde man noch fünfzig Jahre auf Veränderung warten. // Bence kotalar gerekli – onlar olmadan değişim için elli yıl daha beklerdik.'],
        ['Ti', '…', true],
        ['Kemal', 'Ali zar ne bi trebalo birati samo po sposobnosti?', 'But shouldn’t people be chosen only by ability? // Aber sollte man nicht nur nach Fähigkeit auswählen? // Ama sadece yeteneğe göre seçmek gerekmez mi?'],
        ['Ti', '…', true],
        ['Lana', 'Dobro, a šta bi ti predložio kao kompromis?', 'OK, and what would you propose as a compromise? // Gut, und was schlägst du als Kompromiss vor? // Peki, uzlaşma olarak ne önerirdin?'],
        ['Ti', '…', true],
      ]),
      P('spoken_dialogue', { q: 'Answer Kemal in 3–5 sentences, using “iako” or “uprkos tome što”. // Antworte Kemal in 3–5 Sätzen. // Kemal’e 3–5 cümleyle cevap verin.', m: 'Iako se slažem da sposobnost mora biti najvažnija, mislim da sistem nije uvijek neutralan. Uprkos tome što ima mnogo sposobnih žena, one se rjeđe nalaze na listama. Kvota bi mogla biti privremena mjera, dok se situacija ne promijeni. Poštujem tvoje mišljenje, ali bojim se da se bez pritiska ništa neće pomaknuti.' }, { rubric: ['task', 'coherence', 'grammar'] }),
    ],
  },
  10: {
    i: 'Review: equality vocabulary, feminine titles, concessive clauses. // Wiederholung: Gleichstellung, feminine Titel, Konzessivsätze. // Tekrar: eşitlik kelimeleri, dişil unvanlar, ödünleme cümleleri.',
    r: '*', xm: 6,
    s: [
      s('Iako je bila jedina žena u timu, nova inženjerka je brzo postala uzor mlađim kolegicama.', 'Although she was the only woman on the team, the new engineer quickly became a role model for younger female colleagues. // Obwohl sie die einzige Frau im Team war, wurde die neue Ingenieurin schnell Vorbild für jüngere Kolleginnen. // Ekipteki tek kadın olmasına rağmen yeni mühendis kısa sürede genç kadın meslektaşlarına örnek oldu.', 'Iako'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Razlika u prosječnoj plati muškaraca i žena zove se ___.', ['platni jaz', 'stakleni plafon', 'uzor'], 0),
      Z('affix_exercise', 'Nova psiholog___ počinje u ponedjeljak. :: inja,ica,ka', ['inja'], 'The new (female) psychologist starts on Monday. // Die neue Psychologin fängt am Montag an. // Yeni kadın psikolog pazartesi başlıyor.'),
      I('sentence_transformation', 'Concessive: “Bila je umorna, ali je završila projekat.” → Iako … // Konzessiv: // Ödünleme:', 'Iako je bila umorna, završila je projekat.|Iako je bila umorna, ipak je završila projekat.'),
      C('listen_select', 'What is announced? // Was wird angekündigt? // Ne duyuruluyor?', ['a workshop encouraging girls to study technology // ein Workshop, der Mädchen zum Technikstudium ermutigt // kızları teknoloji okumaya teşvik eden bir atölye', 'a cooking class // ein Kochkurs // bir yemek kursu', 'a football match // ein Fußballspiel // bir futbol maçı'], 0, { i: LISTEN, a: 'Ovo je izmišljena najava. U subotu na fakultetu održava se radionica „Djevojke u tehnici“. Inženjerke i programerke pričat će o svom poslu i odgovarati na pitanja učenica.' }),
      W('short_message', 'Write a short message (40–60 words) recommending a woman you admire (real or from your family) as a role model, and say why. // Empfiehl eine Frau als Vorbild (40–60 Wörter). // Örnek aldığınız bir kadını tavsiye edin (40–60 kelime).', 40, 60, 'Moj uzor je moja nena. Iako je završila samo osnovnu školu, naučila je sama čitati na tri jezika i vodila je malu krojačku radnju dvadeset godina. Uprkos svim teškoćama, nikad nije prestala učiti. Od nje sam naučila da obrazovanje nije samo diploma, nego radoznalost.', ck2('task', 'len'), { rubric: ['task', 'vocabulary', 'grammar'] }),
    ],
  },
};
