// B2 c09 Umjetnost i arhitektura – Art and architecture
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, WHICH, LISTEN, RESP, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Architecture: dome, facade, arch, style. // Architektur: Kuppel, Fassade, Bogen, Stil. // Mimari: kubbe, cephe, kemer, üslup.',
    r: 'luk-arch stil carsija obnova graditelj',
    v: [
      n('kupola', 'f', 'kupole', 'dome|cupola // die Kuppel // kubbe'),
      n('fasada', 'f', 'fasade', 'facade // die Fassade // cephe'),
      n('svod', 'm', 'svodovi', 'vault // das Gewölbe // tonoz|kemer tavan'),
      n('stubište', 'n', 'stubišta', 'staircase // das Treppenhaus // merdiven boşluğu'),
      v('secesijski', 'adjective', 'Art Nouveau (adj.) // Jugendstil- // Art Nouveau tarzı', { f: { f: 'secesijska', n: 'secesijsko' } }),
      v('pseudomaurski', 'adjective', 'neo-Moorish|pseudo-Moorish // neomaurisch // yalancı Mağribi|neo-Mağribi', { f: { f: 'pseudomaurska', n: 'pseudomaursko' } }),
      v('austrougarski', 'adjective', 'Austro-Hungarian // österreichisch-ungarisch // Avusturya-Macaristan’a ait', { f: { f: 'austrougarska', n: 'austrougarsko' } }),
      v('osmanski', 'adjective', 'Ottoman // osmanisch // Osmanlı’ya ait', { f: { f: 'osmanska', n: 'osmansko' } }),
      n('arhitekta', 'm', 'arhitekte', 'architect // der Architekt // mimar', { n: 'Feminine: arhitektica. // Weiblich: arhitektica. // Dişil: arhitektica.' }),
    ],
    s: [
      s('Kupola džamije pokrivena je olovnim pločama.', 'The dome of the mosque is covered with lead sheets. // Die Kuppel der Moschee ist mit Bleiplatten gedeckt. // Caminin kubbesi kurşun levhalarla kaplıdır.', 'Kupola'),
      s('Ova secesijska fasada obnovljena je prije nekoliko godina.', 'This Art Nouveau facade was restored a few years ago. // Diese Jugendstilfassade wurde vor einigen Jahren restauriert. // Bu Art Nouveau cephe birkaç yıl önce restore edildi.', 'secesijska'),
      s('U Sarajevu se na nekoliko stotina metara smjenjuju osmanski i austrougarski stil.', 'In Sarajevo, Ottoman and Austro-Hungarian styles alternate within a few hundred metres. // In Sarajevo wechseln sich auf wenigen hundert Metern osmanischer und österreichisch-ungarischer Stil ab. // Saraybosna’da birkaç yüz metre içinde Osmanlı ve Avusturya-Macaristan üslupları birbirini izliyor.', 'austrougarski'),
    ],
    xa: 'o0 t2',
    x: [
      M('word_matching', [['kupola', 'dome // Kuppel // kubbe'], ['fasada', 'facade // Fassade // cephe'], ['svod', 'vault // Gewölbe // tonoz'], ['stubište', 'staircase // Treppenhaus // merdiven boşluğu']]),
      K('word_categorization', [['Ottoman // osmanisch // Osmanlı', ['kupola', 'minaret', 'han', 'česma']], ['Austro-Hungarian // österreichisch-ungarisch // Avusturya-Macaristan', ['secesijska fasada', 'pseudomaurski stil', 'palata', 'tramvaj']]]),
      C('vocabulary_in_context', 'Zgradu je projektovao poznati češki ___.', ['arhitekta', 'graditelj mostova', 'svod'], 0),
    ],
  },
  2: {
    i: 'Read a text about Ferhadija, the street where two eras meet. // Lies über die Ferhadija, die Straße, in der zwei Epochen aufeinandertreffen. // İki dönemin buluştuğu sokak Ferhadija hakkında okuyun.',
    r: 'han',
    v: [
      n('pločnik', 'm', 'pločnici', 'pavement|sidewalk // der Gehsteig|das Pflaster // kaldırım'),
      n('palata', 'f', 'palate', 'palace|mansion (city building) // der Palast|das Palais // saray|konak'),
    ],
    rd: rd2('Ulica u kojoj se sreću dva carstva', 'culture',
      'Ko prvi put prošeta sarajevskom Ferhadijom, može primijetiti nešto neobično: na jednom mjestu na pločniku stoji natpis koji označava granicu „susreta kultura“. Ako se okrenete prema istoku, ispred vas su niske drvene radnje, kupole i minareti Baščaršije, nastale u osmanskom periodu. Ako se okrenete prema zapadu, vidjet ćete visoke zgrade s bogato ukrašenim fasadama, balkonima i velikim prozorima – arhitekturu koju je grad dobio nakon 1878. godine, pod austrougarskom upravom.\n\nRazlika nije samo u stilu, nego i u načinu na koji je grad zamišljen. Osmanska čaršija bila je mreža malih ulica u kojima je svaki zanat imao svoje mjesto, a kuće su se gradile u avlijama, okrenute prema unutra, prema bašti i porodici. Austrougarski urbanisti, naprotiv, planirali su široke, ravne ulice, trgove i javne zgrade okrenute prema ulici, kao u Beču ili Budimpešti.\n\nZanimljivo je da su austrougarski arhitekti često pokušavali „uklopiti“ svoje zgrade u orijentalni ambijent. Tako je nastao pseudomaurski stil, koji kombinuje evropsku konstrukciju s motivima iz islamske umjetnosti Španije i Sjeverne Afrike. Mnogi Sarajlije smatraju da upravo ta mješavina čini njihov grad jedinstvenim.\n\nNa nekoliko stotina metara, dakle, može se proći kroz više stoljeća – bez ijedne stepenice. (Podatke treba provjeriti.)',
      [['natpis', 'inscription|sign // die Inschrift|die Aufschrift // yazıt|yazı'], ['zanat', 'craft|trade // das Handwerk // zanaat'], ['urbanista', 'urban planner // der Stadtplaner // şehir plancısı'], ['uklopiti', 'to fit in|to blend in // einfügen // uydurmak|uyum sağlatmak'], ['ambijent', 'setting|ambience // das Ambiente|die Umgebung // ortam']],
      [
        qi('O čemu govori tekst?', ['o susretu osmanske i austrougarske arhitekture u Sarajevu', 'o istoriji Beča', 'o modernim neboderima'], 0),
        qs('Šta se nalazi istočno od natpisa?', ['Baščaršija s kupolama i minaretima', 'zgrade s velikim balkonima', 'željeznička stanica'], 0),
        qm('Po čemu se razlikuju dvije koncepcije grada?', ['Osmanske kuće su okrenute prema unutra, austrougarske zgrade prema ulici.', 'Osmanske ulice su bile šire.', 'Austrougarski grad nije imao trgove.'], 0),
        qt('Pseudomaurski stil je originalni osmanski stil iz 16. stoljeća.', 1),
        qv('„Bez ijedne stepenice“ ovdje znači …', ['bez napora, šetajući ravno', 'bez kuća', 'bez mapa'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'Natpis na pločniku i dva pogleda'], ['2. pasus', 'Dva načina planiranja grada'], ['3. pasus', 'Nastanak pseudomaurskog stila']], { i: I2.head }),
      C('long_reading', 'Zašto su austrougarski arhitekti gradili u pseudomaurskom stilu, prema tekstu?', ['da bi uklopili zgrade u orijentalni ambijent', 'jer je bio jeftiniji', 'jer im je to naredio sultan'], 0, { p: 'Austrougarski arhitekti su često pokušavali „uklopiti“ svoje zgrade u orijentalni ambijent. Tako je nastao pseudomaurski stil.' }),
    ],
  },
  3: {
    i: 'Adjectives from nouns: kamen → kameni, drvo → drveni, grad → gradski. // Adjektive aus Nomen. // İsimden sıfat türetme.',
    v: [
      v('kameni', 'adjective', 'stone (made of stone) // steinern|Stein- // taş|taştan', { f: { f: 'kamena', n: 'kameno' } }),
      v('drveni', 'adjective', 'wooden // hölzern|Holz- // ahşap|tahta', { f: { f: 'drvena', n: 'drveno' } }),
      v('stakleni', 'adjective', 'glass (made of glass) // gläsern|Glas- // cam|camdan', { f: { f: 'staklena', n: 'stakleno' } }),
      v('mermerni', 'adjective', 'marble (adj.) // Marmor- // mermer', { f: { f: 'mermerna', n: 'mermerno' } }),
    ],
    s: [
      s('Iza kamenog zida krije se mala avlija s česmom.', 'Behind the stone wall there is a small courtyard with a fountain. // Hinter der Steinmauer verbirgt sich ein kleiner Hof mit Brunnen. // Taş duvarın arkasında çeşmeli küçük bir avlu saklı.', 'kamenog'),
      s('Drveni prozori sa rešetkama tipični su za stare bosanske kuće.', 'Wooden windows with lattices are typical of old Bosnian houses. // Holzfenster mit Gittern sind typisch für alte bosnische Häuser. // Kafesli ahşap pencereler eski Bosna evlerine özgüdür.', 'Drveni'),
      s('Nova staklena zgrada ne uklapa se u stari dio grada.', 'The new glass building doesn’t fit into the old part of town. // Das neue Glasgebäude passt nicht in die Altstadt. // Yeni cam bina şehrin eski kısmına uymuyor.', 'staklena'),
    ],
    g: gn('bs-g-adjective-derivation', 'Material: -en(i) (kamen → kameni, drvo → drveni, staklo → stakleni, mermer → mermerni). Belonging to a place or field: -ski/-čki/-ški (grad → gradski, Sarajevo → sarajevski, umjetnik → umjetnički, k → č). Possession by a person: -ov/-ev/-in (Andrićev roman, Gazi Husrev-begova džamija, Ferhad-pašina džamija). Similarity: -ast (kupolast, zelenkast). Possibility: -iv/-ljiv (vidljiv). // Material: -en(i); Zugehörigkeit: -ski/-čki; Besitz: -ov/-ev/-in; Ähnlichkeit: -ast; Möglichkeit: -iv. // Malzeme: -en(i); aidiyet: -ski/-čki; sahiplik: -ov/-ev/-in; benzerlik: -ast; olanak: -iv.',
      [['Ferhad-pašina džamija u Banjoj Luci obnovljena je nakon rata.', 'The Ferhad Pasha Mosque in Banja Luka was rebuilt after the war. // Die Ferhad-Pascha-Moschee in Banja Luka wurde nach dem Krieg wieder aufgebaut. // Banja Luka’daki Ferhad Paşa Camii savaştan sonra yeniden inşa edildi.']]),
    xa: 'o1 t0',
    x: [
      Z('multiple_blanks', 'Kuća ima kame___ prizemlje, drve___ sprat i stakle___ vrata.', ['no', 'ni', 'na'], 'The house has a stone ground floor, a wooden upper floor and a glass door. // Das Haus hat ein steinernes Erdgeschoss, ein hölzernes Obergeschoss und eine Glastür. // Evin taş bir zemin katı, ahşap bir üst katı ve cam bir kapısı var.'),
      C('case_selection', 'Na trgu stoji spomenik od mermera – ___ spomenik.', ['mermerni', 'mermerski', 'mermerov'], 0),
      M('word_matching', [['umjetnik', 'umjetnički'], ['Mostar', 'mostarski'], ['zelen', 'zelenkast'], ['vidjeti', 'vidljiv']], { i: 'Match the base word and the adjective. // Ordne Grundwort und Adjektiv zu. // Kök kelimeyle sıfatı eşleştirin.' }),
    ],
  },
  4: {
    i: 'Listen to a guided tour of an exhibition. The gallery and guide are invented. // Hör eine Ausstellungsführung. Galerie und Führerin sind erfunden. // Bir sergi turunu dinleyin. Galeri ve rehber uydurmadır.',
    v: [
      n('kustosica', 'f', 'kustosice', 'curator (female) // die Kuratorin // küratör (kadın)', { n: 'Masculine: kustos. // Männlich: kustos. // Eril: kustos.' }),
      n('ulje na platnu', 'n', null, 'oil on canvas // Öl auf Leinwand // tuval üzerine yağlı boya'),
      n('potez kistom', 'm', 'potezi kistom', 'brushstroke // der Pinselstrich // fırça darbesi'),
    ],
    s: [
      s('Široki potezi kistom daju slici gotovo skulpturalan izgled.', 'Broad brushstrokes give the painting an almost sculptural look. // Breite Pinselstriche verleihen dem Bild ein fast skulpturales Aussehen. // Geniş fırça darbeleri tabloya neredeyse heykelsi bir görünüm veriyor.', 'potezi kistom'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is special about the painter’s later works? // Was ist das Besondere an den späteren Werken? // Ressamın sonraki eserlerinin özelliği ne?', ['They become darker and almost abstract. // Sie werden dunkler und fast abstrakt. // Daha koyu ve neredeyse soyut hâle geliyor.', 'They are all portraits of the family. // Alles Familienporträts. // Hepsi aile portresi.', 'They are painted on glass. // Auf Glas gemalt. // Cam üzerine yapılmış.'], 0, { i: LISTEN, a: 'Kustosica (izmišljena galerija „Most“): Dobro došli. Ova izložba prikazuje radove izmišljene slikarice Nade Halilović, koju smo stvorili za ovu lekciju. Prva sala je posvećena njenim ranim pejzažima – ulje na platnu, svijetle boje, Neretva u proljeće. Obratite pažnju na široke poteze kistom. U drugoj sali vidimo kasnije radove. Boje postaju tamnije, oblici sve manje prepoznatljivi, gotovo apstraktni. Slikarica je tada, kako je sama pisala, „slikala sjećanje, a ne pejzaž“. Molim vas da ne fotografišete s blicem i da ne dodirujete slike.' }),
      C('listen_select', 'What are visitors asked not to do? // Worum werden Besucher gebeten? // Ziyaretçilerden ne yapmamaları isteniyor?', ['use flash and touch the paintings // Blitz benutzen und Bilder berühren // flaş kullanmak ve tablolara dokunmak', 'talk // sprechen // konuşmak', 'buy paintings // Bilder kaufen // tablo satın almak'], 0, { a: 'Molim vas da ne fotografišete s blicem i da ne dodirujete slike.' }),
      Z('listen_complete', 'Slikarica je, kako je sama pisala, „slikala ___, a ne pejzaž“.', ['sjećanje'], 'The painter, as she wrote herself, “painted memory, not landscape”. // Die Malerin „malte Erinnerung, nicht Landschaft“. // Ressam, kendi yazdığı gibi, “manzarayı değil hatırayı resmetti”.', { a: 'Slikarica je tada, kako je sama pisala, „slikala sjećanje, a ne pejzaž“.' }),
    ],
  },
  5: {
    i: 'At an exhibition: Lejla and Tom disagree about a modern installation. // In einer Ausstellung: Lejla und Tom sind sich über eine Installation uneinig. // Bir sergide: Lejla ve Tom modern bir enstalasyon hakkında anlaşamıyor.',
    r: 'izlozba dirljiv',
    v: [
      n('instalacija', 'f', 'instalacije', 'installation (art) // die Installation // enstalasyon'),
      v('pretenciozan', 'adjective', 'pretentious // prätentiös|anmaßend // iddialı|gösterişçi', { f: { f: 'pretenciozna', n: 'pretenciozno' } }),
    ],
    d: dl('Je li to umjetnost? // Ist das Kunst? // Bu sanat mı?', 'An exhibition of contemporary art in Sarajevo. In the middle of the room: hundreds of old house keys hanging from the ceiling. // Zeitgenössische Kunst in Sarajevo. In der Mitte des Raumes hängen Hunderte alter Hausschlüssel von der Decke. // Saraybosna’da çağdaş sanat sergisi. Odanın ortasında tavandan yüzlerce eski ev anahtarı sarkıyor.', [
      ['Tom', 'Iskreno, ne razumijem. Ključevi koji vise sa plafona – i to je umjetnost?', 'Honestly, I don’t get it. Keys hanging from the ceiling – and that’s art? // Ehrlich, ich verstehe es nicht. Schlüssel, die von der Decke hängen – und das ist Kunst? // Açıkçası anlamıyorum. Tavandan sarkan anahtarlar – bu mu sanat?'],
      ['Lejla', 'Pročitaj opis. Umjetnica je ključeve skupljala od ljudi koji su morali napustiti svoje kuće i nikad se nisu vratili.', 'Read the description. The artist collected the keys from people who had to leave their homes and never returned. // Lies die Beschreibung. Die Künstlerin hat die Schlüssel von Menschen gesammelt, die ihre Häuser verlassen mussten und nie zurückkehrten. // Açıklamayı oku. Sanatçı anahtarları evlerini terk etmek zorunda kalıp hiç dönmeyen insanlardan toplamış.'],
      ['Tom', 'Hm. Tako gledano, to je dirljivo. Ali bez tog opisa, rekao bih da je malo pretenciozno.', 'Hm. Seen that way, it’s moving. But without the description, I’d say it’s a bit pretentious. // Hm. So gesehen ist es ergreifend. Aber ohne die Beschreibung würde ich sagen, es ist etwas prätentiös. // Hmm. Öyle bakınca dokunaklı. Ama açıklama olmasa biraz iddialı derdim.'],
      ['Lejla', 'Možda. Ali stani ispod njih i poslušaj. Kad neko prođe, ključevi zazveckaju – kao da kuće još uvijek nekoga čekaju.', 'Maybe. But stand under them and listen. When someone walks past, the keys jingle – as if the houses were still waiting for someone. // Vielleicht. Aber stell dich darunter und hör zu. Wenn jemand vorbeigeht, klirren die Schlüssel – als ob die Häuser noch auf jemanden warten. // Belki. Ama altlarında dur ve dinle. Biri geçince anahtarlar şıngırdıyor – sanki evler hâlâ birini bekliyormuş gibi.'],
      ['Tom', '… Ok, to me je dirnulo. Nisam očekivao da će me nekoliko stotina ključeva ostaviti bez riječi.', '… OK, that got to me. I didn’t expect a few hundred keys to leave me speechless. // … Okay, das hat mich berührt. Ich hätte nicht gedacht, dass mich ein paar hundert Schlüssel sprachlos machen. // … Tamam, bu beni etkiledi. Birkaç yüz anahtarın beni böyle suskun bırakacağını beklemiyordum.'],
      ['Lejla', 'To je, po meni, dobra umjetnost: ne moraš je odmah razumjeti, ali te ne pušta.', 'That, in my view, is good art: you don’t have to understand it straight away, but it doesn’t let you go. // Das ist für mich gute Kunst: Man muss sie nicht sofort verstehen, aber sie lässt einen nicht los. // Bence iyi sanat budur: hemen anlaman gerekmez ama seni bırakmaz.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What does Tom think at first? // Was denkt Tom zuerst? // Tom başta ne düşünüyor?', ['that the installation is pretentious // dass die Installation prätentiös ist // enstalasyonun iddialı olduğunu', 'that it is beautiful // dass sie schön ist // güzel olduğunu', 'that it is too expensive // dass sie zu teuer ist // çok pahalı olduğunu'], 0),
      C('speaker_intention', '“Kao da kuće još uvijek nekoga čekaju.” Lejla … // Lejla … // Lejla …', ['interprets the meaning of the work // deutet das Werk // eserin anlamını yorumluyor', 'describes the price // beschreibt den Preis // fiyatı anlatıyor', 'complains about noise // beschwert sich über Lärm // gürültüden şikâyet ediyor'], 0),
      C('appropriate_response', RESP('Meni se ova slika uopće ne sviđa.'), ['Razumijem. A šta te konkretno smeta – boje, kompozicija?', 'Onda nemaš ukusa.', 'Slika košta mnogo.'], 0),
    ],
  },
  6: {
    i: 'Describing a picture: u prvom planu, u pozadini, odiše mirom. // Ein Bild beschreiben: u prvom planu, u pozadini, odiše mirom. // Bir resmi betimlemek: u prvom planu, u pozadini, odiše mirom.',
    r: 'pejzaz perspektiva',
    v: [
      v('u prvom planu', 'phrase', 'in the foreground // im Vordergrund // ön planda'),
      v('u pozadini', 'phrase', 'in the background // im Hintergrund // arka planda'),
      vb('odisati', 'odišem,odišu,odisao', 'to radiate|to exude (Bosnian: + Instr) // ausstrahlen // saçmak|yaymak (araç hâli ile)'),
      n('kompozicija', 'f', 'kompozicije', 'composition // die Komposition // kompozisyon'),
    ],
    s: [
      s('U prvom planu je stara česma, a u pozadini se uzdiže minaret.', 'In the foreground is an old fountain, and in the background a minaret rises. // Im Vordergrund ist ein alter Brunnen, im Hintergrund erhebt sich ein Minarett. // Ön planda eski bir çeşme var, arka planda bir minare yükseliyor.', 'U prvom planu'),
      s('Cijela slika odiše mirom i tihom tugom.', 'The whole painting radiates calm and quiet sadness. // Das ganze Bild strahlt Ruhe und stille Traurigkeit aus. // Tablonun tamamı huzur ve sessiz bir hüzün saçıyor.', 'odiše'),
      s('Kompozicija vodi pogled od lijevog donjeg ugla prema svjetlu u sredini.', 'The composition leads the eye from the lower left corner towards the light in the middle. // Die Komposition führt den Blick von der linken unteren Ecke zum Licht in der Mitte. // Kompozisyon bakışı sol alt köşeden ortadaki ışığa doğru götürüyor.', 'Kompozicija'),
    ],
    g: gn('bs-g-descriptive-style', 'Describe in the present tense. Organise space: u prvom planu, u pozadini, u sredini, s lijeve/desne strane, u gornjem/donjem uglu; verbs stoji, leži, visi, uzdiže se, pruža se. Add precise adjectives (material, shape, colour shades: plavkast, zelenkast) and impressions: odiše + Instr (odiše mirom), djeluje + adjective, stvara utisak + Gen, podsjeća na + Acc, kao da + present. // Im Präsens beschreiben; Raum: u prvom planu, u pozadini, s lijeve strane; Verben stoji, visi, uzdiže se; Eindruck: odiše + Instr., djeluje, stvara utisak, podsjeća na, kao da. // Şimdiki zamanla betimleyin; mekân: u prvom planu, u pozadini, s lijeve strane; fiiller stoji, visi, uzdiže se; izlenim: odiše + araç hâli, djeluje, stvara utisak, podsjeća na, kao da.',
      [['S desne strane, u gornjem uglu, kao da se nazire nečije lice.', 'On the right, in the upper corner, a face seems to be faintly visible. // Rechts in der oberen Ecke scheint sich ein Gesicht abzuzeichnen. // Sağda, üst köşede sanki birinin yüzü belli belirsiz görünüyor.']]),
    xa: 'o0 t1',
    x: [
      C('case_selection', 'Slika odiše ___.', ['toplinom', 'toplina', 'topline'], 0),
      K('word_categorization', [['where? // wo? // nerede?', ['u prvom planu', 'u pozadini', 'u gornjem uglu']], ['impression // Eindruck // izlenim', ['odiše mirom', 'djeluje hladno', 'podsjeća na san']]]),
      P('describe_image', { q: 'Describe a painting or photograph you know well (it can be on your phone) for one minute: foreground, background, colours, atmosphere. // Beschreibe ein Bild, das du gut kennst, eine Minute lang. // İyi bildiğiniz bir tabloyu ya da fotoğrafı bir dakika boyunca betimleyin.', m: 'Na fotografiji je Stari most u Mostaru, snimljen u zoru. U prvom planu je Neretva, zelenkasta i mirna. U sredini se uzdiže most, a s obje strane su kamene kuće. U pozadini se vide planine, još u magli. Boje su blijede, gotovo pastelne, pa cijela fotografija odiše tišinom. Kao da grad još spava.' }, { rubric: ['task', 'vocabulary', 'grammar'] }),
    ],
  },
  7: {
    i: 'Vijećnica: from city hall to national library – and back. // Vijećnica: vom Rathaus zur Nationalbibliothek – und zurück. // Vijećnica: belediye binasından ulusal kütüphaneye – ve geri.',
    r: 'izgorjeti',
    v: [
      n('fond', 'm', 'fondovi', 'collection|holdings (of a library) // der Bestand // koleksiyon|fon', { id: 'fond-library' }),
    ],
    c: 'The Sarajevo City Hall, known as Vijećnica, was built at the end of the 19th century during Austro-Hungarian rule, in the neo-Moorish style, on the bank of the Miljacka at the edge of Baščaršija. It first served as the city hall; later, in socialist Yugoslavia, it became the National and University Library of Bosnia and Herzegovina. In August 1992, during the siege of Sarajevo, the building was shelled and set on fire, and a large part of its collection – books, manuscripts and periodicals – was destroyed. Many people consider this one of the most painful cultural losses of the war. After years of reconstruction, Vijećnica reopened in 2014; today it hosts the city council, a museum, concerts and exhibitions, and part of the library. (Dates and details to be checked by a reviewer.) // Die Vijećnica (Rathaus) wurde Ende des 19. Jahrhunderts unter österreichisch-ungarischer Herrschaft im neomaurischen Stil am Ufer der Miljacka erbaut. Zuerst Rathaus, wurde sie im sozialistischen Jugoslawien zur National- und Universitätsbibliothek. Im August 1992, während der Belagerung, wurde das Gebäude beschossen und in Brand gesetzt; ein großer Teil der Bestände wurde zerstört. Viele halten dies für einen der schmerzlichsten kulturellen Verluste des Krieges. Nach jahrelanger Restaurierung wurde die Vijećnica 2014 wiedereröffnet; heute beherbergt sie den Stadtrat, ein Museum, Konzerte und Ausstellungen. (Noch zu prüfen.) // Saraybosna Belediye Binası (Vijećnica), 19. yüzyılın sonunda Avusturya-Macaristan yönetimi döneminde neo-Mağribi üslupta, Miljacka kıyısında inşa edildi. Önce belediye binası olarak kullanıldı; sosyalist Yugoslavya’da Bosna-Hersek Ulusal ve Üniversite Kütüphanesi oldu. Ağustos 1992’de, kuşatma sırasında bina bombalandı ve yakıldı; koleksiyonunun büyük bölümü yok oldu. Birçok kişi bunu savaşın en acı kültürel kayıplarından biri olarak görür. Yıllar süren restorasyondan sonra Vijećnica 2014’te yeniden açıldı; bugün belediye meclisine, bir müzeye, konserlere ve sergilere ev sahipliği yapıyor. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('U požaru je izgorio veliki dio bibliotečkog fonda.', 'A large part of the library’s holdings burned in the fire. // Bei dem Brand verbrannte ein großer Teil des Bibliotheksbestands. // Yangında kütüphane koleksiyonunun büyük bir kısmı yandı.', 'izgorio'),
      s('Obnovljena Vijećnica danas je mjesto koncerata i izložbi.', 'The restored Vijećnica is today a venue for concerts and exhibitions. // Die restaurierte Vijećnica ist heute ein Ort für Konzerte und Ausstellungen. // Restore edilen Vijećnica bugün konser ve sergi mekânıdır.', 'Obnovljena'),
    ],
    xa: 'r0 t1',
    x: [
      O('sentence_ordering', 'Put the history of Vijećnica in order. // Ordne die Geschichte der Vijećnica. // Vijećnica’nın tarihini sıralayın.', 'Izgrađena je kao gradska vijećnica u austrougarskom periodu. || Postala je Nacionalna i univerzitetska biblioteka. || Izgorjela je u augustu 1992. || Ponovo je otvorena 2014. nakon obnove.'),
      C('true_false', 'Vijećnica was built in the Ottoman period. // Die Vijećnica wurde in osmanischer Zeit gebaut. // Vijećnica Osmanlı döneminde inşa edildi.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  8: {
    i: 'Describe a building you know well. // Beschreibe ein Gebäude, das du gut kennst. // İyi bildiğiniz bir binayı betimleyin.',
    v: [
      vb('uzdizati se', 'uzdižem se,uzdižu se,uzdizao se', 'to rise (above) // sich erheben // yükselmek'),
    ],
    s: [
      s('Iznad krovova stare čaršije uzdiže se sahat-kula.', 'Above the roofs of the old bazaar rises the clock tower. // Über den Dächern des alten Basars erhebt sich der Uhrturm. // Eski çarşının çatılarının üzerinde saat kulesi yükseliyor.', 'uzdiže se'),
    ],
    xa: 't0',
    x: [
      W('description', 'Describe a building from your town or from BiH (150–190 words): location, history in one or two sentences (only facts you are sure of), style, materials, details of the facade, interior, atmosphere, your personal impression. Use derived adjectives and the descriptive present. // Beschreibe ein Gebäude (150–190 Wörter): Lage, kurze Geschichte (nur sichere Fakten), Stil, Materialien, Fassade, Inneres, Atmosphäre, Eindruck. // Bir binayı betimleyin (150–190 kelime): konum, kısa tarih (sadece emin olduğunuz bilgiler), üslup, malzemeler, cephe, iç mekân, atmosfer, izleniminiz.', 150, 190,
        'Kuća mojih djedova u Počitelju\n\nU podnožju kamenog brda, iznad zelene Neretve, stoji kuća u kojoj je odrastao moj djed. Ne znam tačno kada je izgrađena, ali porodica kaže da je stara barem dvjesto godina.\n\nKuća je tipična za ovaj kraj: prizemlje je od debelog kamena, a sprat je nekada bio drveni, s izbačenim doksatom koji gleda na rijeku. Krov je pokriven kamenim pločama, sivim i neravnim, pa iz daljine djeluje kao da je kuća izrasla iz same stijene.\n\nU avliju se ulazi kroz nisku drvenu kapiju. U sredini avlije stoji stara česma, a u uglu raste smokva čije grane prave hlad cijelo ljeto. Unutra su sobe male, s niskim plafonima i drvenim ugrađenim ormarima. Najljepši je, po meni, prozor na spratu: kroz njegovu rešetku svjetlo pada u tankim prugama po podu.\n\nKuća danas odiše tišinom, ali kad se ljeti okupi cijela porodica, ponovo oživi. Za mene to nije samo zgrada, nego mjesto sjećanja.',
        ck2('Clear spatial order (outside → inside). // Klare räumliche Ordnung. // Net bir mekânsal düzen (dıştan içe).', 'I used derived adjectives (kameni, drveni …). // Abgeleitete Adjektive. // Türetilmiş sıfatlar kullandım.', 'facts', 'len'), { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      I('write_word', 'Adjective from “kamen” (feminine, nominative): … ploča // Adjektiv von „kamen“ (fem.): // “kamen”den sıfat (dişil):', 'kamena'),
    ],
  },
  9: {
    i: 'Interpret a painting: what do you see, what does it mean to you? // Ein Gemälde deuten. // Bir tabloyu yorumlayın.',
    v: [
      vb('tumačiti', 'tumačim,tumače,tumačio', 'to interpret // deuten|auslegen // yorumlamak'),
    ],
    s: [
      s('Ovu sliku svako može tumačiti na svoj način.', 'Everyone can interpret this painting in their own way. // Jeder kann dieses Bild auf seine Weise deuten. // Bu tabloyu herkes kendi tarzında yorumlayabilir.', 'tumačiti'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Choose a painting you like (any artist, any country). In 2 minutes: describe it (foreground/background, colours, composition), then interpret it (atmosphere, possible meaning) and say why it speaks to you. Use hedging (čini mi se, kao da, rekao/rekla bih). // Wähle ein Gemälde und beschreibe und deute es in 2 Minuten. Nutze Abschwächungen. // Sevdiğiniz bir tabloyu seçin; 2 dakikada betimleyin ve yorumlayın. Yumuşatma ifadeleri kullanın.', m: 'Izabrala sam sliku „Zvjezdana noć“ Vincenta van Gogha. U prvom planu, s lijeve strane, uzdiže se tamni čempres, sličan plamenu. U pozadini je malo selo s crkvom, mirno i tiho. Ali nebo je sve osim mirnog: zvijezde i mjesec kao da se vrte u velikim spiralama, a potezi kistom su debeli i nemirni. Čini mi se da slika pokazuje dva svijeta – mirno selo i uzbuđen, gotovo uznemiren um slikara. Rekla bih da me upravo taj kontrast privlači: slika odiše i ljepotom i nemirom u isto vrijeme.' }, { rubric: ['task', 'structure', 'vocabulary', 'coherence'] }),
      R('free_conversation', 'You and a friend look at a modern sculpture in a park. He thinks it is ugly. Discuss. // Du und ein Freund betrachtet eine moderne Skulptur im Park. Er findet sie hässlich. // Bir arkadaşınızla parkta modern bir heykele bakıyorsunuz. O çirkin buluyor.', [
        ['Haris', 'Ko je ovo postavio ovdje? Izgleda kao zahrđali komad lima.', 'Who put this here? It looks like a rusty piece of sheet metal. // Wer hat das hier aufgestellt? Sieht aus wie ein rostiges Stück Blech. // Bunu buraya kim koydu? Paslı bir sac parçası gibi görünüyor.'],
        ['Ti', '…', true],
        ['Haris', 'Dobro, ali zašto bi grad trošio novac na to?', 'OK, but why would the city spend money on that? // Gut, aber warum sollte die Stadt Geld dafür ausgeben? // Tamam ama belediye neden buna para harcasın?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Review: architecture, derived adjectives, describing pictures. // Wiederholung: Architektur, abgeleitete Adjektive, Bildbeschreibung. // Tekrar: mimari, türetilmiş sıfatlar, resim betimleme.',
    r: '*', xm: 6,
    s: [
      s('U pozadini slike vidi se drvena kuća s kamenim krovom.', 'In the background of the picture you can see a wooden house with a stone roof. // Im Hintergrund des Bildes sieht man ein Holzhaus mit Steindach. // Resmin arka planında taş çatılı ahşap bir ev görülüyor.', 'U pozadini'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Zgrada Vijećnice izgrađena je u ___ stilu.', ['pseudomaurskom', 'staklenom', 'drvenom'], 0),
      Z('affix_exercise', 'Na trgu je mermer___ česma.', ['na'], 'There is a marble fountain in the square. // Auf dem Platz steht ein Marmorbrunnen. // Meydanda mermer bir çeşme var.'),
      C('antonym_selection', 'u prvom planu', ['u pozadini', 'u sredini', 's lijeve strane'], 0, { i: I2.ant }),
      C('listen_select', 'What does the guide ask the group to look at? // Worauf soll die Gruppe schauen? // Rehber gruptan neye bakmasını istiyor?', ['the decorations on the facade // die Verzierungen an der Fassade // cephedeki süslemelere', 'the river // den Fluss // nehre', 'the café // das Café // kafeye'], 0, { i: LISTEN, a: 'Pogledajte sada fasadu: šareni ornamenti, lukovi iznad prozora i mali balkoni – sve je to tipično za pseudomaurski stil.' }),
      C('appropriate_response', RESP('Kako bi opisao Sarajevo jednom rečenicom?'), ['Grad u kojem se na jednoj ulici sreću Istok i Zapad.', 'Sarajevo je pet.', 'Ne znam šta je Sarajevo.'], 0),
      P('pronunciation', { t: 'Pseudomaurska fasada Vijećnice odiše ljepotom i tugom.' }, { i: I2.pron }),
    ],
  },
};
