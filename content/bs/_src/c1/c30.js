// C1 c30 Kulturno naslijeđe – Architecture and heritage: passive with biti, technical description. Real facts listed in REVIEW_NOTES; conservator and project are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Heritage vocabulary: conservation, restoration, authenticity, national monument. // Wortschatz Kulturerbe. // Kültürel miras kelimeleri.',
    r: 'spomenik obnova rekonstrukcija svod stecak fasada urbanizam',
    v: [
      n('kulturno naslijeđe', 'n', null, 'cultural heritage // das Kulturerbe // kültürel miras'),
      n('graditeljsko naslijeđe', 'n', null, 'architectural heritage // das bauliche Erbe // mimari miras'),
      n('nematerijalno naslijeđe', 'n', null, 'intangible heritage // das immaterielle Erbe // somut olmayan miras'),
      n('restauracija', 'f', null, 'restoration // die Restaurierung // restorasyon'),
      n('konzervacija', 'f', null, 'conservation // die Konservierung // koruma|konservasyon'),
      n('konzervator', 'm', 'konzervatori', 'conservator // der Konservator|Restaurator // koruma uzmanı', { n: 'f. konzervatorica. // f. konzervatorica. // Kadın: konzervatorica.' }),
      n('autentičnost', 'f', null, 'authenticity // die Authentizität // özgünlük'),
      n('nacionalni spomenik', 'm', 'nacionalni spomenici', 'national monument // das Nationaldenkmal // ulusal anıt'),
      n('klesar', 'm', 'klesari', 'stonemason // der Steinmetz // taş ustası'),
      n('lokalitet', 'm', 'lokaliteti', 'site (archaeological, heritage) // die Stätte|Fundstelle // ören yeri|alan'),
      n('rušenje', 'n', null, 'demolition|destruction // der Abriss|die Zerstörung // yıkım'),
    ],
    s: [
      s('Restauracija čuva ono što postoji, a rekonstrukcija ponovo gradi ono što je nestalo.', 'Restoration preserves what exists; reconstruction rebuilds what has disappeared. // Restaurierung bewahrt … Rekonstruktion baut neu. // Restorasyon var olanı korur, rekonstrüksiyon yok olanı yeniden inşa eder.', 'Restauracija čuva'),
      s('Stara zgrada proglašena je nacionalnim spomenikom i ne smije se rušiti.', 'The old building has been declared a national monument and must not be demolished. // … zum Nationaldenkmal erklärt … // Eski bina ulusal anıt ilan edildi ve yıkılamaz.', 'proglašena je nacionalnim spomenikom'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['konzervacija', 'zaštita postojećeg stanja od daljeg propadanja'], ['restauracija', 'vraćanje oštećenog objekta u prvobitni izgled'], ['rekonstrukcija', 'ponovna izgradnja nestalog objekta'], ['autentičnost', 'izvornost materijala, oblika i tehnike']], { i: I3.def }),
      K('word_categorization', [['tangible // materiell // somut', ['most', 'stećak', 'fasada']], ['intangible // immateriell // somut olmayan', ['sevdalinka', 'zanat', 'običaj']]]),
      C('vocabulary_in_context', 'Majstor koji ručno obrađuje kamen zove se ___.', ['klesar', 'konzervator', 'investitor'], 0),
      C('synonym_selection', 'autentičnost ≈ ?', ['izvornost', 'obnova', 'rušenje'], 0, { i: I3.syn }),
    ],
  },
  2: {
    i: 'Read a feature about the reconstruction of Stari most in Mostar. // Lies über den Wiederaufbau der Alten Brücke. // Stari Most’un yeniden inşası üzerine bir yazı okuyun.',
    v: [
      n('tenelija', 'f', null, 'tenelija (local limestone used in Mostar) // Tenelija (lokaler Kalkstein) // tenelija (Mostar’a özgü kireçtaşı)'),
      v('izvaditi iz rijeke', 'phrase', 'to retrieve from the river // aus dem Fluss bergen // nehirden çıkarmak'),
    ],
    rd: rd2('Most koji je sagrađen dva puta', 'article',
      'Stari most u Mostaru sagrađen je u šesnaestom stoljeću, u osmanskom periodu, a radovi su, prema historijskim izvorima, završeni 1566. godine. Graditelj se u izvorima navodi kao Mimar Hajrudin. Elegantan kameni luk nad Neretvom stoljećima je bio simbol grada, a samo ime Mostar vezuje se za mostare – čuvare mosta.\n\nTokom rata most je srušen u novembru 1993. godine. Za mnoge stanovnike, ali i ljude širom svijeta, taj trenutak postao je simbol razaranja kulturnog naslijeđa u ratu. Nakon rata pokrenut je projekat obnove uz međunarodnu podršku i stručni nadzor, a obnovljeni most svečano je otvoren 2004. godine.\n\nObnova nije bila samo građevinski, nego i naučni poduhvat. Cilj je bio da most bude što vjerniji originalu, pa su proučavani stari crteži, fotografije i opisi. Dio kamenih blokova izvađen je iz rijeke, a za nove dijelove korištena je tenelija, lokalni kamen od kojeg je most izvorno građen. Klesari su obučavani u tradicionalnim tehnikama obrade, kako bi se izbjegla „moderna“ rješenja koja bi narušila autentičnost.\n\nNeki kritičari postavljali su pitanje može li rekonstruisani objekat uopće biti autentičan. Drugi su odgovarali da autentičnost ne leži samo u kamenu, nego i u znanju, tehnikama i značenju koje zajednica pripisuje mostu. Godine 2005. područje Starog mosta u starom gradu Mostaru upisano je na UNESCO-ovu Listu svjetske baštine – i to upravo kao primjer obnove i saradnje.',
      [['luk', 'arch // der Bogen // kemer'], ['razaranje', 'destruction // die Zerstörung // tahribat'], ['poduhvat', 'undertaking // das Unterfangen // girişim'], ['narušiti', 'to impair|violate // beeinträchtigen // bozmak'], ['pripisivati', 'to attribute // zuschreiben // atfetmek']],
      [
        qi('Šta je glavna tema teksta?', ['izgradnja, rušenje i obnova Starog mosta te pitanje autentičnosti', 'historija rijeke Neretve', 'turizam u Mostaru danas'], 0),
        qs('Kada je obnovljeni most otvoren?', ['2004. godine', '1566. godine', '1993. godine'], 0),
        qm('Zašto su klesari obučavani u tradicionalnim tehnikama?', ['da se sačuva autentičnost', 'da posao traje kraće', 'jer nije bilo mašina'], 0),
        qt('Prema tekstu, za nove dijelove mosta korišten je uvozni mramor.', 1),
        qv('„Poduhvat“ u tekstu znači …', ['veliki, zahtjevan posao', 'mali popravak', 'svečanost'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'izgradnja i simbolika'], ['2. pasus', 'rušenje i obnova'], ['3. pasus', 'metode obnove'], ['4. pasus', 'rasprava o autentičnosti']], { i: I3.head }),
      C('long_reading', 'How do defenders of the reconstruction understand authenticity? // Wie verstehen die Befürworter Authentizität? // Savunucular özgünlüğü nasıl anlıyor?', ['as also lying in knowledge, techniques and meaning, not only in stone // auch in Wissen, Techniken, Bedeutung // sadece taşta değil, bilgide, teknikte ve anlamda da', 'only in original stones // nur originale Steine // sadece özgün taşlarda', 'as irrelevant // irrelevant // önemsiz olarak'], 0),
    ],
  },
  3: {
    i: 'The passive with biti in heritage texts: sagrađen je, obnovljen je, upisan je, bit će zaštićen. // Passiv mit biti. // biti ile edilgen çatı.',
    v: [
      v('upisati na listu', 'phrase', 'to inscribe on a list // in eine Liste eintragen // listeye kaydetmek'),
      v('proglasiti', 'verb', 'to declare|proclaim // erklären|ausrufen // ilan etmek'),
    ],
    s: [
      s('Džamija je sagrađena u šesnaestom stoljeću, a obnovljena nakon rata.', 'The mosque was built in the sixteenth century and restored after the war. // Die Moschee wurde … erbaut und … renoviert. // Cami on altıncı yüzyılda yapıldı ve savaştan sonra yenilendi.', 'sagrađena'),
      s('Lokalitet će biti zaštićen čim bude proglašen nacionalnim spomenikom.', 'The site will be protected as soon as it is declared a national monument. // Die Stätte wird geschützt, sobald … // Alan ulusal anıt ilan edilir edilmez koruma altına alınacak.', 'će biti zaštićen'),
    ],
    g: gn('bs-g-passive-biti', 'In heritage, history and technical texts the biti-passive (biti + passive participle, agreeing in gender and number) is preferred when the action and its result matter more than the agent: Most je sagrađen 1566. Crkva je obnovljena. Stećci su upisani na listu. Tenses: present result (je obnovljen), past process (bio je oštećen), future (bit će zaštićen), future II in subordinate clauses (kad bude proglašen). The agent, if needed, is added with od strane (formal, use sparingly) or better rephrased (prema projektu arhitekte …). Contrast with the se-passive for general, repeated processes: Kamen se kleše ručno. // Im Denkmal- und Technikstil: biti-Passiv (Partizip kongruiert): je sagrađen, bit će zaštićen, kad bude proglašen; Agens mit od strane (sparsam); se-Passiv für allgemeine Prozesse (Kamen se kleše ručno). // Miras ve teknik metinlerde biti + edilgen ortaç (cinsiyet/sayı uyumlu): je sagrađen, bit će zaštićen, kad bude proglašen; eden od strane ile (az kullanın); genel süreçler için se-edilgen (Kamen se kleše ručno).',
      [['Stećci su upisani na Listu svjetske baštine 2016. godine.', 'The stećci were inscribed on the World Heritage List in 2016. // Die Stećci wurden 2016 eingetragen. // Stećci 2016’da Dünya Mirası Listesi’ne kaydedildi.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Passive: “Majstori su sagradili most u šesnaestom stoljeću.” // Passiv. // Edilgen.', 'Most je sagrađen u šesnaestom stoljeću.|Most je sagrađen u 16. stoljeću.'),
      Z('multiple_blanks', 'Kuća je ___ (oštetiti) u požaru, a fasada će biti ___ (obnoviti) do jeseni.', ['oštećena :: oštećena,oštećen,oštećeno', 'obnovljena :: obnovljena,obnovljen,obnovljeno'], 'The house was damaged in a fire, and the façade will be restored by autumn. // … beschädigt … renoviert … // Ev yangında hasar gördü, cephe sonbahara kadar yenilenecek.'),
      C('correct_sentence_selection', 'Which agreement is correct? // Welche Kongruenz stimmt? // Hangi uyum doğru?', ['Stari grad je upisan na listu, a tvrđava je obnovljena.', 'Stari grad je upisana na listu, a tvrđava je obnovljen.', 'Stari grad su upisani na listu, a tvrđava je obnovljeno.'], 0),
      Z('verb_conjugation', 'Kad lokalitet ___ proglašen spomenikom, gradnja će biti zabranjena.', ['bude :: bude,je,bi'], 'When the site is declared a monument, construction will be prohibited. // Sobald … erklärt ist … // Alan anıt ilan edildiğinde inşaat yasaklanacak.'),
    ],
  },
  4: {
    i: 'Listen to an invented conservator. // Hör eine erfundene Restauratorin. // Uydurma bir koruma uzmanını dinleyin.',
    v: [
      n('vlaga', 'f', null, 'damp|moisture // die Feuchtigkeit // nem'),
      v('reverzibilan', 'adjective', 'reversible // reversibel // geri alınabilir', { f: { f: 'reverzibilna', n: 'reverzibilno' }, reg: 'technical' }),
    ],
    s: [
      s('Svaki zahvat mora biti reverzibilan, da ga buduće generacije mogu ukloniti.', 'Every intervention must be reversible so that future generations can remove it. // Jeder Eingriff muss reversibel sein … // Her müdahale geri alınabilir olmalı ki gelecek kuşaklar onu kaldırabilsin.', 'reverzibilan'),
    ],
    xa: 'd0 t0',
    x: [
      C('extended_listening', 'What is the conservator’s first principle? // Erstes Prinzip? // İlk ilke ne?', ['intervene as little as possible and only reversibly // so wenig wie möglich und reversibel // olabildiğince az ve geri alınabilir müdahale', 'make the building look new // neu aussehen lassen // binayı yeni gibi göstermek', 'use the cheapest materials // billigste Materialien // en ucuz malzemeyi kullanmak'], 0, { i: LISTEN, a: 'Ovo je izmišljen razgovor s izmišljenom konzervatoricom. – Ljudi misle da je naš posao da stvari učinimo ponovo lijepim i novim. Zapravo je obrnuto: prvo pravilo je intervenisati što manje. Svaki zahvat mora biti reverzibilan, da ga buduće generacije, koje će možda imati bolje metode, mogu ukloniti. Drugo, ono što dodamo mora se razlikovati od originala kad se pogleda izbliza, da niko ne bi bio prevaren. Najveći neprijatelj starih kuća nije vrijeme, nego vlaga – i, nažalost, loši popravci: beton na kamenom zidu, plastični prozori na fasadi iz devetnaestog stoljeća.' }),
      M('listen_match', [['prvo pravilo', 'intervenisati što manje'], ['reverzibilnost', 'buduće generacije mogu ukloniti zahvat'], ['dodani dijelovi', 'razlikuju se izbliza'], ['najveći neprijatelj', 'vlaga i loši popravci']], { i: LISTEN, a: 'Prvo pravilo: intervenisati što manje. Svaki zahvat mora biti reverzibilan. Dodani dijelovi razlikuju se izbliza. Najveći neprijatelj je vlaga – i loši popravci.' }),
      C('speaker_intention', 'Why does she say “Zapravo je obrnuto”? // Warum „eigentlich umgekehrt“? // Neden “aslında tersi” diyor?', ['to correct a common misconception about conservation // ein Missverständnis korrigieren // yaygın bir yanlış anlamayı düzeltmek için', 'to disagree with her colleague // Kollegin widersprechen // meslektaşına itiraz etmek için', 'to tell a joke // Witz // şaka yapmak için'], 0, { a: 'Ljudi misle da je naš posao da stvari učinimo ponovo lijepim i novim. Zapravo je obrnuto.' }),
      I('listen_type', I3.listen, 'Najveći neprijatelj starih kuća nije vrijeme, nego vlaga.', { a: 'Najveći neprijatelj starih kuća nije vrijeme, nego vlaga.' }),
    ],
  },
  5: {
    i: 'Technical description of a building: dimensions, materials, structure; se-passive for processes. // Technische Beschreibung. // Teknik betimleme.',
    v: [
      n('raspon', 'm', null, 'span // die Spannweite // açıklık (köprü)'),
      v('izveden od', 'phrase', 'made of|executed in (material) // ausgeführt aus // … ile yapılmış', { reg: 'technical' }),
      n('osnova', 'f', null, 'ground plan|floor plan // der Grundriss // zemin planı', { id: 'osnova-plan' }),
    ],
    s: [
      s('Luk je izveden od klesanih kamenih blokova povezanih metalnim sponama.', 'The arch is made of dressed stone blocks joined by metal clamps. // Der Bogen ist aus behauenen Steinblöcken … // Kemer, metal kenetlerle birbirine bağlanmış yontma taş bloklardan yapılmıştır.', 'izveden od'),
      s('Kuća ima pravougaonu osnovu, a krov je pokriven kamenim pločama.', 'The house has a rectangular ground plan and the roof is covered with stone slabs. // Rechteckiger Grundriss, Dach mit Steinplatten. // Evin dikdörtgen bir planı var ve çatısı taş levhalarla örtülü.', 'pravougaonu osnovu'),
    ],
    g: gn('bs-g-descriptive-style', 'Technical description is impersonal and precise: passive participles for states (krov je pokriven, zid je ožbukan), se-passive for processes (kamen se kleše, blokovi se povezuju), existential and nominal constructions (Objekat ima pravougaonu osnovu; Riječ je o jednokatnici), measurements with exact units (raspon luka, visina, širina), ordered spatial description (od temelja prema krovu, izvana prema unutra), and technical vocabulary instead of evaluative adjectives (lijep, divan are avoided). // Technische Beschreibung: unpersönlich, präzise; Partizipien für Zustände, se-Passiv für Prozesse, Nominalkonstruktionen, genaue Maßangaben, geordnete räumliche Abfolge, Fachwörter statt Wertungen. // Teknik betimleme: kişisiz ve kesin; durumlar için edilgen ortaç, süreçler için se-edilgen, isim yapıları, kesin ölçüler, düzenli mekânsal sıra, değer yargısı yerine terimler.',
      [['Zidovi su izvedeni od lomljenog kamena, a unutrašnjost je ožbukana krečom.', 'The walls are made of rubble stone and the interior is plastered with lime. // Wände aus Bruchstein, innen mit Kalk verputzt. // Duvarlar moloz taştan yapılmış, iç kısım kireçle sıvanmıştır.']]),
    xa: 'o0 t1',
    x: [
      O('sentence_ordering', 'Order the technical description from the foundations up: // Ordne von unten nach oben. // Temelden yukarı sıralayın.', 'Objekat je položen na kamene temelje. || Zidovi prizemlja izvedeni su od lomljenog kamena. || Sprat je izveden u drvenoj konstrukciji ispunjenoj ćerpičem. || Krov je četverovodan i pokriven kamenim pločama.'),
      C('correct_sentence_selection', 'Which sentence suits a technical report? // Was passt in einen technischen Bericht? // Teknik rapora hangisi uyar?', ['Raspon luka iznosi približno dvadeset osam metara.', 'Luk je predivan i ogroman.', 'Most mi se jako sviđa.'], 0),
      I('sentence_transformation', 'Se-passive for the process: “Majstori kleše kamen ručno.” → // se-Passiv. // se-edilgen.', 'Kamen se kleše ručno.'),
      Z('fill_blank', 'Krov je ___ kamenim pločama.', ['pokriven :: pokriven,pokrivena,pokrivao'], 'The roof is covered with stone slabs. // Das Dach ist mit Steinplatten gedeckt. // Çatı taş levhalarla örtülü.'),
    ],
  },
  6: {
    i: 'Heritage or development? A public hearing about a hotel next to an old quarter (invented). // Erbe oder Entwicklung? Öffentliche Anhörung (erfunden). // Miras mı, kalkınma mı?',
    v: [
      n('javna rasprava', 'f', 'javne rasprave', 'public hearing|consultation // die öffentliche Anhörung // kamuoyu toplantısı', { id: 'javna-rasprava-c1' }),
      n('zaštitna zona', 'f', 'zaštitne zone', 'protected (buffer) zone // die Schutzzone // koruma alanı'),
    ],
    d: dl('Hotel ili čaršija? // Hotel oder Altstadt? // Otel mi çarşı mı?', 'A public hearing in an invented town; all names and plans are invented. // Erfundene Stadt. // Uydurma bir kasabada kamuoyu toplantısı.', [
      ['Predsjedavajuća', 'Otvaram javnu raspravu o planu izgradnje hotela uz zaštitnu zonu stare čaršije. Riječ ima investitor.', 'I open the public hearing on the plan to build a hotel next to the protected zone of the old bazaar. The investor has the floor. // Ich eröffne die Anhörung … // Eski çarşının koruma alanının yanına otel yapılması planı hakkındaki toplantıyı açıyorum. Söz yatırımcıda.'],
      ['Investitor', 'Hotel donosi radna mjesta i turiste. Visina je usklađena s propisima, a fasada će biti obložena kamenom.', 'The hotel brings jobs and tourists. The height complies with regulations and the façade will be clad in stone. // Arbeitsplätze, Touristen; Höhe vorschriftsgemäß … // Otel iş ve turist getiriyor. Yükseklik yönetmeliklere uygun, cephe taşla kaplanacak.'],
      ['Arhitektica', 'Kamen na fasadi ne mijenja činjenicu da će zgrada od šest spratova zakloniti vidik na munare i krovove. Zaštita nije samo objekat, nego i njegov ambijent.', 'Stone on the façade doesn’t change the fact that a six-storey building will block the view of the minarets and roofs. Protection isn’t only the object but also its setting. // Ein sechsstöckiges Gebäude verdeckt die Sicht … Schutz umfasst auch das Umfeld. // Cephedeki taş, altı katlı bir binanın minarelerin ve çatıların manzarasını kapatacağı gerçeğini değiştirmiyor. Koruma sadece yapı değil, çevresidir de.'],
      ['Stanovnik', 'Ja živim u čaršiji. Volim je, ali moj sin nema posla i misli o odlasku. Ne može se živjeti samo od ljepote.', 'I live in the bazaar quarter. I love it, but my son has no job and is thinking of leaving. You can’t live on beauty alone. // Mein Sohn hat keine Arbeit … Von Schönheit allein kann man nicht leben. // Çarşıda yaşıyorum. Onu seviyorum ama oğlumun işi yok ve gitmeyi düşünüyor. Sadece güzellikle yaşanmaz.'],
      ['Predsjedavajuća', 'Čujem dva legitimna interesa. Da li bi niža zgrada, sa manje soba, mogla zadovoljiti oba?', 'I hear two legitimate interests. Could a lower building with fewer rooms satisfy both? // Zwei legitime Interessen … ein niedrigeres Gebäude? // İki meşru çıkar duyuyorum. Daha az odalı, daha alçak bir bina ikisini de karşılayabilir mi?'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is the architect’s main objection? // Hauptargument der Architektin? // Mimarın temel itirazı?', ['the building would block the view and harm the setting // Sicht und Umfeld // bina manzarayı kapatıp çevreye zarar verir', 'the façade is not stone // keine Steinfassade // cephe taş değil', 'there are too few jobs // zu wenig Jobs // iş az'], 0),
      C('mc_comprehension', 'Stanovnik: “Ne može se živjeti samo od ljepote.” – What does he imply? // Was impliziert er? // Ne ima ediyor?', ['economic needs must also count // wirtschaftliche Bedürfnisse zählen auch // ekonomik ihtiyaçlar da önemli', 'the bazaar is ugly // hässlich // çarşı çirkin', 'he wants to sell his house // Haus verkaufen // evini satmak istiyor'], 0, { i: I3.imp }),
      R('roleplay', 'You represent a heritage NGO at the hearing. Acknowledge the economic argument, explain why the setting matters and propose a compromise. // Vertritt eine Denkmalschutz-NGO. // Bir miras derneğini temsil edin.', [
        ['Predsjedavajuća', 'Riječ ima predstavnik udruženja za zaštitu naslijeđa.', 'The representative of the heritage association has the floor. // Das Wort hat … // Söz miras derneğinin temsilcisinde.'],
        ['Ti', '…', true],
        ['Investitor', 'Ako smanjimo hotel, projekat se ne isplati.', 'If we make the hotel smaller, the project won’t pay off. // Dann lohnt es sich nicht. // Oteli küçültürsek proje kârlı olmaz.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: UNESCO World Heritage sites in BiH. // Kultur: UNESCO-Welterbe in BiH. // Kültür: BiH’deki UNESCO alanları.',
    v: [
      n('Lista svjetske baštine', 'f', null, 'World Heritage List // die Welterbeliste // Dünya Mirası Listesi'),
      n('stećci', 'm', null, 'stećci (medieval tombstones, pl.) // Stećci (mittelalterliche Grabsteine) // stećci (Orta Çağ mezar taşları)', { n: 'Plural of stećak. // Plural von stećak. // stećak’ın çoğulu.', id: 'stecci-pl' }),
    ],
    c: 'Among the sites in Bosnia and Herzegovina on UNESCO’s World Heritage List are: the Old Bridge Area of the Old City of Mostar (inscribed 2005), the Mehmed Paša Sokolović Bridge in Višegrad (2007) – a 16th-century Ottoman bridge associated with the architect Mimar Sinan and famous through Ivo Andrić’s novel “Na Drini ćuprija” – and the stećci, medieval tombstones (inscribed 2016 as a transnational site shared with Croatia, Montenegro and Serbia). Bosnia and Herzegovina also has a Commission to Preserve National Monuments, established under the Dayton Peace Agreement, which designates national monuments. (Facts listed for review; the list here is not necessarily complete.) // Zu den Stätten in BiH auf der UNESCO-Welterbeliste gehören: das Gebiet der Alten Brücke in der Altstadt von Mostar (2005), die Mehmed-Paša-Sokolović-Brücke in Višegrad (2007) – eine osmanische Brücke aus dem 16. Jh., mit Mimar Sinan verbunden und bekannt durch Ivo Andrićs Roman „Die Brücke über die Drina“ – und die Stećci, mittelalterliche Grabsteine (2016, transnational mit Kroatien, Montenegro und Serbien). BiH hat zudem eine Kommission zur Erhaltung der Nationaldenkmäler, gegründet nach dem Dayton-Abkommen. (Zur Prüfung; nicht unbedingt vollständig.) // BiH’deki UNESCO Dünya Mirası Listesi’nde yer alan alanlar arasında şunlar vardır: Mostar Eski Şehri’ndeki Eski Köprü alanı (2005), Vişegrad’daki Mehmed Paşa Sokolović Köprüsü (2007) – Mimar Sinan ile ilişkilendirilen ve Ivo Andrić’in “Drina Köprüsü” romanıyla ünlenen 16. yüzyıl Osmanlı köprüsü – ve Orta Çağ mezar taşları stećci (2016, Hırvatistan, Karadağ ve Sırbistan ile ortak). BiH’de ayrıca Dayton Barış Anlaşması kapsamında kurulan ve ulusal anıtları belirleyen Ulusal Anıtları Koruma Komisyonu vardır. (Kontrol için; liste tam olmayabilir.)',
    s: [
      s('Most u Višegradu upisan je na Listu svjetske baštine 2007. godine.', 'The bridge in Višegrad was inscribed on the World Heritage List in 2007. // Die Brücke in Višegrad wurde 2007 eingetragen. // Vişegrad’daki köprü 2007’de Dünya Mirası Listesi’ne kaydedildi.', 'upisan je'),
    ],
    xa: 't0 r0',
    x: [
      M('word_matching', [['Stari most, Mostar', '2005'], ['Most Mehmed-paše Sokolovića, Višegrad', '2007'], ['stećci', '2016']], { i: 'Match the site with the year of inscription. // Stätte ↔ Jahr. // Alanı kayıt yılıyla eşleştirin.' }),
      C('specific_information', 'With which countries is the stećci site shared? // Mit welchen Ländern? // Hangi ülkelerle ortak?', ['Croatia, Montenegro, Serbia // Kroatien, Montenegro, Serbien // Hırvatistan, Karadağ, Sırbistan', 'Austria and Hungary // Österreich und Ungarn // Avusturya ve Macaristan', 'Turkey and Greece // Türkei und Griechenland // Türkiye ve Yunanistan'], 0),
      W('open_question', 'Why might a bridge become a symbol for a whole society? Refer to one bridge you know (80–110 words). // Warum wird eine Brücke zum Symbol? // Bir köprü neden toplumun simgesi olur?', 80, 110, 'Most je, možda više od drugih građevina, lako postaje simbol jer doslovno povezuje dvije obale. Kad je Stari most u Mostaru srušen, mnogi su to doživjeli kao napad na samu ideju zajedničkog života, a ne samo na kameni objekat. Njegova obnova zato je imala značenje koje prevazilazi arhitekturu. Ipak, treba biti oprezan: simbol može prikriti stvarne probleme. Most se može obnoviti za nekoliko godina, a povjerenje među ljudima gradi se mnogo sporije. Čini mi se da je zato važno da simbol ne zamijeni svakodnevni rad na povezivanju.', ck3('bal', 'nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write a heritage condition report (250–300 words) on an invented building. // Zustandsbericht über ein erfundenes Gebäude. // Uydurma bir bina için durum raporu.',
    v: [
      n('stanje objekta', 'n', null, 'condition of the building // der Bauzustand // yapının durumu'),
      v('hitna sanacija', 'phrase', 'urgent repair|remediation // die dringende Sanierung // acil onarım'),
    ],
    s: [
      s('Zbog prokišnjavanja krova neophodna je hitna sanacija.', 'Because the roof is leaking, urgent repair is necessary. // Wegen des undichten Daches … // Çatı aktığı için acil onarım gerekli.', 'hitna sanacija'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a condition report (250–300 words) on an invented old house. Sections: identification and short history (invented, marked), description (materials, plan, roof), current condition and damage, recommended measures (passive and se-passive), priority. Avoid evaluative adjectives in the technical sections. // Zustandsbericht (250–300 Wörter). // Durum raporu (250–300 kelime).', 250, 300,
        'Izvještaj o stanju objekta: kuća porodice Hadžić\n(Ovo je izmišljen objekat i izmišljen izvještaj.)\n\n1. Identifikacija i historijat\nKuća se nalazi u starom dijelu izmišljenog grada Vrela. Prema porodičnom predanju, sagrađena je krajem devetnaestog stoljeća. Pisani dokumenti o gradnji nisu pronađeni.\n\n2. Opis\nObjekat ima pravougaonu osnovu i sastoji se od prizemlja i sprata. Zidovi prizemlja izvedeni su od lomljenog kamena, a sprat je izveden u drvenoj konstrukciji ispunjenoj ćerpičem. Krov je četverovodan i pokriven kamenim pločama. U unutrašnjosti su sačuvani drveni plafoni i ugrađeni ormari.\n\n3. Stanje i oštećenja\nKrov prokišnjava na sjevernoj strani, uslijed čega je dio drvene konstrukcije sprata oštećen vlagom. Na fasadi su vidljive pukotine, a dio kamenih ploča je pomjeren. Prozori su u dvadesetom stoljeću zamijenjeni plastičnim, što narušava izvorni izgled objekta.\n\n4. Preporučene mjere\nKrov treba hitno sanirati: oštećene ploče se uklanjaju, konstrukcija se pregleda, a ploče se ponovo postavljaju. Drveni elementi oštećeni vlagom trebaju biti konzervirani ili, gdje to nije moguće, zamijenjeni istim materijalom. Plastični prozori trebali bi biti zamijenjeni drvenim, prema sačuvanim fotografijama. Svi zahvati moraju biti dokumentovani i, koliko je moguće, reverzibilni.\n\n5. Prioritet\nSanacija krova ima najviši prioritet, budući da bi dalje prokišnjavanje moglo dovesti do trajnog oštećenja konstrukcije.',
        ck3('fic', 'nom', 'reg', 'len'), { rubric: ['task', 'structure', 'formality', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Guide a heritage tour (2–3 minutes). // Eine Führung halten. // Bir miras turu yönetin.',
    v: [
      v('obratite pažnju na', 'phrase', 'note|pay attention to (formal imperative) // achten Sie auf // dikkatinizi … çekerim', { reg: 'formal' }),
      v('kako vidite', 'phrase', 'as you can see // wie Sie sehen // gördüğünüz gibi'),
    ],
    s: [
      s('Obratite pažnju na kamene ploče na krovu – takav krov danas je rijetkost.', 'Note the stone slabs on the roof – such a roof is rare today. // Achten Sie auf die Steinplatten … // Çatıdaki taş levhalara dikkat edin – böyle bir çatı bugün ender.', 'Obratite pažnju na'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Guide a group through a heritage site you know (or an invented one, marked as such) for 2–3 minutes. Include: welcome, one historical fact you are sure of, a technical detail (passive), an anecdote, and a request to respect the site. // Führe eine Gruppe 2–3 Minuten. // 2–3 dakika bir grubu gezdirin.', m: 'Dobro došli! Stojimo ispred kuće koja je, prema predanju, sagrađena krajem devetnaestog stoljeća. Kako vidite, prizemlje je izvedeno od kamena, a sprat od drveta. Obratite pažnju na kamene ploče na krovu – svaka je ručno klesana. Vlasnica nam je pričala da je njena baka zimi grijala samo jednu sobu, pa je cijela porodica živjela u njoj. Molim vas da ne dodirujete drvene ormare i da ne fotografišete s blicem. Hvala!' }, { rubric: ['task', 'structure', 'vocabulary', 'clarity'] }),
      C('appropriate_response', 'A tourist asks: “Je li ovo original?” about a reconstructed part. Best answer: // Beste Antwort? // En iyi cevap?', ['Ovaj dio je rekonstruisan prema starim fotografijama; razlikuje se po nijansi kamena.', 'Da, sve je original.', 'Ne znam, nije važno.'], 0),
    ],
  },
  10: {
    i: 'Review: heritage – passive, technical description. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('Fasada je obnovljena, a krov će biti saniran naredne godine.', 'The façade has been restored and the roof will be repaired next year. // Fassade renoviert, Dach nächstes Jahr. // Cephe yenilendi, çatı gelecek yıl onarılacak.', 'će biti saniran'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Ponovna izgradnja nestalog objekta zove se ___.', ['rekonstrukcija', 'konzervacija', 'restauracija'], 0),
      I('sentence_transformation', 'Passive: “Grad je proglasio kuću spomenikom.” // Passiv. // Edilgen.', 'Kuća je proglašena spomenikom.'),
      Z('fill_blank', 'Kad objekat ___ obnovljen, bit će otvoren za posjetioce.', ['bude :: bude,je,bi'], 'When the building is restored, it will be opened to visitors. // Wenn … renoviert ist … // Yapı yenilendiğinde ziyaretçilere açılacak.'),
      C('correct_sentence_selection', 'Which suits a technical description? // Was passt in eine technische Beschreibung? // Teknik betimlemeye hangisi uyar?', ['Zidovi su izvedeni od lomljenog kamena.', 'Zidovi su prekrasni i stari.', 'Zidovi mi se mnogo sviđaju.'], 0),
      C('reverse_translation', '“intangible heritage”', ['nematerijalno naslijeđe', 'graditeljsko naslijeđe', 'nacionalni spomenik'], 0),
    ],
  },
};
