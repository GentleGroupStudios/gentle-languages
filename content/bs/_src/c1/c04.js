// C1 c04 Publicistika – Journalism and opinion writing
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Journalistic genres beyond the news: feljton, glosa, lead, overline. // Journalistische Gattungen jenseits der Nachricht. // Haberin ötesinde gazetecilik türleri.',
    r: 'kolumna kolumnista reportaza uvodnik podnaslov rubrika',
    v: [
      n('publicistika', 'f', null, 'journalistic and essayistic writing (non-fiction for the public) // die Publizistik // gazetecilik ve deneme yazıcılığı'),
      n('feljton', 'm', 'feljtoni', 'feuilleton|serialised feature // das Feuilleton|die Fortsetzungsreportage // tefrika|fıkra yazısı'),
      n('glosa', 'f', 'glose', 'short satirical comment (gloss) // die Glosse // kısa hiciv yorumu'),
      n('lid', 'm', 'lidovi', 'lead (first paragraph of an article) // der Lead|der Vorspann // haber girişi (spot)'),
      n('nadnaslov', 'm', 'nadnaslovi', 'overline|kicker (above the headline) // die Dachzeile // üst başlık'),
      v('angažovan', 'adjective', 'socially engaged|committed // engagiert // toplumsal duyarlı|angaje', { f: { f: 'angažovana', n: 'angažovano' } }),
      v('britak', 'adjective', 'incisive|sharp (style) // scharfzüngig|pointiert // keskin|iğneleyici', { f: { f: 'britka', n: 'britko' } }),
      n('digresija', 'f', 'digresije', 'digression // der Exkurs|die Abschweifung // konu dışına çıkma'),
      n('opaska', 'f', 'opaske', 'remark|aside // die Bemerkung // söz arası not|gözlem'),
      vb('zaoštriti', 'zaoštrim,zaoštre,zaoštrio', 'to sharpen|to escalate // zuspitzen|verschärfen // keskinleştirmek|sertleştirmek'),
    ],
    s: [
      s('U lidu novinar mora u dvije-tri rečenice reći ono najvažnije.', 'In the lead, the journalist must say the most important thing in two or three sentences. // Im Lead muss der Journalist in zwei, drei Sätzen das Wichtigste sagen. // Spotta gazeteci en önemli şeyi iki üç cümlede söylemelidir.', 'lidu'),
      s('Njene glose su kratke, britke i često zaoštre problem do apsurda.', 'Her glosses are short, incisive, and often push a problem to the point of absurdity. // Ihre Glossen sind kurz, pointiert und spitzen ein Problem oft bis ins Absurde zu. // Kısa yorumları kısa, keskin ve sorunu çoğu zaman absürde varacak kadar sertleştiriyor.', 'britke'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['feljton', 'duži tekst u nastavcima, između novinarstva i književnosti'], ['glosa', 'kratak, duhovit i kritički komentar'], ['lid', 'prvi pasus vijesti s najvažnijim podacima'], ['nadnaslov', 'kratak red iznad glavnog naslova']], { i: I3.def }),
      K('word_categorization', [['parts of an article // Teile eines Artikels // makalenin bölümleri', ['nadnaslov', 'podnaslov', 'lid']], ['opinion genres // Meinungsgattungen // görüş türleri', ['kolumna', 'glosa', 'uvodnik']]]),
      C('synonym_selection', 'britak stil = ?', ['oštar, precizan stil', 'dosadan stil', 'nejasan stil'], 0, { i: I3.syn }),
      C('vocabulary_in_context', 'Ova ___ o prvoj ljubavi samo je odvukla pažnju od glavne teme teksta.', ['digresija', 'glosa', 'lid'], 0),
    ],
  },
  2: {
    i: 'Read an invented column about the “culture of waiting” – note the irony and the rhetorical devices. // Lies eine erfundene Kolumne über die „Kultur des Wartens“. // “Bekleme kültürü” üzerine uydurma bir köşe yazısını okuyun.',
    v: [
      vb('podrazumijevati', 'podrazumijevam,podrazumijevaju,podrazumijevao', 'to imply|to take for granted // voraussetzen|implizieren // ima etmek|varsaymak'),
      n('sredina', 'f', 'sredine', 'milieu|community|environment (social) // das Umfeld|die Gesellschaft // çevre|toplum', { id: 'sredina-social' }),
    ],
    rd: rd2('Čekaonica', 'essay',
      FIC + ' Kolumna izmišljene autorice Nermine K.\n\nU našoj sredini čekanje nije gubljenje vremena. Čekanje je stil života. Čekamo autobus, čekamo doktora, čekamo da „neko“ nešto riješi. Zar nije lijepo kad vas niko ne požuruje?\n\nProšle sedmice sam, recimo, čekala potvrdu koja se izdaje „odmah“. Odmah je, kako sam naučila, rastegljiv pojam: može trajati deset minuta, a može i dva dana, zavisno od toga je li službenica bila na kafi, na bolovanju ili na sastanku o skraćivanju procedura. Ironija je, priznat ćete, gotovo pjesnička.\n\nAli ne bih da ovo bude još jedan tekst o šalterima. Čekanje je kod nas dublje od birokratije. Čekamo da se mladi vrate iz inostranstva. Čekamo „bolja vremena“, kao da su to autobusi koji kasne, ali će sigurno doći. Čekamo, a u međuvremenu – ne radimo ništa.\n\nTek kad sam ovo napisala, shvatila sam da i ja čekam: da neko drugi napiše bolju kolumnu, da neko drugi pokrene promjenu. Pa evo, prestajem. Ovaj tekst završavam deset minuta prije roka. Za naše prilike – revolucija.',
      [['požurivati', 'to hurry (someone) // drängen|antreiben // acele ettirmek'], ['rastegljiv', 'elastic|stretchable // dehnbar // esnek|uzayabilen'], ['bolovanje', 'sick leave // der Krankenstand // hastalık izni'], ['u međuvremenu', 'in the meantime // inzwischen // bu arada'], ['za naše prilike', 'by our standards // für unsere Verhältnisse // bizim koşullarımıza göre']],
      [
        qi('Šta je glavna misao kolumne?', ['da je čekanje postalo pasivan stav prema životu, a ne samo birokratski problem', 'da su autobusi u gradu loši', 'da službenice previše rade'], 0),
        qm('Kako treba razumjeti pitanje „Zar nije lijepo kad vas niko ne požuruje?“', ['ironično, kao kritiku', 'doslovno, kao pohvalu', 'kao pitanje čitaocima na koje treba odgovoriti'], 0),
        qs('Šta autorica radi na kraju?', ['prestaje čekati i završava tekst prije roka', 'čeka novu potvrdu', 'odlazi u inostranstvo'], 0),
        qt('Autorica sebe izuzima iz kritike.', 1, 'She admits that she, too, waits. // Sie gibt zu, dass auch sie wartet. // Kendisinin de beklediğini kabul ediyor.'),
        qv('„Odmah je rastegljiv pojam“ znači da riječ „odmah“ …', ['može značiti vrlo različito trajanje', 'znači tačno deset minuta', 'nema nikakvo značenje'], 0),
      ]),
    x: [
      C('main_idea', I3.imp, ['The author criticises passivity in society, including her own. // Sie kritisiert die Passivität – auch die eigene. // Toplumdaki – kendisininki dahil – pasifliği eleştiriyor.', 'The author wants a new job at the municipality. // Sie will eine Stelle bei der Gemeinde. // Belediyede iş istiyor.', 'The author likes waiting. // Sie wartet gern. // Beklemeyi seviyor.'], 0),
      C('contextual_vocabulary', '„Za naše prilike – revolucija.“ Ova rečenica je primjer …', ['ironične hiperbole', 'službenog stila', 'naučne definicije'], 0),
      M('match_headings', [['1. pasus', 'teza: čekanje kao stil života'], ['2. pasus', 'lični primjer s potvrdom'], ['3. pasus', 'proširenje teme izvan birokratije'], ['4. pasus', 'samokritika i preokret']], { i: I3.head }),
    ],
  },
  3: {
    i: 'Rhetorical questions and other devices: Zar nije …?, Ko još vjeruje da …?, hyperbole, triads. // Rhetorische Fragen und andere Stilmittel. // Retorik sorular ve diğer üslup araçları.',
    v: [
      n('retoričko pitanje', 'n', 'retorička pitanja', 'rhetorical question // die rhetorische Frage // retorik soru'),
      n('hiperbola', 'f', 'hiperbole', 'hyperbole // die Hyperbel|die Übertreibung // abartma'),
      n('stilsko sredstvo', 'n', 'stilska sredstva', 'stylistic device // das Stilmittel // üslup aracı'),
    ],
    s: [
      s('Zar nije vrijeme da prestanemo kriviti druge za sve?', 'Isn’t it time we stopped blaming others for everything? // Ist es nicht an der Zeit, nicht mehr anderen die Schuld an allem zu geben? // Her şey için başkalarını suçlamayı bırakmanın zamanı gelmedi mi?', 'Zar nije'),
      s('Ko još vjeruje da će se problem riješiti sam od sebe?', 'Who still believes the problem will solve itself? // Wer glaubt noch, dass sich das Problem von selbst löst? // Sorunun kendi kendine çözüleceğine kim hâlâ inanıyor?', 'Ko još vjeruje'),
    ],
    g: gn('bs-g-stylistic-devices', 'Opinion journalism relies on a few devices: the rhetorical question (Zar nije …? expects “yes”; Ko još vjeruje da …? expects “nobody”), hyperbole (čekali smo cijelu vječnost), irony (saying the opposite: Baš lijepo …), the triad (čisto, sigurno i pošteno), contrast (ne riječi, nego djela) and the strong final punchline (poenta). Use them sparingly: one or two per paragraph; in a news report they do not belong at all. // Meinungsjournalismus: rhetorische Frage (Zar nije …?), Hyperbel, Ironie, Dreierfigur, Kontrast, Pointe. Sparsam einsetzen; in Nachrichten nicht. // Görüş yazıları: retorik soru (Zar nije …?), abartma, ironi, üçleme, karşıtlık, güçlü son vurgu. Ölçülü kullanın; haberde yeri yoktur.',
      [['Čekali smo cijelu vječnost, a dobili – još jedan sastanak.', 'We waited an eternity and got – yet another meeting. // Wir warteten eine Ewigkeit und bekamen – noch eine Sitzung. // Bir ömür bekledik ve aldığımız şey – bir toplantı daha.']]),
    xa: 'o0 t1',
    x: [
      K('word_categorization', [['rhetorical question // rhetorische Frage // retorik soru', ['Zar nije očito?', 'Ko bi to još tolerisao?']], ['hyperbole // Hyperbel // abartma', ['Čekali smo vječnost.', 'Hiljadu puta sam to ponovila.']], ['contrast // Kontrast // karşıtlık', ['Ne trebaju nam obećanja, nego rezultati.', 'Malo riječi, mnogo posla.']]]),
      I('sentence_transformation', 'Make it a rhetorical question: “Vrijeme je da se nešto promijeni.” → Zar … // Mach eine rhetorische Frage: // Retorik soruya çevirin:', 'Zar nije vrijeme da se nešto promijeni?'),
      C('correct_sentence_selection', 'Which sentence would be out of place in a news report? // Welcher Satz passt nicht in eine Nachricht? // Hangi cümle bir habere uymaz?', ['Zar nije sramota da se most gradi deset godina?', 'Radovi na mostu počeli su 2016. godine.', 'Općina je najavila završetak radova za jesen.'], 0, { i: I3.reg3 }),
      C('scenario_decision', 'Your editor says your column has a rhetorical question in every sentence. What do you do? // Deine Redakteurin bemängelt zu viele rhetorische Fragen. // Editörünüz her cümlede retorik soru olduğunu söylüyor.', ['Zadržim jedno-dva najjača pitanja, ostalo pretvorim u tvrdnje s argumentima.', 'Dodam još pitanja.', 'Izbacim sve argumente.'], 0),
    ],
  },
  4: {
    i: 'Listen to an invented editor giving feedback on a draft column. // Hör eine erfundene Redakteurin, die Feedback zu einer Kolumne gibt. // Uydurma bir editörün köşe yazısı taslağına geri bildirimini dinleyin.',
    r: 'redakcija urednik',
    v: [
      n('urednica', 'f', 'urednice', 'editor (female) // die Redakteurin // editör (kadın)'),
      n('lektor', 'm', 'lektori', 'copy editor|proofreader // der Lektor|der Korrektor // redaktör|düzeltmen', { n: 'Feminine: lektorica. // Weiblich: lektorica. // Dişil: lektorica.' }),
      v('zaključiti broj', 'phrase', 'to close an issue (go to press) // eine Ausgabe abschließen // sayıyı kapatmak (baskıya vermek)'),
    ],
    s: [
      s('Broj zaključujemo u šest, pa tekst mora biti kod lektora do četiri.', 'We close the issue at six, so the text must be with the copy editor by four. // Wir schließen die Ausgabe um sechs ab, der Text muss bis vier beim Lektor sein. // Sayıyı altıda kapatıyoruz, metin dörde kadar redaktörde olmalı.', 'lektora'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the editor’s main criticism? // Was kritisiert die Redakteurin vor allem? // Editörün ana eleştirisi ne?', ['the point comes too late // die Pointe kommt zu spät // ana fikir çok geç geliyor', 'the text is too funny // zu lustig // çok komik', 'there are no sources // keine Quellen // kaynak yok'], 0, { i: LISTEN, a: 'Ovo je izmišljen razgovor u redakciji. Urednica: Pročitala sam kolumnu. Ideja je odlična, stil britak, ali poenta dolazi tek u zadnjem pasusu. Čitalac to ne zna i odustane na pola. Prebaci onu rečenicu o čekaonici na početak. I izbaci digresiju o tvom komšiji – zabavna je, ali odvlači pažnju. Autor: A naslov? Urednica: Naslov je dobar, ali nadnaslov je predug. Imaš do četiri sata, onda ide lektoru. Broj zaključujemo u šest.' }),
      C('speaker_intention', 'Why does the editor mention the reader who “gives up halfway”? // Warum erwähnt sie den Leser, der aufgibt? // Okurun yarıda bıraktığından neden bahsediyor?', ['to justify moving the main point to the start // um zu begründen, die Pointe nach vorne zu holen // ana fikri başa almayı gerekçelendirmek için', 'to praise the length // um die Länge zu loben // uzunluğu övmek için', 'to complain about readers // um sich über Leser zu beschweren // okurlardan şikâyet etmek için'], 0, { a: 'Poenta dolazi tek u zadnjem pasusu. Čitalac to ne zna i odustane na pola.' }),
      Z('listen_complete', 'Izbaci ___ o tvom komšiji – zabavna je, ali ___ pažnju.', ['digresiju', 'odvlači'], 'Cut the digression about your neighbour – it’s fun, but it distracts. // Streich den Exkurs über deinen Nachbarn – lustig, aber ablenkend. // Komşunla ilgili konu dışı kısmı çıkar – eğlenceli ama dikkati dağıtıyor.', { i: LISTEN, a: 'Izbaci digresiju o tvom komšiji – zabavna je, ali odvlači pažnju.' }),
      C('listen_select', 'By what time must the text go to the copy editor? // Bis wann muss der Text zum Lektor? // Metin saat kaça kadar redaktöre gitmeli?', ['by four // bis vier // dörde kadar', 'by six // bis sechs // altıya kadar', 'tomorrow // morgen // yarın'], 0, { a: 'Imaš do četiri sata, onda ide lektoru. Broj zaključujemo u šest.' }),
    ],
  },
  5: {
    i: 'Emphasis through word order and the vivid aorist: Tek tada shvatih …, Ni riječi nije rekao. // Betonung durch Wortstellung und lebhaften Aorist. // Söz dizimiyle vurgu ve canlı aorist.',
    r: 'inverzija naglasak',
    v: [
      v('tek tada', 'phrase', 'only then // erst dann // ancak o zaman'),
      v('ni manje ni više nego', 'phrase', 'no less than|nothing less than // nicht mehr und nicht weniger als // tam tamına|ne eksik ne fazla', { n: 'Expresses surprise at size or audacity. // Drückt Erstaunen aus. // Şaşkınlık bildirir.' }),
    ],
    s: [
      s('Tek tada shvatih da me niko nije ni slušao.', 'Only then did I realise that nobody had even been listening to me. // Erst da begriff ich, dass mir niemand zugehört hatte. // Ancak o zaman kimsenin beni dinlemediğini anladım.', 'Tek tada shvatih'),
      s('Za popravku jedne klupe općina je potrošila ni manje ni više nego tri mjeseca.', 'To repair one bench the municipality spent no less than three months. // Für die Reparatur einer Bank brauchte die Gemeinde ganze drei Monate. // Belediye tek bir bankı onarmak için tam üç ay harcadı.', 'ni manje ni više nego'),
    ],
    g: gn('bs-g-word-order-emphasis', 'Bosnian word order is free, so position carries emphasis. Fronting puts the focus first: Tu knjigu nisam pročitao (that book – not others). Negated objects in front sound strong: Ni riječi nije rekao. Particles mark focus: tek, upravo, baš, čak, ni … In columns and memoirs, a single aorist (shvatih, reče, nesta) in a perfect-tense text creates a vivid, sudden moment; use it rarely, it is literary. // Freie Wortstellung = Betonung durch Position: Tu knjigu nisam pročitao; Ni riječi nije rekao; Partikeln tek, upravo, baš, čak. Ein einzelner Aorist (shvatih) wirkt plötzlich und lebhaft – literarisch, sparsam einsetzen. // Serbest söz dizimi, konumla vurgu: Tu knjigu nisam pročitao; Ni riječi nije rekao; tek, upravo, baš, čak edatları. Tek bir aorist (shvatih) ani ve canlı bir an yaratır – edebîdir, az kullanın.',
      [['Upravo je to problem koji niko ne želi priznati.', 'That is exactly the problem nobody wants to admit. // Genau das ist das Problem, das niemand zugeben will. // İşte kimsenin kabul etmek istemediği sorun tam da bu.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Front the object for emphasis: “Nije rekao ni riječi.” → Ni riječi … // Objekt nach vorne: // Nesneyi başa alın:', 'Ni riječi nije rekao.'),
      I('sentence_transformation', 'Vivid aorist: “Tada sam shvatio da sam pogriješio.” → Tada … // Lebhafter Aorist: // Canlı aorist:', 'Tada shvatih da sam pogriješio.'),
      C('correct_sentence_selection', 'Which sentence stresses that it was exactly THIS street? // Welcher Satz betont genau DIESE Straße? // Hangi cümle tam olarak BU sokağı vurguluyor?', ['Baš ovu ulicu su zaboravili očistiti.', 'Zaboravili su očistiti ovu ulicu.', 'Ulicu su ovu zaboravili baš očistiti.'], 0),
      Z('affix_exercise', 'Aorist 1sg of “shvatiti”: Tada shvati___ istinu.', ['h :: h,o,m'], 'Then I realised the truth. // Da begriff ich die Wahrheit. // O zaman gerçeği anladım.'),
    ],
  },
  6: {
    i: 'Pitching a topic to an editor: angle, sources, length, deadline. // Einer Redakteurin ein Thema vorschlagen. // Editöre konu önermek.',
    v: [
      n('honorar', 'm', 'honorari', 'fee (for freelance work) // das Honorar // telif ücreti|ücret'),
      n('slobodna novinarka', 'f', 'slobodne novinarke', 'freelance journalist (female) // die freie Journalistin // serbest gazeteci (kadın)', { n: 'Masculine: slobodni novinar. // Männlich: slobodni novinar. // Eril: slobodni novinar.' }),
      v('iz drugog ugla', 'phrase', 'from a different angle // aus einem anderen Blickwinkel // farklı bir açıdan'),
    ],
    d: dl('Prijedlog teme // Themenvorschlag // Konu önerisi', 'Freelancer Amina calls editor Haris (invented). // Freiberuflerin Amina ruft Redakteur Haris an (erfunden). // Serbest gazeteci Amina, editör Haris’i arıyor (uydurma).', [
      ['Amina', 'Haris, imam prijedlog za subotnji dodatak: reportaža o mladima koji se vraćaju na selo i pokreću male farme.', 'Haris, I have a proposal for the Saturday supplement: a feature on young people moving back to villages and starting small farms. // Haris, ich habe einen Vorschlag für die Samstagsbeilage: eine Reportage über junge Leute, die aufs Land zurückkehren. // Haris, cumartesi eki için bir önerim var: köye dönüp küçük çiftlik kuran gençler üzerine bir röportaj.'],
      ['Haris', 'Lijepo, ali o tome smo već pisali. Šta je novo u tvojoj priči?', 'Nice, but we’ve already written about that. What’s new in your story? // Schön, aber darüber haben wir schon geschrieben. Was ist neu an deiner Geschichte? // Güzel ama bunu zaten yazdık. Senin hikâyende yeni olan ne?'],
      ['Amina', 'Gledam to iz drugog ugla: ne romantika sela, nego papirologija. Koliko im treba da registruju farmu, šta ih koči.', 'I’m looking at it from a different angle: not the romance of the village but the paperwork. How long it takes to register a farm, what holds them back. // Aus einem anderen Blickwinkel: nicht Dorfromantik, sondern Papierkram – wie lange die Registrierung dauert, was sie bremst. // Farklı bir açıdan bakıyorum: köy romantizmi değil, evrak işleri. Çiftliği kaydettirmek ne kadar sürüyor, onları ne engelliyor.'],
      ['Haris', 'E, to je već priča. Imaš li sagovornike koji će govoriti pod imenom?', 'Now that’s a story. Do you have interviewees who’ll speak on the record? // Das ist eine Geschichte. Hast du Gesprächspartner, die mit Namen sprechen? // İşte bu bir hikâye. İsmiyle konuşacak kaynakların var mı?'],
      ['Amina', 'Troje, i jednog službenika koji će objasniti proceduru. Mislila sam na devet hiljada znakova, s fotografijama.', 'Three, and one official who’ll explain the procedure. I was thinking of nine thousand characters, with photos. // Drei, und einen Beamten, der das Verfahren erklärt. Ich dachte an neuntausend Zeichen mit Fotos. // Üç kişi ve işlemi anlatacak bir memur. Fotoğraflarla birlikte dokuz bin karakter düşünüyordum.'],
      ['Haris', 'Dogovoreno. Rok je srijeda u podne, a za honorar ćemo se čuti s računovodstvom.', 'Agreed. Deadline is Wednesday noon; we’ll sort out the fee with accounting. // Abgemacht. Frist Mittwoch mittags, das Honorar klären wir mit der Buchhaltung. // Anlaştık. Son teslim çarşamba öğlen; ücreti muhasebeyle konuşuruz.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why is the editor hesitant at first? // Warum zögert der Redakteur zunächst? // Editör başta neden tereddüt ediyor?', ['the topic has already been covered // das Thema wurde schon behandelt // konu daha önce işlendi', 'the text is too long // zu lang // çok uzun', 'Amina is new // Amina ist neu // Amina yeni'], 0),
      C('dialogue_comprehension', 'What makes Amina’s angle new? // Was ist neu an Aminas Blickwinkel? // Amina’nın açısını yeni kılan ne?', ['focus on bureaucratic obstacles // Fokus auf bürokratische Hürden // bürokratik engellere odaklanma', 'romantic photos // romantische Fotos // romantik fotoğraflar', 'a famous interviewee // ein berühmter Gesprächspartner // ünlü bir konuk'], 0),
      R('roleplay', 'Pitch a feature to an editor: topic, new angle, sources, length, deadline. Respond to one objection. // Schlage eine Reportage vor und reagiere auf einen Einwand. // Bir röportaj önerin ve bir itiraza cevap verin.', [
        ['Urednica', 'Slušam, šta imaš za nas?', 'I’m listening, what have you got for us? // Ich höre, was hast du für uns? // Dinliyorum, bizim için neyin var?'],
        ['Ti', '…', true],
        ['Urednica', 'Zvuči zanimljivo, ali gdje su tu podaci? Ne želim tekst samo o utiscima.', 'Sounds interesting, but where is the data? I don’t want a text based only on impressions. // Klingt interessant, aber wo sind die Daten? Ich will keinen Text nur aus Eindrücken. // İlginç ama veriler nerede? Sadece izlenimlere dayalı bir metin istemiyorum.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: columns, feuilletons and a newspaper that kept printing during the siege of Sarajevo. // Kultur: Kolumnen, Feuilletons und eine Zeitung, die während der Belagerung erschien. // Kültür: köşe yazıları, tefrikalar ve kuşatma sırasında basılmaya devam eden bir gazete.',
    r: 'opsada dnevni-list',
    v: [
      v('uprkos svemu', 'phrase', 'despite everything // trotz allem // her şeye rağmen'),
    ],
    c: 'Regional journalism has a long tradition of the column and the feuilleton (feljton): short, personal, often ironic pieces between journalism and literature, and longer features published in instalments. Many well-known writers of the region also wrote for newspapers. A frequently cited example of journalistic persistence is the Sarajevo daily Oslobođenje, founded in 1943, which continued to appear throughout the siege of Sarajevo (1992–1995), even though its building was destroyed; the staff worked in improvised conditions and the paper received international recognition for this. Today Bosnian media include public broadcasters at state and entity level, private TV stations, daily newspapers and a large number of online portals; media literacy and fact-checking have become important topics. (Facts to be checked by a reviewer.) // Der regionale Journalismus kennt eine lange Tradition der Kolumne und des Feuilletons: kurze, persönliche, oft ironische Texte zwischen Journalismus und Literatur sowie längere Fortsetzungsreportagen. Viele bekannte Schriftsteller schrieben auch für Zeitungen. Ein oft genanntes Beispiel journalistischer Beharrlichkeit ist die Sarajevoer Tageszeitung Oslobođenje, 1943 gegründet, die während der gesamten Belagerung Sarajevos (1992–1995) erschien, obwohl ihr Gebäude zerstört wurde; dafür erhielt sie internationale Anerkennung. Heute gibt es öffentlich-rechtliche Sender auf Staats- und Entitätsebene, private Sender, Tageszeitungen und viele Onlineportale; Medienkompetenz und Faktencheck sind wichtige Themen. (Noch zu prüfen.) // Bölge gazeteciliğinde köşe yazısı ve tefrikanın (feljton) uzun bir geleneği vardır: gazetecilik ile edebiyat arasında kısa, kişisel, çoğu zaman ironik metinler ve bölümler hâlinde yayımlanan uzun yazılar. Bölgenin birçok tanınmış yazarı gazetelere de yazdı. Gazetecilikte direnişin sık anılan bir örneği, 1943’te kurulan ve binası yıkılmasına rağmen Saraybosna kuşatması (1992–1995) boyunca yayımlanmayı sürdüren Oslobođenje gazetesidir; bu nedenle uluslararası takdir gördü. Bugün Bosna medyasında devlet ve entite düzeyinde kamu yayıncıları, özel televizyonlar, günlük gazeteler ve çok sayıda haber portalı vardır; medya okuryazarlığı ve doğruluk kontrolü önemli konular hâline geldi. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Uprkos svemu, dnevni list je izlazio svaki dan i tokom opsade.', 'Despite everything, the daily paper came out every day, even during the siege. // Trotz allem erschien die Tageszeitung auch während der Belagerung täglich. // Her şeye rağmen gazete kuşatma sırasında da her gün çıktı.', 'Uprkos svemu'),
    ],
    xa: 'r0 t0',
    x: [
      C('true_false', 'According to the note, Oslobođenje stopped printing during the siege. // Laut Text stellte Oslobođenje das Erscheinen ein. // Notta, Oslobođenje’nin kuşatmada yayını durdurduğu yazıyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      C('specific_information', 'Which genre is described as being “between journalism and literature”? // Welche Gattung liegt zwischen Journalismus und Literatur? // Hangi tür gazetecilik ile edebiyat arasında?', ['the feuilleton // das Feuilleton // tefrika', 'the news report // die Nachricht // haber', 'the press release // die Pressemitteilung // basın bülteni'], 0),
      W('short_message', 'Write a short note (40–60 words) recommending a column or columnist you like (in any language) to a Bosnian friend: what is the style like and why do you read it? // Empfiehl einer bosnischen Freundin eine Kolumne (40–60 Wörter). // Bosnalı bir arkadaşınıza sevdiğiniz bir köşe yazısını önerin (40–60 kelime).', 40, 60, 'Draga Selma, moraš pročitati kolumne jedne njemačke novinarke koju pratim godinama. Piše kratko i britko, uvijek s ironijom, ali nikad zlobno. Najviše volim kako od sitnice iz svakodnevice napravi priču o cijelom društvu. Poslat ću ti link, pa mi reci šta misliš.', ck3('task', 'len'), { rubric: ['task', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write your own column (300–380 words). // Schreib deine eigene Kolumne (300–380 Wörter). // Kendi köşe yazınızı yazın (300–380 kelime).',
    r: 'za-kraj',
    v: [
      v('da se razumijemo', 'phrase', 'let’s be clear|don’t get me wrong // damit wir uns richtig verstehen // yanlış anlaşılmasın', { reg: 'informal' }),
    ],
    s: [
      s('Da se razumijemo: nemam ništa protiv turista, imam nešto protiv cijena.', 'Don’t get me wrong: I have nothing against tourists, I have something against the prices. // Damit wir uns richtig verstehen: Ich habe nichts gegen Touristen, sondern gegen die Preise. // Yanlış anlaşılmasın: turistlere karşı değilim, fiyatlara karşıyım.', 'Da se razumijemo'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a column (300–380 words) for a city weekly on a small everyday phenomenon that says something bigger about society (queues, noise, parking, coffee, phones …). Include: a striking opening, a personal example, a widening of the theme, at most two rhetorical devices per paragraph, a self-ironic or surprising punchline. Invented people must be marked as invented. // Schreib eine Kolumne (300–380 Wörter) über ein kleines Alltagsphänomen. // Gündelik küçük bir olgu üzerine köşe yazısı yazın (300–380 kelime).', 300, 380,
        'Kafa na brzinu\n\nU Sarajevu se kafa ne pije. Kafa se sjedi. To zna svako ko je pokušao „samo na brzinu“ popiti jednu s prijateljem i vratio se kući tri sata kasnije, s glavom punom tuđih planova, briga i politike.\n\nPrije neki dan sam, recimo, pozvala koleginicu (zovimo je Lejla – izmišljeno ime) na „pet minuta“. Pet minuta, kako se pokazalo, imaju u našem jeziku isto značenje kao „odmah“ na šalteru: rastegljivo do granica fizike. Prvih pet minuta smo pričale o poslu, drugih pet o djeci, a onda je, ni manje ni više nego, stigla i Lejlina sestra.\n\nDa se razumijemo: ne žalim se. Zar nije upravo to ono što nam stranci zavide? Imamo vremena jedni za druge. Ali u tom vremenu krije se i nešto manje lijepo. Za kafom rješavamo sve probleme – državne, gradske, komšijske – i ne riješimo nijedan. Kafa je postala naš parlament: mnogo se priča, malo se glasa.\n\nNe mislim da bi trebalo piti kafu iz papirne čaše dok trčimo na posao. To bi bio gubitak koji ne bi nadoknadio nijedan bruto domaći proizvod. Mislim samo da bismo ponekad mogli od kafe napraviti početak, a ne kraj razgovora. Da se, recimo, od ideje izrečene za stolom napravi poziv, mejl, peticija.\n\nZa kraj, priznajem: ovu kolumnu sam pisala u kafani. Trebalo mi je, naravno, „samo pet minuta“.',
        ck3('struct', 'Max. two rhetorical devices per paragraph; strong punchline. // Höchstens zwei Stilmittel pro Absatz; Pointe. // Paragraf başına en fazla iki üslup aracı; güçlü son.', 'fic', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Deliver a one-minute radio commentary. // Halte einen einminütigen Radiokommentar. // Bir dakikalık radyo yorumu yapın.',
    r: 'drugim-rijecima',
    v: [
      v('ostaje pitanje', 'phrase', 'the question remains // bleibt die Frage // geriye şu soru kalıyor'),
    ],
    s: [
      s('Drugim riječima, problem nije u novcu, nego u volji.', 'In other words, the problem is not money but will. // Mit anderen Worten: Das Problem ist nicht das Geld, sondern der Wille. // Başka bir deyişle sorun parada değil, iradede.', 'Drugim riječima'),
      s('Ostaje pitanje ko će preuzeti odgovornost.', 'The question remains who will take responsibility. // Bleibt die Frage, wer die Verantwortung übernimmt. // Geriye sorumluluğu kimin üstleneceği sorusu kalıyor.', 'Ostaje pitanje'),
    ],
    xa: 'r0 r1',
    x: [
      P('presentation', { q: 'Record a 60–90-second radio commentary on a local issue (real, described neutrally, or invented and marked as such): hook, one fact or example, your view, one rhetorical device, a final question. // Nimm einen Radiokommentar (60–90 Sekunden) auf. // 60–90 saniyelik bir radyo yorumu kaydedin.', m: 'Dobro jutro. Ovo je izmišljen primjer komentara. U našem gradu ove sedmice otvoren je novi parking s petsto mjesta. Lijepa vijest – za automobile. Za ljude manje: na tom mjestu je do prošle godine bio jedini park u naselju. Da se razumijemo, parkinga nedostaje i niko ne kaže da ga ne treba graditi. Ali zar je zaista bilo nemoguće naći drugu lokaciju? Drugim riječima, opet smo izabrali najlakše rješenje, a ne najbolje. Ostaje pitanje: kada ćemo, umjesto za automobile, početi planirati grad za ljude koji u njemu žive?' }, { rubric: ['task', 'structure', 'vocabulary', 'grammar'] }),
      P('read_aloud', { t: 'Zar nije vrijeme da, umjesto za automobile, počnemo planirati grad za ljude koji u njemu žive?' }, { i: 'Read aloud with the intonation of a rhetorical question. // Lies mit der Intonation einer rhetorischen Frage. // Retorik soru tonlamasıyla sesli okuyun.' }),
    ],
  },
  10: {
    i: 'Review: journalistic genres, stylistic devices, emphasis. // Wiederholung: Gattungen, Stilmittel, Betonung. // Tekrar: türler, üslup araçları, vurgu.',
    r: '*', xm: 6,
    s: [
      s('Tek tada shvatih da je glosa rekla više od cijelog uvodnika.', 'Only then did I realise that the gloss had said more than the whole editorial. // Erst da begriff ich, dass die Glosse mehr gesagt hatte als der ganze Leitartikel. // Ancak o zaman kısa yorumun bütün başyazıdan fazlasını söylediğini anladım.', 'glosa'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Prvi pasus vijesti, s odgovorima na pitanja ko, šta, gdje i kada, zove se ___.', ['lid', 'nadnaslov', 'feljton'], 0),
      I('sentence_transformation', 'Emphasis with “baš”: “Tebe su tražili.” → // Betonung mit „baš“: // “baš” ile vurgu:', 'Baš tebe su tražili.|Tražili su baš tebe.'),
      C('correct_sentence_selection', 'Which sentence contains hyperbole? // Welcher Satz enthält eine Hyperbel? // Hangi cümlede abartma var?', ['Hiljadu puta sam ti rekla da zaključaš vrata.', 'Rekla sam ti da zaključaš vrata.', 'Vrata su zaključana.'], 0),
      C('antonym_selection', 'angažovan tekst ↔ ?', ['ravnodušan tekst', 'britak tekst', 'kritičan tekst'], 0, { i: I3.ant }),
      I('vocabulary_recall', 'Bosnian word for “copy editor / proofreader”: // Bosnisches Wort für „Lektor“: // “Redaktör / düzeltmen” Boşnakça:', 'lektor|lektorica'),
    ],
  },
};
