// B2 c20 Urbanizam – Urban planning
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Urban planning: green spaces, infrastructure, zoning, bypass. // Stadtplanung: Grünflächen, Infrastruktur, Flächennutzung, Umgehungsstraße. // Kent planlaması: yeşil alanlar, altyapı, imar, çevre yolu.',
    r: 'saobracaj guzva naselje predgradje zagadjenje',
    v: [
      n('urbanizam', 'm', null, 'urban planning // der Städtebau|die Stadtplanung // şehircilik'),
      n('zelena površina', 'f', 'zelene površine', 'green space // die Grünfläche // yeşil alan'),
      n('infrastruktura', 'f', null, 'infrastructure // die Infrastruktur // altyapı'),
      n('prostorni plan', 'm', 'prostorni planovi', 'spatial plan|zoning plan // der Flächennutzungsplan // imar planı'),
      n('obilaznica', 'f', 'obilaznice', 'bypass|ring road // die Umgehungsstraße // çevre yolu'),
      n('građevinska dozvola', 'f', 'građevinske dozvole', 'building permit // die Baugenehmigung // inşaat ruhsatı'),
      n('bespravna gradnja', 'f', null, 'illegal construction // der Schwarzbau // kaçak yapılaşma'),
      n('investitor', 'm', 'investitori', 'investor|developer // der Investor|Bauträger // yatırımcı|müteahhit'),
      n('drvored', 'm', 'drvoredi', 'tree-lined avenue|row of trees // die Allee|die Baumreihe // ağaçlıklı yol'),
      n('usko grlo', 'n', 'uska grla', 'bottleneck // der Engpass // darboğaz'),
    ],
    s: [
      s('Prema prostornom planu, na ovom mjestu trebala je biti zelena površina, a ne neboder.', 'According to the zoning plan, there was supposed to be a green space here, not a high-rise. // Laut Flächennutzungsplan sollte hier eine Grünfläche sein, kein Hochhaus. // İmar planına göre burada gökdelen değil yeşil alan olacaktı.', 'prostornom planu'),
      s('Investitor je počeo gradnju prije nego što je dobio građevinsku dozvolu.', 'The developer started building before getting a building permit. // Der Bauträger begann zu bauen, bevor er die Baugenehmigung hatte. // Müteahhit inşaat ruhsatını almadan önce inşaata başladı.', 'građevinsku dozvolu'),
      s('Bez obilaznice centar grada ostaje usko grlo za sav saobraćaj.', 'Without a bypass the city centre remains a bottleneck for all traffic. // Ohne Umgehungsstraße bleibt die Innenstadt ein Engpass für den ganzen Verkehr. // Çevre yolu olmadan şehir merkezi tüm trafik için bir darboğaz olarak kalıyor.', 'obilaznice'),
    ],
    xa: 'o0 t1 d0',
    x: [
      M('definition_matching', [['obilaznica', 'put oko grada da saobraćaj ne ide kroz centar'], ['bespravna gradnja', 'gradnja bez dozvole'], ['drvored', 'niz drveća uz ulicu'], ['usko grlo', 'mjesto gdje se saobraćaj zaustavlja']], { i: I2.def }),
      K('word_categorization', [['nature in the city // Natur in der Stadt // şehirde doğa', ['zelena površina', 'drvored', 'park']], ['rules and permits // Regeln und Genehmigungen // kurallar ve izinler', ['prostorni plan', 'građevinska dozvola', 'bespravna gradnja']]]),
      C('vocabulary_in_context', 'Ceste, kanalizacija i vodovod dio su gradske ___.', ['infrastrukture', 'obilaznice', 'dozvole'], 0),
      C('synonym_selection', 'investitor = ?', ['ulagač', 'arhitekta', 'stanar'], 0, { i: I2.syn }),
    ],
  },
  2: {
    i: 'Read: why is Sarajevo’s traffic so congested? An explanatory article. // Lies: Warum staut sich der Verkehr in Sarajevo? // Okuyun: Saraybosna trafiği neden bu kadar sıkışık?',
    r: 'tramvaj trolejbus javni-prevoz-green dolina',
    v: [
      v('linearan', 'adjective', 'linear // linear // doğrusal', { f: { f: 'linearna', n: 'linearno' } }),
      n('glavna saobraćajnica', 'f', 'glavne saobraćajnice', 'main road|main artery // die Hauptverkehrsstraße // ana arter'),
      vb('rasteretiti', 'rasteretim,rasterete,rasteretio', 'to relieve|to take the load off // entlasten // yükünü hafifletmek'),
      n('vozni park', 'm', null, 'fleet (of vehicles) // der Fuhrpark // araç filosu'),
    ],
    rd: rd2('Zašto Sarajevo stoji u koloni?', 'article',
      'Svako ko je radnim danom u sedam i pol pokušao autom stići s Ilidže do Baščaršije zna da su gužve u Sarajevu stvar svakodnevice. Razlozi su djelimično geografski, a djelimično rezultat odluka – i neodluka – iz prošlosti.\n\nPrvi razlog je oblik grada. Sarajevo se nalazi u uskoj dolini rijeke Miljacke, okruženo brdima. Grad se zato razvijao linearno, od istoka prema zapadu, a sav saobraćaj prolazi kroz nekoliko glavnih saobraćajnica koje idu paralelno s rijekom. Kad se na jednoj od njih desi nezgoda, stoji pola grada.\n\nDrugi razlog je broj automobila. Nakon rata se broj privatnih automobila znatno povećao, dok je javni prevoz dugo imao star vozni park i rijetke polaske. Mnogi su zato odlučili da je auto jedina realna opcija.\n\nTreći razlog je gradnja. Nova naselja i tržni centri na periferiji privlače hiljade ljudi, ali infrastruktura nije uvijek pratila tempo izgradnje.\n\nRješenja koja se spominju u javnim raspravama su poznata: dovršetak obilaznice, modernizacija tramvaja i autobusa, parkinzi na ulazu u grad i više biciklističkih staza. Mnoga od njih su već započeta. Pitanje je samo hoće li biti dovoljno brza da rasterete grad prije nego što nam strpljenje potpuno nestane. (Opći opis bez brojki; podatke treba provjeriti.)',
      [['kolona', 'queue of cars|traffic jam // die Autoschlange // araç kuyruğu'], ['nezgoda', 'accident (minor) // der Unfall // kaza'], ['znatno', 'considerably // erheblich // önemli ölçüde'], ['polazak', 'departure // die Abfahrt // kalkış'], ['dovršetak', 'completion // die Fertigstellung // tamamlanma']],
      [
        qi('Šta tekst objašnjava?', ['geografske i historijske razloge saobraćajnih gužvi u Sarajevu', 'kako se kupuje auto', 'historiju tramvaja u Beču'], 0),
        qs('Zašto se Sarajevo razvijalo linearno?', ['jer leži u uskoj dolini okruženoj brdima', 'jer je tako odlučio jedan arhitekta', 'jer nema rijeke'], 0),
        qm('Šta se dogodilo s brojem automobila nakon rata?', ['znatno se povećao', 'smanjio se', 'ostao je isti'], 0),
        qt('Tekst tvrdi da nijedno rješenje još nije započeto.', 1),
        qv('„Rasteretiti grad“ znači …', ['smanjiti pritisak saobraćaja na grad', 'srušiti zgrade', 'povećati poreze'], 0),
      ]),
    x: [
      O('sentence_ordering', 'Order the reasons as in the text. // Ordne die Gründe wie im Text. // Nedenleri metindeki gibi sıralayın.', 'Oblik grada u uskoj dolini. || Veliki broj privatnih automobila. || Nova naselja bez dovoljno infrastrukture. || Poznata rješenja i pitanje brzine.'),
      C('main_idea', 'What is the tone of the last sentence? // Welchen Ton hat der letzte Satz? // Son cümlenin tonu nasıl?', ['slightly ironic but constructive // leicht ironisch, aber konstruktiv // hafif ironik ama yapıcı', 'angry // wütend // öfkeli', 'euphoric // euphorisch // coşkulu'], 0),
      C('contextual_vocabulary', '„Odluka – i neodluka – iz prošlosti“: „neodluka“ znači …', ['to što odluka nije donesena', 'pogrešna odluka', 'odluka suda'], 0),
    ],
  },
  3: {
    i: 'Planning language: izgradnja, uređenje, proširenje, sanacija. // Planungssprache. // Planlama dili.',
    r: 'obnova',
    v: [
      n('izgradnja', 'f', null, 'construction|building // der Bau|die Errichtung // inşa|yapım'),
      n('uređenje', 'n', null, 'landscaping|arrangement|refurbishment // die Gestaltung|die Herrichtung // düzenleme'),
      n('proširenje', 'n', null, 'widening|extension // die Erweiterung|die Verbreiterung // genişletme'),
      n('sanacija', 'f', null, 'repair|remediation // die Sanierung // onarım|iyileştirme'),
      n('rekonstrukcija', 'f', null, 'reconstruction // der Umbau|die Rekonstruktion // yeniden yapım'),
    ],
    s: [
      s('Projekat obuhvata proširenje ulice, uređenje drvoreda i izgradnju podzemne garaže.', 'The project includes widening the street, landscaping the tree-lined avenue and building an underground car park. // Das Projekt umfasst die Verbreiterung der Straße, die Gestaltung der Allee und den Bau einer Tiefgarage. // Proje, sokağın genişletilmesini, ağaçlıklı yolun düzenlenmesini ve bir yeraltı otoparkının inşasını kapsıyor.', 'proširenje'),
      s('Sanacija klizišta mora biti završena prije zime.', 'The repair of the landslide must be completed before winter. // Die Sanierung des Erdrutsches muss vor dem Winter abgeschlossen sein. // Toprak kaymasının onarımı kıştan önce tamamlanmalı.', 'Sanacija'),
    ],
    g: gn('bs-g-nominal-style', 'Planning documents are full of verbal nouns + genitive: izgradnja garaže (building of a car park), uređenje parka, proširenje ulice, sanacija klizišta, rekonstrukcija mosta. Typical frames: Projekat obuhvata …, Predviđena je …, Planirano je …, U toku je … To explain the project to citizens, turn them back into verbs: Grad će proširiti ulicu i urediti park. // Planungstexte: Verbalnomen + Genitiv (izgradnja garaže, uređenje parka). Für Bürger in Verben zurückverwandeln. // Planlama belgeleri: eylem adı + -in hali (izgradnja garaže, uređenje parka). Vatandaşa anlatırken fiile çevirin.',
      [['U toku je rekonstrukcija mosta, pa je saobraćaj preusmjeren.', 'Reconstruction of the bridge is under way, so traffic has been diverted. // Die Brücke wird umgebaut, der Verkehr ist umgeleitet. // Köprü yeniden yapılıyor, bu yüzden trafik yönlendirildi.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Nominal style: “Grad će urediti park.” → Planirano je … // Nominalstil: // İsim üslubu:', 'Planirano je uređenje parka.'),
      I('sentence_transformation', 'For citizens: “U toku je proširenje ulice.” → Grad upravo … // Für Bürger: // Vatandaşlar için:', 'Grad upravo proširuje ulicu.'),
      M('word_matching', [['izgraditi', 'izgradnja'], ['urediti', 'uređenje'], ['proširiti', 'proširenje'], ['sanirati', 'sanacija']], { i: 'Match verb and noun. // Verb und Nomen zuordnen. // Fiil ve ismi eşleştirin.' }),
      C('case_selection', 'Projekat obuhvata izgradnju ___ (biciklističke staze).', ['biciklističke staze', 'biciklističku stazu', 'biciklističkom stazom'], 0),
    ],
  },
  4: {
    i: 'Listen to a city council meeting. The council members are invented. // Hör eine Sitzung des Stadtrats. Erfunden. // Bir belediye meclisi toplantısı dinleyin. Uydurma.',
    r: 'dnevni-red',
    v: [
      n('vijećnik', 'm', 'vijećnici', 'councillor // der Stadtrat (Person) // meclis üyesi', { n: 'Feminine: vijećnica. // Weiblich: vijećnica. // Dişil: vijećnica.' }),
      n('sjednica', 'f', 'sjednice', 'session|meeting // die Sitzung // oturum', { id: 'sjednica-b2' }),
      v('riječ ima', 'phrase', 'the floor goes to // das Wort hat // söz …’de', { reg: 'formal' }),
      vb('usvojiti', 'usvojim,usvoje,usvojio', 'to adopt|to pass // annehmen|verabschieden // kabul etmek', { id: 'usvojiti-b2' }),
    ],
    s: [
      s('Prijedlog je usvojen s većinom glasova vijećnika.', 'The proposal was adopted with a majority of councillors’ votes. // Der Vorschlag wurde mit der Mehrheit der Stimmen angenommen. // Öneri meclis üyelerinin oy çokluğuyla kabul edildi.', 'usvojen'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the second item on the agenda about? // Worum geht es beim zweiten Tagesordnungspunkt? // Gündemin ikinci maddesi ne?', ['turning a car park into a park // einen Parkplatz in einen Park umwandeln // bir otoparkı parka dönüştürmek', 'a new stadium // ein neues Stadion // yeni bir stadyum', 'higher taxes // höhere Steuern // daha yüksek vergiler'], 0, { i: LISTEN, a: 'Ovo je izmišljena sjednica. Predsjedavajuća: Prelazimo na drugu tačku dnevnog reda: prijedlog da se parking iza škole pretvori u park. Riječ ima vijećnik Halilović. Vijećnik: Hvala. Podržavam prijedlog, ali uz uslov da se istovremeno izgradi garaža u blizini. Inače će ljudi parkirati po trotoarima. Predsjedavajuća: Riječ ima vijećnica Petrović. Vijećnica: Djeca iz tog naselja nemaju nijednu zelenu površinu. Da smo ovo uradili prije pet godina, danas ne bismo vodili ovu raspravu. Predsjedavajuća: Hvala. Stavljam prijedlog na glasanje.' }),
      C('speaker_intention', 'What does Councillor Halilović want? // Was will Ratsmitglied Halilović? // Halilović ne istiyor?', ['to support the park but with a new garage nearby // den Park unterstützen, aber mit einer Garage in der Nähe // parkı desteklemek ama yakına bir otopark yapılması şartıyla', 'to reject the park // den Park ablehnen // parkı reddetmek', 'to build a school // eine Schule bauen // okul yapmak'], 0, { a: 'Podržavam prijedlog, ali uz uslov da se istovremeno izgradi garaža u blizini.' }),
      C('listen_select', 'Which phrase did the councillor use for regret? // Welche Wendung drückt Bedauern aus? // Pişmanlığı hangi ifade gösteriyor?', ['Da smo ovo uradili prije pet godina …', 'Stavljam prijedlog na glasanje.', 'Riječ ima …'], 0, { a: 'Da smo ovo uradili prije pet godina, danas ne bismo vodili ovu raspravu.' }),
      I('listen_type', I2.listen, 'Prijedlog je usvojen s većinom glasova.', { a: 'Prijedlog je usvojen s većinom glasova.' }),
    ],
  },
  5: {
    i: 'A park or a car park? Neighbours disagree. // Park oder Parkplatz? Nachbarn sind uneinig. // Park mı otopark mı? Komşular anlaşamıyor.',
    r: 'parking park stanar',
    v: [
      v('na štetu stanara', 'phrase', 'at the residents’ expense // zu Lasten der Bewohner // sakinlerin zararına'),
      v('kompromisno rješenje', 'phrase', 'compromise solution // die Kompromisslösung // uzlaşmacı çözüm'),
    ],
    d: dl('Park ili parking? // Park oder Parkplatz? // Park mı otopark mı?', 'Two neighbours, Senad and Dragana, at a residents’ meeting (invented). // Zwei Nachbarn bei einer Anwohnerversammlung (erfunden). // İki komşu sakinler toplantısında (uydurma).', [
      ['Senad', 'Ja nemam ništa protiv parka, ali gdje ćemo parkirati? Već sad kružim pola sata uveče.', 'I have nothing against a park, but where will we park? I already drive around for half an hour in the evening. // Ich habe nichts gegen einen Park, aber wo sollen wir parken? Schon jetzt kreise ich abends eine halbe Stunde. // Parka karşı değilim ama nereye park edeceğiz? Şimdiden akşamları yarım saat dönüyorum.'],
      ['Dragana', 'Razumijem, ali djeca se igraju između automobila. Da je neko dijete povrijeđeno, svi bismo se pitali zašto nismo ranije reagovali.', 'I understand, but the kids play between the cars. If a child had been hurt, we’d all be asking why we didn’t react earlier. // Verstehe, aber die Kinder spielen zwischen den Autos. Wäre ein Kind verletzt worden, würden wir uns alle fragen, warum wir nicht früher reagiert haben. // Anlıyorum ama çocuklar arabaların arasında oynuyor. Bir çocuk yaralansaydı hepimiz neden daha önce harekete geçmediğimizi sorardık.'],
      ['Senad', 'To je tačno. Ali ne smije se rješavati jedan problem na štetu stanara.', 'That’s true. But one problem mustn’t be solved at the residents’ expense. // Das stimmt. Aber man darf ein Problem nicht auf Kosten der Bewohner lösen. // Doğru. Ama bir sorun sakinlerin zararına çözülmemeli.'],
      ['Dragana', 'A kompromisno rješenje? Pola površine park, a parkiranje samo za stanare, s naljepnicom.', 'What about a compromise? Half the area a park, and parking only for residents, with a sticker. // Und eine Kompromisslösung? Die halbe Fläche Park, Parken nur für Bewohner mit Aufkleber. // Peki uzlaşmacı bir çözüm? Alanın yarısı park, park yeri de sadece etiketli sakinler için.'],
      ['Senad', 'E, to već zvuči razumno. Hajde da to predložimo zajedno na sjednici mjesne zajednice.', 'Now that sounds reasonable. Let’s propose it together at the local community meeting. // Das klingt schon vernünftig. Schlagen wir es gemeinsam bei der Ortsgemeinschaft vor. // İşte bu mantıklı. Bunu mahalle toplantısında birlikte önerelim.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is Senad’s main concern? // Was ist Senads Hauptsorge? // Senad’ın asıl kaygısı ne?', ['parking for residents // Parkplätze für Bewohner // sakinler için park yeri', 'noise from the park // Lärm vom Park // parktan gelen gürültü', 'the cost of trees // die Kosten der Bäume // ağaçların maliyeti'], 0),
      C('dialogue_comprehension', 'How do they end the discussion? // Wie endet das Gespräch? // Tartışma nasıl bitiyor?', ['with a joint compromise proposal // mit einem gemeinsamen Kompromissvorschlag // ortak bir uzlaşma önerisiyle', 'with an argument // mit Streit // kavgayla', 'without a result // ohne Ergebnis // sonuçsuz'], 0),
      C('appropriate_response', 'You want to suggest a middle way. What do you say? // Du willst einen Mittelweg vorschlagen. // Orta yol önermek istiyorsunuz.', ['A šta kažete na kompromisno rješenje?', 'Ja sam u pravu i tačka.', 'Radite šta hoćete.'], 0),
      R('roleplay', 'Take part in the residents’ meeting: argue for one option (park, car park or compromise) and react to an objection. // Nimm an der Anwohnerversammlung teil. // Sakinler toplantısına katılın.', [
        ['Predsjednik mjesne zajednice', 'Izvolite, šta vi predlažete za prostor iza škole?', 'Go ahead, what do you propose for the area behind the school? // Bitte, was schlagen Sie für die Fläche hinter der Schule vor? // Buyurun, okulun arkasındaki alan için ne öneriyorsunuz?'],
        ['Ti', '…', true],
        ['Stanar', 'A gdje će parkirati ljudi koji rade u smjenama i vraćaju se kasno?', 'And where will people who work shifts and come home late park? // Und wo parken Schichtarbeiter, die spät heimkommen? // Peki vardiyalı çalışıp geç dönenler nereye park edecek?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  6: {
    i: 'It would have been better if …: bilo bi bolje da …, trebalo je …, da se na vrijeme … // Es wäre besser gewesen, wenn … // Keşke … olsaydı daha iyi olurdu.',
    r: 'na-vrijeme',
    v: [
      v('bilo bi bolje da', 'phrase', 'it would be/have been better if // es wäre besser, wenn // … olsa daha iyi olurdu'),
      v('trebalo je', 'phrase', 'it should have been (done) // man hätte … sollen // … gerekirdi'),
    ],
    s: [
      s('Bilo bi bolje da se tramvajska pruga produžila prije nego što su izgrađena nova naselja.', 'It would have been better if the tram line had been extended before the new neighbourhoods were built. // Es wäre besser gewesen, die Straßenbahnlinie zu verlängern, bevor die neuen Siedlungen gebaut wurden. // Yeni mahalleler yapılmadan önce tramvay hattının uzatılması daha iyi olurdu.', 'Bilo bi bolje da'),
      s('Trebalo je na vrijeme zaštititi zelene površine.', 'The green spaces should have been protected in time. // Man hätte die Grünflächen rechtzeitig schützen sollen. // Yeşil alanlar zamanında korunmalıydı.', 'Trebalo je'),
    ],
    g: gn('bs-g-conditional-past', 'Criticising past decisions politely: Bilo bi bolje da se … + perfect/present (Bilo bi bolje da smo ranije počeli); Trebalo je + infinitive (Trebalo je planirati); Da je grad na vrijeme …, danas ne bismo … (unreal past condition with present result). Neutral subjectless forms (trebalo je, bilo bi bolje) sound less accusing than naming someone (vi ste trebali). // Vergangene Entscheidungen höflich kritisieren: Bilo bi bolje da …; Trebalo je + Infinitiv; Da je grad na vrijeme …, danas ne bismo … Unpersönlich klingt weniger anklagend. // Geçmiş kararları kibarca eleştirmek: Bilo bi bolje da …; Trebalo je + mastar; Da je grad na vrijeme …, danas ne bismo … Öznesiz biçimler daha az suçlayıcıdır.',
      [['Da je obilaznica završena na vrijeme, centar danas ne bi bio zakrčen.', 'If the bypass had been finished in time, the centre wouldn’t be jammed today. // Wäre die Umgehung rechtzeitig fertig gewesen, wäre die Innenstadt heute nicht verstopft. // Çevre yolu zamanında bitirilseydi, merkez bugün tıkanık olmazdı.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Less accusing: “Vi ste trebali zaštititi park.” → Trebalo je … // Weniger anklagend: // Daha az suçlayıcı:', 'Trebalo je zaštititi park.'),
      Z('fill_blank', 'Da je grad na vrijeme ___ parking, danas ne bi bilo problema. :: izgradio,gradi,izgradi', ['izgradio'], 'If the city had built a car park in time, there would be no problem today. // Hätte die Stadt rechtzeitig einen Parkplatz gebaut … // Şehir zamanında otopark yapsaydı …'),
      C('correct_sentence_selection', 'Which sentence criticises a past decision politely? // Welcher Satz kritisiert höflich? // Hangi cümle geçmiş kararı kibarca eleştiriyor?', ['Bilo bi bolje da se o tome razgovaralo sa stanarima.', 'Vi ste nesposobni.', 'To je skandal!'], 0),
      I('sentence_transformation', 'Unreal past: “Nisu zasadili drveće, pa je ulica vruća.” → Da su … // Irreale Vergangenheit: // Gerçekleşmemiş geçmiş:', 'Da su zasadili drveće, ulica ne bi bila vruća.|Da su zasadili drveće, ulica danas ne bi bila vruća.'),
    ],
  },
  7: {
    i: 'Culture: Austro-Hungarian Sarajevo and Marijin Dvor. // Kultur: das österreichisch-ungarische Sarajevo und Marijin Dvor. // Kültür: Avusturya-Macaristan dönemi Saraybosna ve Marijin Dvor.',
    r: 'fasada austrougarski',
    v: [
      n('konjski tramvaj', 'm', null, 'horse-drawn tram // die Pferdestraßenbahn // atlı tramvay'),
      n('gradska jezgra', 'f', null, 'city core|historic centre // der Stadtkern // şehir merkezi (tarihî)'),
    ],
    c: 'After 1878, when Austria-Hungary took over the administration of Bosnia and Herzegovina, Sarajevo changed quickly. West of the Ottoman čaršija new streets with European-style buildings were laid out: administrative palaces, banks, schools, theatres and apartment buildings with richly decorated facades. In 1885 a horse-drawn tram began operating in Sarajevo, one of the early tram systems in this part of Europe; it was later electrified. The quarter of Marijin Dvor takes its name from a large residential building built at the end of the 19th century by the builder August Braun, reportedly named after his wife Marija. Because the city lies in the narrow Miljacka valley, it grew mostly westward in a line, from the Ottoman core through the Austro-Hungarian centre to the socialist-era neighbourhoods and the post-war new developments. A walk from Baščaršija to Marijin Dvor is therefore often described as a walk through several centuries of architecture. (Facts to be checked by a reviewer.) // Nach 1878, als Österreich-Ungarn die Verwaltung BiH übernahm, veränderte sich Sarajevo schnell. Westlich der osmanischen Čaršija entstanden Straßen mit Gebäuden im europäischen Stil: Verwaltungspaläste, Banken, Schulen, Theater, Wohnhäuser mit reich verzierten Fassaden. 1885 nahm in Sarajevo eine Pferdestraßenbahn den Betrieb auf, eine der frühen in diesem Teil Europas; später wurde sie elektrifiziert. Das Viertel Marijin Dvor ist nach einem großen Wohnhaus benannt, das Ende des 19. Jahrhunderts vom Bauunternehmer August Braun errichtet und angeblich nach seiner Frau Marija benannt wurde. Weil die Stadt im engen Miljacka-Tal liegt, wuchs sie linear nach Westen – vom osmanischen Kern über das österreichisch-ungarische Zentrum zu sozialistischen und Nachkriegsvierteln. Ein Spaziergang von der Baščaršija nach Marijin Dvor gilt daher als Spaziergang durch mehrere Jahrhunderte Architektur. (Noch zu prüfen.) // 1878’den sonra, Avusturya-Macaristan Bosna-Hersek’in yönetimini devralınca Saraybosna hızla değişti. Osmanlı çarşısının batısında Avrupa tarzı binalarla yeni sokaklar açıldı: idari saraylar, bankalar, okullar, tiyatrolar ve süslü cepheli apartmanlar. 1885’te Saraybosna’da atlı tramvay çalışmaya başladı; Avrupa’nın bu bölgesindeki ilk tramvay sistemlerinden biriydi ve sonra elektrikliye dönüştürüldü. Marijin Dvor semti adını, 19. yüzyılın sonunda müteahhit August Braun’un yaptırdığı ve rivayete göre eşi Marija’nın adını verdiği büyük bir konut binasından alır. Şehir dar Miljacka vadisinde olduğu için çoğunlukla batıya doğru bir çizgi hâlinde büyüdü: Osmanlı çekirdeğinden Avusturya-Macaristan merkezine, sosyalist dönem mahallelerine ve savaş sonrası yeni yapılaşmalara. Bu yüzden Başçarşı’dan Marijin Dvor’a yürüyüş çoğu zaman birkaç yüzyıllık mimaride bir yürüyüş olarak anlatılır. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Austrougarske zgrade imaju bogato ukrašene fasade.', 'Austro-Hungarian buildings have richly decorated facades. // Österreichisch-ungarische Gebäude haben reich verzierte Fassaden. // Avusturya-Macaristan binalarının süslü cepheleri var.', 'fasade'),
      s('Godine 1885. Sarajevom je prošao prvi konjski tramvaj.', 'In 1885 the first horse-drawn tram ran through Sarajevo. // 1885 fuhr die erste Pferdestraßenbahn durch Sarajevo. // 1885’te Saraybosna’dan ilk atlı tramvay geçti.', 'konjski tramvaj'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Po kome je, prema predanju, dobio ime Marijin Dvor?', ['po Mariji, supruzi graditelja Augusta Brauna', 'po jednoj kraljici', 'po crkvi Svete Marije'], 0, { p: 'Naselje Marijin Dvor dobilo je ime po velikoj stambenoj zgradi koju je krajem 19. stoljeća izgradio graditelj August Braun. Prema predanju, zgradu je nazvao po svojoj supruzi Mariji.' }),
      O('sentence_ordering', 'Order the city’s growth from east to west. // Ordne das Wachstum der Stadt von Ost nach West. // Şehrin doğudan batıya büyümesini sıralayın.', 'osmanska čaršija || austrougarski centar || socijalistička naselja || poslijeratna gradnja'),
      C('true_false', 'The Austro-Hungarian administration began in 1878. // Die österreichisch-ungarische Verwaltung begann 1878. // Avusturya-Macaristan yönetimi 1878’de başladı.', ['true // richtig // doğru', 'false // falsch // yanlış'], 0),
    ],
  },
  8: {
    i: 'Write a proposal for your neighbourhood. // Schreib einen Vorschlag für dein Viertel. // Mahalleniz için bir öneri yazın.',
    v: [
      n('mjesna zajednica', 'f', 'mjesne zajednice', 'local community (smallest self-government unit) // die Ortsgemeinschaft // mahalle birimi (yerel yönetim)'),
      v('predlažem da', 'phrase', 'I propose that // ich schlage vor, dass // … önermek istiyorum'),
      n('troškovi', 'm', null, 'costs // die Kosten // masraflar', { id: 'troskovi-b2', n: 'Plural. // Plural. // Çoğul.' }),
    ],
    s: [
      s('Predlažem da mjesna zajednica organizuje javnu raspravu o uređenju dvorišta.', 'I propose that the local community organise a public debate on redesigning the courtyard. // Ich schlage vor, dass die Ortsgemeinschaft eine öffentliche Diskussion organisiert. // Mahalle biriminin avlunun düzenlenmesi hakkında halka açık bir tartışma düzenlemesini öneriyorum.', 'Predlažem da'),
    ],
    xa: 't0',
    x: [
      W('formal_email', 'Write a formal proposal (170–210 words) to your local community or city council: the problem, your proposal (nominal style: izgradnja, uređenje …), benefits, possible objections and how to address them, next steps. Do not invent costs; say they should be estimated by experts. // Schreib einen formellen Vorschlag (170–210 Wörter). Keine erfundenen Kosten. // Resmî bir öneri yazın (170–210 kelime). Masraf uydurmayın.', 170, 210,
        'Predmet: Prijedlog za uređenje dvorišta između zgrada u Ulici javorova (izmišljena ulica)\n\nPoštovani članovi Savjeta mjesne zajednice,\n\nobraćam Vam se u ime grupe stanara s prijedlogom za uređenje zajedničkog dvorišta.\n\nDvorište se trenutno koristi kao neuređen parking. Djeca se igraju između automobila, a starije osobe nemaju gdje sjesti. U ljetnim mjesecima prostor je bez sjene i veoma vruć.\n\nPredlažemo sljedeće: uređenje polovine površine kao malog parka s klupama i dječijim igralištem, sadnju drvoreda uz rub dvorišta te zadržavanje parking-mjesta na drugoj polovini, isključivo za stanare.\n\nSvjesni smo da će neki stanari biti zabrinuti zbog smanjenja broja parking-mjesta. Zato predlažemo da se prije odluke organizuje javna rasprava i anketa među stanarima.\n\nTroškove projekta trebali bi procijeniti stručnjaci; stanari su spremni učestvovati u sadnji i održavanju.\n\nMolimo Vas da prijedlog stavite na dnevni red sljedeće sjednice.\n\nS poštovanjem,\nAida Mehić, u ime stanara\n(izmišljen primjer)',
        ck2('formal', 'Uses nominal planning style and addresses an objection. // Nominalstil, Einwand behandelt. // İsim üslubu, bir itiraza cevap.', 'facts', 'len'), { rubric: ['task', 'formality', 'structure', 'grammar'] }),
      C('appropriate_response', 'Which sentence is best for addressing an objection? // Welcher Satz geht am besten auf einen Einwand ein? // Bir itiraza en iyi hangi cümle cevap verir?', ['Svjesni smo da će neki biti zabrinuti, zato predlažemo javnu raspravu.', 'Ko je protiv, ne razumije ništa.', 'Prigovori nisu važni.'], 0),
    ],
  },
  9: {
    i: 'Present a city project. // Stell ein Stadtprojekt vor. // Bir şehir projesi sunun.',
    v: [
      v('cilj projekta', 'phrase', 'the aim of the project // das Ziel des Projekts // projenin amacı'),
      v('u prvoj fazi', 'phrase', 'in the first phase // in der ersten Phase // ilk aşamada'),
    ],
    s: [
      s('Cilj projekta je smanjiti gužve i vratiti ulicu pješacima.', 'The aim of the project is to reduce congestion and give the street back to pedestrians. // Ziel des Projekts ist es, Staus zu verringern und die Straße den Fußgängern zurückzugeben. // Projenin amacı trafiği azaltmak ve sokağı yayalara geri vermek.', 'Cilj projekta'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Present an urban project (real one you know, or an invented one, said clearly) in 2 minutes: aim, phases (u prvoj fazi …, u drugoj …), who benefits, possible problems, what would have been better done differently. // Stell ein Stadtprojekt vor (2 Minuten). // Bir kent projesi sunun (2 dakika).', m: 'Predstavit ću vam jedan izmišljeni projekat: „Zelena Miljacka“. Cilj projekta je urediti obale rijeke kao neprekinutu šetnicu i biciklističku stazu kroz cijeli grad. U prvoj fazi predviđeno je uređenje dijela između dva mosta u centru: nove klupe, rasvjeta i sadnja drvoreda. U drugoj fazi staza bi se produžila prema zapadu, do novih naselja, pa bi ljudi mogli ići biciklom na posao. Korist bi imali svi – pješaci, biciklisti, ali i vozači, jer bi bilo manje automobila. Mogući problem su troškovi i održavanje. Iskreno, mislim da bi bilo bolje da se ovakav plan napravio prije gradnje novih naselja, ali bolje ikad nego nikad.' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'A listener asks about costs you don’t know. // Jemand fragt nach Kosten, die du nicht kennst. // Bir dinleyici bilmediğiniz masrafları soruyor.', ['Tačne troškove još nemamo; procjenu će uraditi stručnjaci.', 'Košta tačno tri miliona.', 'To nije vaša stvar.'], 0),
    ],
  },
  10: {
    i: 'Review: urban planning vocabulary, nominal style, criticising past decisions. // Wiederholung: Stadtplanung, Nominalstil, Kritik an vergangenen Entscheidungen. // Tekrar: şehircilik kelimeleri, isim üslubu, geçmiş kararları eleştirmek.',
    r: '*', xm: 6,
    s: [
      s('Da je izgradnja obilaznice počela ranije, centar bi danas bio rasterećen.', 'If construction of the bypass had started earlier, the centre would be relieved today. // Hätte der Bau der Umgehung früher begonnen, wäre das Zentrum heute entlastet. // Çevre yolunun inşası daha önce başlasaydı, merkez bugün rahatlamış olurdu.', 'izgradnja obilaznice'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Zgrada je sagrađena bez dozvole – to je ___.', ['bespravna gradnja', 'sanacija', 'uređenje'], 0),
      I('sentence_transformation', 'Nominal style: “Grad će sanirati klizište.” → Planirana je … // Nominalstil: // İsim üslubu:', 'Planirana je sanacija klizišta.'),
      C('antonym_selection', 'proširenje ↔ ?', ['suženje', 'uređenje', 'izgradnja'], 0, { i: I2.ant }),
      C('listen_select', 'What is the announcement about? // Worum geht die Durchsage? // Duyuru ne hakkında?', ['a street closed for reconstruction // eine wegen Umbau gesperrte Straße // yeniden yapım nedeniyle kapalı bir sokak', 'a new park opening // eine Parkeröffnung // yeni bir park açılışı', 'a concert // ein Konzert // bir konser'], 0, { i: LISTEN, a: 'Ovo je izmišljena obavijest. Zbog rekonstrukcije mosta, ulica će od ponedjeljka biti zatvorena za saobraćaj trideset dana. Autobusi će ići obilaznim putem.' }),
      W('short_message', 'Write a short comment (40–60 words) for a city portal about a change in your city (positive or negative). // Schreib einen kurzen Kommentar (40–60 Wörter) zu einer Veränderung in deiner Stadt. // Şehrinizdeki bir değişiklik hakkında kısa bir yorum yazın (40–60 kelime).', 40, 60, 'Nova biciklistička staza uz rijeku je odlična ideja, ali izvedba nije dovršena: na dva mjesta staza se jednostavno završava na trotoaru. Bilo bi bolje da se prvo završi cijela dionica, pa tek onda organizuje svečano otvaranje. Ipak, svaka čast – ljudi je već koriste.', ck2('task', 'len'), { rubric: ['task', 'vocabulary', 'grammar'] }),
    ],
  },
};
