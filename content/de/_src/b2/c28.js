const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R } = require('../h');

module.exports = {
  1: {
    i: "Art vocabulary: paintings, sculptures, exhibitions. // Sanat sözcükleri: tablolar, heykeller, sergiler. // Vokabular umjetnosti: slike, skulpture, izložbe.",
    v: [
      n('Gemälde', 'n', 'die Gemälde', "painting // tablo, resim // slika (ulje)"),
      n('Skulptur', 'f', 'die Skulpturen', "sculpture // heykel // skulptura"),
      n('Ausstellung', 'f', 'die Ausstellungen', "exhibition // sergi // izložba"),
      n('Künstlerin', 'f', 'die Künstlerinnen', "(female) artist // (kadın) sanatçı // umjetnica"),
      n('Kunstwerk', 'n', 'die Kunstwerke', "work of art // sanat eseri // umjetničko djelo"),
      n('Leinwand', 'f', 'die Leinwände', "canvas; screen // tuval; perde // platno"),
      n('Galerie', 'f', 'die Galerien', "gallery // galeri // galerija"),
      n('Sammlung', 'f', 'die Sammlungen', "collection // koleksiyon // zbirka|kolekcija"),
      w('zeitgenössisch', 'adjective', "contemporary // çağdaş // savremen"),
      n('Installation', 'f', 'die Installationen', "installation (art) // enstalasyon // instalacija"),
    ],
    r: 'museum farbe',
    s: [
      s('Die Ausstellung zeigt Gemälde und Skulpturen aus der Sammlung des Museums.', "The exhibition shows paintings and sculptures from the museum's collection. // Sergi müzenin koleksiyonundan tablolar ve heykeller sergiliyor. // Izložba prikazuje slike i skulpture iz muzejske zbirke.", 'Ausstellung'),
      s('Mit zeitgenössischer Kunst kann mein Vater wenig anfangen.', "My father can't do much with contemporary art. // Babam çağdaş sanatla pek ilgilenemiyor. // Moj otac ne zna baš šta bi sa savremenom umjetnošću.", 'zeitgenössischer'),
    ],
    x: [
      K('word_categorization', [['Kunstwerke', ['das Gemälde', 'die Skulptur', 'die Installation']], ['Orte', ['die Galerie', 'das Museum', 'das Atelier']], ['Personen', ['die Künstlerin', 'der Kurator', 'die Besucherin']]]),
      M('definition_matching', [['die Leinwand', 'Stoff, auf den man malt'], ['die Sammlung', 'viele Objekte, die jemand besitzt'], ['zeitgenössisch', 'aus der Gegenwart'], ['die Installation', 'Kunstwerk, das einen Raum gestaltet']]),
      C('vocabulary_in_context', 'Die neue ___ im Stadtmuseum ist nur bis Ende Mai zu sehen.', ['Ausstellung', 'Leinwand', 'Skulptur'], 0),
      C('multiple_choice_translation', 'Was bedeutet „das Kunstwerk“?', ['work of art', 'art school', 'artist'], 0),
    ],
  },
  2: {
    i: "An artist portrait: a painter whose works make everyday life visible (fictional artist). // Bir sanatçı portresi: eserleri gündelik hayatı görünür kılan bir ressam (kurgusal sanatçı). // Portret umjetnice: slikarka čija djela čine svakodnevicu vidljivom (izmišljena umjetnica).",
    g: ['de-g-relative-clauses-genitive', "dessen/deren = whose: eine Künstlerin, deren Werke … ; ein Dorf, dessen Bewohner … // dessen/deren = -in … -i olan. // dessen/deren = čiji/čija.",
      [['Mira Hadžić ist eine Malerin, deren Bilder Menschen bei der Arbeit zeigen.', "Mira Hadžić is a painter whose pictures show people at work. // Mira Hadžić, resimleri çalışan insanları gösteren bir ressam. // Mira Hadžić je slikarka čije slike prikazuju ljude na poslu."]]],
    v: [
      n('Atelier', 'n', 'die Ateliers', "studio (artist's) // atölye // atelje"),
      n('Motiv', 'n', 'die Motive', "motif, subject // motif, konu // motiv", { id: 'motiv-kunst' }),
      vb('darstellen', 'stellt dar|stellte dar|hat dargestellt', "to depict, to represent // tasvir etmek // prikazati"),
      w('unscheinbar', 'adjective', "inconspicuous // göze çarpmayan // neupadljiv"),
    ],
    r: 'kuenstlerin gemaelde ausstellung leinwand',
    rd: rd('Eine Künstlerin, deren Werke den Alltag zeigen', 'culture', `
Ein Porträt aus einem Kulturmagazin. Die Künstlerin Mira Hadžić und ihre Werke sind fiktiv.

Wer das Atelier von Mira Hadžić betritt, riecht zuerst Ölfarbe und Kaffee. Die Malerin, deren großformatige Bilder derzeit in einer Galerie in Leipzig zu sehen sind, arbeitet in einer ehemaligen Fabrikhalle, durch deren hohe Fenster viel Licht fällt.

Ihre Motive sind auf den ersten Blick unscheinbar: eine Busfahrerin in der Pause, ein Bäcker um vier Uhr morgens, zwei Pflegekräfte, die auf einem Balkon rauchen. „Mich interessieren Menschen, deren Arbeit wir täglich brauchen, aber kaum sehen“, sagt Hadžić.

Geboren wurde sie in einer bosnischen Kleinstadt, deren Industrie nach dem Krieg fast vollständig verschwand. Mit zwölf Jahren kam sie nach Deutschland. Ihr Vater, dessen Hände sie in einer frühen Serie immer wieder gemalt hat, arbeitete jahrzehntelang als Schweißer. „Seine Hände waren meine erste Schule“, sagt sie.

Technisch arbeitet Hadžić ganz klassisch: Öl auf Leinwand, oft monatelang an einem Bild. Doch ihre Darstellung ist alles andere als altmodisch. Die Figuren blicken die Betrachter direkt an, als wollten sie fragen: Und du – hast du mich bisher bemerkt?

Kritiker loben die Ruhe und Würde, die ihre Bilder ausstrahlen. Andere werfen ihr vor, die Arbeitswelt zu romantisieren. Hadžić nimmt das gelassen: „Wenn über meine Bilder gestritten wird, haben sie etwas bewirkt.“`,
      [['großformatig', "large-format // büyük boyutlu // velikog formata"], ['der Schweißer', "welder // kaynakçı // zavarivač"], ['ausstrahlen', "to radiate // yaymak // zračiti|odisati"], ['jemandem etwas vorwerfen', "to accuse someone of something // birini bir şeyle suçlamak // nekome nešto prigovoriti"], ['romantisieren', "to romanticize // romantikleştirmek // romantizirati"]],
      [
        q('main_idea', 'Worum geht es in dem (fiktiven) Porträt?', ['um eine Malerin, die Menschen bei alltäglicher Arbeit darstellt', 'um die Geschichte einer Fabrik', 'um eine Ausstellung über Kaffee'], 0),
        q('specific_information', 'Welche Menschen interessieren Hadžić besonders?', ['Menschen, deren Arbeit wir brauchen, aber kaum sehen', 'berühmte Politiker', 'andere Künstler'], 0),
        q('mc_comprehension', 'Was kritisieren manche an ihren Bildern?', ['Sie würden die Arbeitswelt romantisieren.', 'Sie seien zu klein.', 'Sie seien zu modern.'], 0),
        TF('Hadžić malt vor allem digital am Computer.', false),
        q('contextual_vocabulary', '„Seine Hände waren meine erste Schule“ bedeutet:', ['Sie hat durch das Malen der Hände ihres Vaters viel gelernt.', 'Ihr Vater war Lehrer.', 'Sie ging nicht zur Schule.'], 0),
      ]),
    x: [
      C('case_selection', 'Ihr Vater, ___ Hände sie gemalt hat, war Schweißer.', ['dessen', 'deren', 'dem'], 0),
    ],
  },
  3: {
    i: "dessen and deren: choosing the right form. // dessen ve deren: doğru biçimi seçmek. // dessen i deren: izbor pravog oblika.",
    g: ['de-g-relative-clauses-genitive', "Look at the owner: masculine/neuter → dessen, feminine/plural → deren. The following noun has no article: der Maler, dessen Bilder … // Sahibe bakın: eril/nötr → dessen, dişil/çoğul → deren. // Gledajte vlasnika: muški/srednji → dessen, ženski/množina → deren.",
      [['Das Orchester, dessen Dirigentin erst 29 ist, tourt durch Europa.', "The orchestra whose conductor is only 29 is touring Europe. // Şefi henüz 29 yaşında olan orkestra Avrupa turnesinde. // Orkestar čija dirigentica ima tek 29 godina ide na turneju po Evropi."]]],
    v: [
      n('Dirigentin', 'f', 'die Dirigentinnen', "(female) conductor // (kadın) orkestra şefi // dirigentica"),
      n('Orchester', 'n', 'die Orchester', "orchestra // orkestra // orkestar"),
      n('Bildhauer', 'm', 'die Bildhauer', "sculptor // heykeltıraş // kipar"),
    ],
    r: 'skulptur sammlung galerie',
    s: [
      s('Der Bildhauer, dessen Skulpturen im Park stehen, wohnt gleich nebenan.', "The sculptor whose sculptures stand in the park lives right next door. // Heykelleri parkta duran heykeltıraş hemen yan tarafta oturuyor. // Kipar čije skulpture stoje u parku živi odmah pored.", 'dessen'),
    ],
    x: [
      C('case_selection', 'Die Galerie, ___ Besitzerin ich kenne, sucht Praktikanten.', ['deren', 'dessen', 'die'], 0),
      C('case_selection', 'Die Musiker, ___ Instrumente gestohlen wurden, sagten das Konzert ab.', ['deren', 'dessen', 'denen'], 0),
      C('case_selection', 'Das Theater, ___ Intendant zurückgetreten ist, sucht einen Nachfolger.', ['dessen', 'deren', 'das'], 0),
      I('sentence_transformation', 'Verbinden Sie: Der Bildhauer gibt heute ein Interview. Seine Werke sind sehr bekannt.', ['Der Bildhauer, dessen Werke sehr bekannt sind, gibt heute ein Interview.']),
      I('sentence_transformation', 'Verbinden Sie: Wir besuchen die Sängerin. Ihr neues Album ist gerade erschienen.', ['Wir besuchen die Sängerin, deren neues Album gerade erschienen ist.']),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Die Autorin, deren neuer Roman gelobt wird, liest morgen.', 'Die Autorin, deren der neue Roman gelobt wird, liest morgen.', 'Die Autorin, dessen neuer Roman gelobt wird, liest morgen.'], 0),
    ],
  },
  4: {
    i: "Describing a picture: foreground, background, effect. // Bir resmi betimlemek: ön plan, arka plan, etki. // Opisivanje slike: prednji plan, pozadina, djelovanje.",
    v: [
      n('Vordergrund', 'm', 'die Vordergründe', "foreground // ön plan // prednji plan"),
      n('Hintergrund', 'm', 'die Hintergründe', "background // arka plan // pozadina", { id: 'hintergrund-bild' }),
      n('Betrachter', 'm', 'die Betrachter', "viewer, observer // izleyici // posmatrač"),
      w('am linken Bildrand', 'phrase', "at the left edge of the picture // resmin sol kenarında // na lijevom rubu slike"),
      vb('wirken', 'wirkt|wirkte|hat gewirkt', "to seem, to have an effect // etki bırakmak, görünmek // djelovati", { id: 'wirken-eindruck' }),
      w('düster', 'adjective', "gloomy, dark // kasvetli // mračan|sumoran"),
    ],
    r: 'gemaelde motiv-kunst darstellen',
    s: [
      s('Im Vordergrund sieht man eine Frau, die aus dem Fenster schaut; der Hintergrund wirkt eher düster.', "In the foreground you see a woman looking out of the window; the background seems rather gloomy. // Ön planda pencereden bakan bir kadın görülüyor; arka plan oldukça kasvetli görünüyor. // U prednjem planu vidi se žena koja gleda kroz prozor; pozadina djeluje prilično mračno.", 'Vordergrund'),
    ],
    x: [
      O('sentence_ordering', 'Ordnen Sie eine Bildbeschreibung sinnvoll.', 'Auf dem Bild sieht man eine Straße bei Nacht. || Im Vordergrund steht ein Mann mit Regenschirm. || Im Hintergrund erkennt man beleuchtete Fenster. || Die Farben sind kühl, vor allem Blau und Grau. || Auf mich wirkt das Bild einsam, aber auch ruhig.', { unit: 'sentence' }),
      M('word_matching', [['Was?', 'Auf dem Bild sieht man …'], ['Wo?', 'Im Vordergrund / Am rechten Bildrand …'], ['Wie?', 'Die Farben sind warm / kühl …'], ['Wirkung', 'Auf mich wirkt das Bild …']]),
      P('describe_image', { q: 'Beschreiben Sie ein Bild oder Foto, das Sie mögen (z. B. ein Foto auf Ihrem Handy oder ein Bild in Ihrer Wohnung): Was sieht man im Vordergrund und im Hintergrund? Welche Farben? Wie wirkt es auf Sie?', model: 'Auf dem Foto sieht man einen kleinen Hafen am Abend. Im Vordergrund liegen zwei Fischerboote, im Hintergrund erkennt man Hügel und ein paar Häuser. Die Farben sind warm – Orange und Gold vom Sonnenuntergang. Auf mich wirkt das Bild friedlich, ein bisschen wie Urlaub.' }, { hint: 'Auf dem Bild sieht man … / Im Vordergrund … / Im Hintergrund … / Auf mich wirkt … // Resimde … görülüyor / Ön planda … / Arka planda … / Bana … etki bırakıyor // Na slici se vidi … / U prednjem planu … / U pozadini … / Na mene djeluje …' }),
      C('vocabulary_in_context', 'Das Bild ist sehr dunkel – es ___ fast bedrohlich.', ['wirkt', 'stellt', 'malt'], 0),
    ],
  },
  5: {
    i: "Prepositions with dessen/deren: die Stadt, in deren Zentrum … // Edatlarla dessen/deren. // Prijedlozi s dessen/deren.",
    g: ['de-g-relative-clauses-genitive', "Preposition + dessen/deren + noun (without article): die Stadt, in deren Zentrum das Museum liegt; der Komponist, mit dessen Musik der Film beginnt. Adjectives take strong endings: in dessen neuem Film. // Edat + dessen/deren + artikelsiz isim. // Prijedlog + dessen/deren + imenica bez člana.",
      [['Der Regisseur, in dessen neuem Film sie mitspielt, ist sehr anspruchsvoll.', "The director in whose new film she is acting is very demanding. // Yeni filminde oynadığı yönetmen çok titiz. // Režiser u čijem novom filmu ona glumi vrlo je zahtjevan."]]],
    v: [
      n('Komponistin', 'f', 'die Komponistinnen', "(female) composer // (kadın) besteci // kompozitorka"),
      n('Uraufführung', 'f', 'die Uraufführungen', "world premiere, first performance // ilk gösterim // praizvedba"),
      w('anspruchsvoll', 'adjective', "demanding, sophisticated // zahmetli, titiz, nitelikli // zahtjevan"),
    ],
    r: 'orchester dirigentin regisseur',
    s: [
      s('Das ist die Komponistin, zu deren Uraufführung über tausend Menschen kamen.', "That is the composer to whose premiere over a thousand people came. // Bu, ilk gösterimine binden fazla kişinin geldiği besteci. // To je kompozitorka na čiju je praizvedbu došlo preko hiljadu ljudi.", 'zu deren'),
    ],
    x: [
      Z('fill_blank', 'Die Stadt, in ___ Altstadt das Festival stattfindet, ist klein.', [['deren', ['deren', 'dessen', 'der']]]),
      Z('fill_blank', 'Der Pianist, mit ___ Hilfe wir das Konzert organisiert haben, ist sehr bekannt.', [['dessen', ['dessen', 'deren', 'dem']]]),
      Z('multiple_blanks', 'Das Theater, in ___ ___ Saal (groß) 800 Plätze sind, wird renoviert.', [['dessen', ['dessen', 'deren', 'dem']], ['großem', ['großem', 'großen', 'große']]]),
      O('word_ordering', 'Bilden Sie den Relativsatz.', 'die Künstlerin, || von || deren || Bildern || ich || begeistert || bin'),
      I('sentence_transformation', 'Verbinden Sie: Das Museum liegt am Fluss. In seinem Garten stehen Skulpturen.', ['Das Museum, in dessen Garten Skulpturen stehen, liegt am Fluss.']),
    ],
  },
  6: {
    i: "Premiere at the city theatre: listening to a radio review (fictional production). // Şehir tiyatrosunda prömiyer: bir radyo eleştirisini dinlemek (kurgusal oyun). // Premijera u gradskom pozorištu: slušanje radio-kritike (izmišljena predstava).",
    v: [
      n('Inszenierung', 'f', 'die Inszenierungen', "production, staging // sahneleme // režija|postavka"),
      n('Bühne', 'f', 'die Bühnen', "stage // sahne // pozornica|scena"),
      n('Ensemble', 'n', 'die Ensembles', "ensemble, cast // topluluk, kadro // ansambl"),
      n('Bühnenbild', 'n', 'die Bühnenbilder', "stage design, set // sahne dekoru // scenografija"),
      w('überzeugend', 'adjective', "convincing // ikna edici // uvjerljiv"),
    ],
    r: 'premiere publikum regisseur',
    d: dl("Premiere am Stadttheater // Şehir tiyatrosunda prömiyer // Premijera u gradskom pozorištu", "A radio culture programme: the presenter talks to critic Tobias Wendt about last night's premiere. The production is fictional. // Bir radyo kültür programı: sunucu, eleştirmen Tobias Wendt ile dün akşamki prömiyer hakkında konuşuyor. Oyun kurgusaldır. // Radio-emisija o kulturi: voditeljica razgovara s kritičarem Tobiasom Wendtom o sinoćnjoj premijeri. Predstava je izmišljena.", [
      ['Moderatorin', 'Herr Wendt, Sie waren gestern bei der Premiere von „Das Haus am Kanal“. Wie war Ihr Eindruck?', "Mr Wendt, you were at the premiere of 'The House on the Canal' yesterday. What was your impression? // Bay Wendt, dün 'Kanaldaki Ev'in prömiyerindeydiniz. İzleniminiz nasıldı? // Gospodine Wendt, jučer ste bili na premijeri 'Kuće na kanalu'. Kakav je Vaš utisak?"],
      ['Kritiker', 'Zwiespältig. Die Regisseurin, deren letzte Inszenierung ja viel gelobt wurde, hat sich wieder viel vorgenommen: ein Familiendrama über drei Generationen, in nur zwei Stunden.', "Mixed. The director, whose last production was highly praised, has once again taken on a lot: a family drama across three generations, in only two hours. // Karışık. Son sahnelemesi çok övülen yönetmen yine çok iddialı bir işe girişmiş: üç kuşağı anlatan bir aile draması, sadece iki saatte. // Podvojen. Režiserka, čija je posljednja predstava bila jako hvaljena, ponovo je mnogo zagrizla: porodična drama kroz tri generacije, u samo dva sata."],
      ['Moderatorin', 'Was hat Sie überzeugt?', "What convinced you? // Sizi ne ikna etti? // Šta Vas je uvjerilo?"],
      ['Kritiker', 'Ganz klar das Ensemble. Vor allem die Darstellerin der Großmutter spielt so überzeugend, dass es im Saal mehrmals völlig still wurde. Und das Bühnenbild ist großartig: Das Haus dreht sich, sodass man in alle Räume gleichzeitig schauen kann.', "Clearly the cast. Above all the actress playing the grandmother is so convincing that the auditorium fell completely silent several times. And the set is magnificent: the house revolves so that you can look into all the rooms at once. // Kesinlikle oyuncu kadrosu. Özellikle büyükanneyi oynayan oyuncu o kadar inandırıcı ki salon birkaç kez tamamen sessizliğe gömüldü. Sahne dekoru da muhteşem: Ev dönüyor, böylece bütün odalara aynı anda bakılabiliyor. // Jasno, ansambl. Prije svega glumica koja igra baku toliko je uvjerljiva da je u sali nekoliko puta zavladala potpuna tišina. A scenografija je sjajna: kuća se okreće tako da se može gledati u sve sobe istovremeno."],
      ['Moderatorin', 'Und die Schwächen?', "And the weaknesses? // Peki zayıf yönleri? // A slabosti?"],
      ['Kritiker', 'Die zweite Hälfte ist zu lang und zu laut. Die Regie traut dem Publikum offenbar nicht zu, Zwischentöne selbst zu erkennen. Da hätte man gut zwanzig Minuten streichen können.', "The second half is too long and too loud. The director apparently doesn't trust the audience to recognise nuances themselves. Twenty minutes could easily have been cut. // İkinci yarı fazla uzun ve fazla gürültülü. Yönetmen seyircinin nüansları kendisinin fark edebileceğine güvenmiyor gibi. Rahatlıkla yirmi dakika kısaltılabilirdi. // Druga polovina je preduga i preglasna. Režija očito ne vjeruje publici da sama prepozna nijanse. Dobrih dvadeset minuta moglo se izbaciti."],
      ['Moderatorin', 'Also: hingehen oder nicht?', "So: go or not? // Yani: gidilmeli mi, gidilmemeli mi? // Dakle: ići ili ne?"],
      ['Kritiker', 'Hingehen – schon wegen der Großmutter. Aber vielleicht einen Kaffee in der Pause trinken.', "Go – if only for the grandmother. But maybe have a coffee in the interval. // Gidin – en azından büyükanne için. Ama arada bir kahve için belki. // Idite – već zbog bake. Ali možda popijte kafu u pauzi."],
    ]),
    x: [
      C('dialogue_comprehension', 'Wie bewertet der Kritiker die Inszenierung insgesamt?', ['zwiespältig, aber eher positiv – er empfiehlt den Besuch', 'völlig negativ', 'ohne jede Kritik'], 0),
      C('listen_select', 'Was ist am Bühnenbild besonders?', ['Das Haus dreht sich.', 'Es gibt gar kein Bühnenbild.', 'Es spielt im Freien.'], 0),
      M('listen_match', [['das Ensemble', 'überzeugend, vor allem die Großmutter'], ['das Bühnenbild', 'großartig, das Haus dreht sich'], ['die zweite Hälfte', 'zu lang und zu laut']]),
      C('speaker_intention', 'Was meint der Kritiker mit „vielleicht einen Kaffee in der Pause trinken“?', ['Die zweite Hälfte ist anstrengend lang.', 'Der Kaffee im Theater ist gut.', 'Die Pause ist zu kurz.'], 0),
      Z('listen_complete', 'Die Regisseurin, ___ letzte Inszenierung viel gelobt wurde, hat sich wieder viel vorgenommen.', [['deren', ['deren', 'dessen', 'die']]]),
    ],
  },
  7: {
    i: "Is that art or can it go? A discussion at an exhibition. // Bu sanat mı yoksa atılabilir mi? Bir sergide tartışma. // Je li to umjetnost ili može u smeće? Rasprava na izložbi.",
    v: [
      w('provokant', 'adjective', "provocative // kışkırtıcı // provokativan"),
      vb('auslösen', 'löst aus|löste aus|hat ausgelöst', "to trigger, to provoke // tetiklemek, yol açmak // izazvati|pokrenuti"),
      n('Geschmackssache', 'f', '(kein Plural)', "matter of taste // zevk meselesi // stvar ukusa"),
      w('beliebig', 'adjective', "arbitrary, random // gelişigüzel // proizvoljan"),
    ],
    r: 'installation zeitgenoessisch kunstwerk',
    d: dl("Ist das Kunst oder kann das weg? // Bu sanat mı yoksa atılabilir mi? // Je li to umjetnost ili može u smeće?", "Father and daughter, Bernd and Ida, in front of an installation in a museum of contemporary art. // Baba ve kızı, Bernd ve Ida, bir çağdaş sanat müzesinde bir enstalasyonun önünde. // Otac i kći, Bernd i Ida, ispred instalacije u muzeju savremene umjetnosti.", [
      ['Bernd', 'Ein Stapel alter Stühle und eine Glühbirne. Ehrlich, Ida – ist das Kunst oder kann das weg?', "A pile of old chairs and a light bulb. Honestly, Ida – is that art or can it go? // Bir yığın eski sandalye ve bir ampul. Açıkçası Ida – bu sanat mı, yoksa atılabilir mi? // Gomila starih stolica i sijalica. Iskreno, Ida – je li to umjetnost ili može u smeće?"],
      ['Ida', 'Papa! Lies doch erst mal den Text an der Wand. Die Stühle stammen aus einer Schule, deren Gebäude abgerissen wurde.', "Dad! Read the text on the wall first. The chairs come from a school whose building was demolished. // Baba! Önce duvardaki yazıyı oku. Sandalyeler binası yıkılan bir okuldan geliyor. // Tata! Prvo pročitaj tekst na zidu. Stolice potiču iz škole čija je zgrada srušena."],
      ['Bernd', 'Schön und gut. Aber wenn ich die Stühle in meinen Keller stelle, ist es Gerümpel. Hier ist es plötzlich Kunst?', "That's all very well. But if I put the chairs in my cellar, it's junk. Here it's suddenly art? // Hepsi güzel. Ama sandalyeleri bodrumuma koysam hurda olur. Burada birden sanat mı oluyor? // Lijepo i dobro. Ali ako stolice stavim u svoj podrum, to je krš. Ovdje je odjednom umjetnost?"],
      ['Ida', 'Genau darum geht es ja. Der Ort und die Geschichte verändern, wie wir etwas sehen. Ich finde, es löst ziemlich viel aus – du regst dich ja auch schon auf.', "That's exactly the point. The place and the story change how we see something. I think it triggers quite a lot – you're already getting worked up, after all. // Mesele tam da bu. Mekân ve hikâye bir şeyi nasıl gördüğümüzü değiştiriyor. Bence epey bir şey uyandırıyor – sen de zaten sinirlenmeye başladın. // Upravo o tome se i radi. Mjesto i priča mijenjaju kako nešto vidimo. Mislim da izaziva dosta toga – pa i ti se već nerviraš."],
      ['Bernd', 'Ha, eins zu null für dich. Trotzdem wirkt das auf mich ziemlich beliebig. Da gefällt mir ein ordentliches Gemälde besser.', "Ha, one-nil to you. Still, it seems rather arbitrary to me. I prefer a proper painting. // Ha, bir sıfır öndesin. Yine de bana oldukça gelişigüzel geliyor. Ben düzgün bir tabloyu daha çok severim. // Ha, jedan nula za tebe. Ipak mi to djeluje prilično proizvoljno. Više mi se sviđa pošteno ulje na platnu."],
      ['Ida', 'Ist ja auch Geschmackssache. Aber gib zu: An die Stühle wirst du dich länger erinnern als an viele Landschaftsbilder.', "It's a matter of taste, after all. But admit it: you'll remember the chairs longer than many landscape paintings. // Zevk meselesi tabii. Ama kabul et: Sandalyeleri birçok manzara resminden daha uzun hatırlayacaksın. // Pa i stvar je ukusa. Ali priznaj: stolice ćeš pamtiti duže nego mnoge pejzaže."],
      ['Bernd', 'Das ist leider wahr. Komm, jetzt brauche ich einen Kaffee – in einem ganz normalen Café.', "Unfortunately that's true. Come on, now I need a coffee – in a perfectly normal café. // Maalesef doğru. Hadi, şimdi bir kahveye ihtiyacım var – tamamen normal bir kafede. // Nažalost, to je tačno. Hajde, sad mi treba kafa – u sasvim običnom kafiću."],
    ]),
    x: [
      C('dialogue_comprehension', 'Woher stammen die Stühle?', ['aus einer Schule, deren Gebäude abgerissen wurde', 'aus Bernds Keller', 'aus einem Möbelgeschäft'], 0),
      C('speaker_intention', 'Was meint Bernd mit „eins zu null für dich“?', ['Er gibt zu, dass Ida einen guten Punkt gemacht hat.', 'Er spricht über Fußball.', 'Er will das Museum verlassen.'], 0),
      C('true_false', 'Bernd ändert am Ende vollständig seine Meinung über die Installation.', ['richtig', 'falsch'], 1),
      R('roleplay', "You are at an exhibition with a friend who finds a modern artwork pointless. Defend the work politely but give your own view as well. // Modern bir eseri anlamsız bulan bir arkadaşınızla sergidesiniz. Eseri kibarca savunun ama kendi görüşünüzü de söyleyin. // Na izložbi ste s prijateljem kojem je moderno djelo besmisleno. Ljubazno branite djelo, ali iznesite i svoje mišljenje.", [
        ['Freund', 'Eine leere weiße Leinwand. Das könnte ich auch!', "An empty white canvas. I could do that too! // Boş beyaz bir tuval. Bunu ben de yapardım! // Prazno bijelo platno. To bih i ja mogao!"],
        { learner: true, speaker: 'Sie', t: 'Vielleicht – aber du hast es nicht gemacht. Ich finde, das Bild stellt eine interessante Frage: Was erwarten wir eigentlich von Kunst?' },
        ['Freund', 'Na ja, ich erwarte, dass man etwas erkennen kann.', "Well, I expect to be able to recognise something. // Şey, bir şey tanıyabilmeyi beklerim. // Pa, očekujem da se nešto može prepoznati."],
        { learner: true, speaker: 'Sie', t: 'Das verstehe ich. Mir persönlich gefallen auch Bilder mit Motiven besser, aber das hier ist eben Geschmackssache.' },
      ]),
    ],
  },
  8: {
    i: "State theatres and cultural funding: who pays for culture? // Devlet tiyatroları ve kültür desteği: kültürün parasını kim öder? // Državna pozorišta i finansiranje kulture: ko plaća kulturu?",
    v: [
      n('Kulturförderung', 'f', '(kein Plural)', "cultural funding // kültür desteği // finansiranje kulture"),
      n('Zuschuss', 'm', 'die Zuschüsse', "subsidy, grant // sübvansiyon, ödenek // subvencija|dotacija"),
      n('Kommune', 'f', 'die Kommunen', "municipality // belediye, yerel yönetim // općina"),
      vb('finanzieren', 'finanziert|finanzierte|hat finanziert', "to finance // finanse etmek // finansirati"),
      n('Eintrittskarte', 'f', 'die Eintrittskarten', "admission ticket // giriş bileti // ulaznica"),
      w('öffentlich gefördert', 'phrase', "publicly funded // kamu tarafından desteklenen // javno finansiran"),
    ],
    r: 'foerderung theater oper orchester',
    rd: rd('Staatstheater und Kulturförderung', 'culture', `
Deutschland hat eine außergewöhnlich dichte Theater- und Orchesterlandschaft. Auch in mittelgroßen Städten gibt es oft ein eigenes Stadttheater mit festem Ensemble, das Schauspiel, Oper und Ballett anbietet. Ähnlich ist die Situation in Österreich, wo traditionsreiche Häuser ebenfalls öffentlich gefördert werden.

Möglich ist das nur durch öffentliche Zuschüsse. Die Einnahmen aus Eintrittskarten decken bei vielen Bühnen nur einen kleineren Teil der Kosten. Den Großteil tragen die Länder und Kommunen; in Deutschland sind Kultur und Bildung nämlich vor allem Ländersache, man spricht von der „Kulturhoheit der Länder“. Der Bund fördert zusätzlich einzelne Einrichtungen und Projekte.

Über diese Förderung wird regelmäßig gestritten. Befürworter argumentieren, dass Kultur ein öffentliches Gut sei, das allen zugänglich sein müsse – unabhängig vom Geldbeutel. Ohne Zuschüsse wären Eintrittskarten so teuer, dass nur Wohlhabende ins Theater gehen könnten. Außerdem mache ein lebendiges Kulturangebot Städte attraktiv.

Kritiker halten dagegen, dass vor allem ein gebildetes Publikum profitiere, dessen Einkommen ohnehin überdurchschnittlich sei. Warum sollten alle Steuerzahler für die Oper zahlen, die viele nie besuchen? Sie fordern, mehr Geld in Kulturangebote zu stecken, die breitere Bevölkerungsschichten erreichen, etwa in Stadtteilprojekte oder kulturelle Bildung an Schulen.

Viele Häuser reagieren darauf mit günstigen Tickets für junge Menschen, Vorstellungen in Schulen oder Theaterprojekten, an denen Laien mitwirken.`,
      [['die Theaterlandschaft', "theatre scene, theatre landscape // tiyatro ortamı // pozorišni pejzaž"], ['die Hoheit', "sovereignty, jurisdiction // egemenlik, yetki // nadležnost|suverenitet"], ['der Befürworter', "supporter, advocate // destekçi // zagovornik"], ['zugänglich', "accessible // erişilebilir // dostupan"], ['mitwirken', "to take part, to contribute // katılmak, katkıda bulunmak // učestvovati"]],
      [
        q('main_idea', 'Worum geht es im Text?', ['um die öffentliche Finanzierung von Theatern und die Debatte darüber', 'um die Geschichte einer Oper', 'um die Preise von Kinokarten'], 0),
        q('specific_information', 'Wer trägt in Deutschland den Großteil der Kosten?', ['die Länder und Kommunen', 'nur die Zuschauer', 'private Firmen'], 0),
        q('mc_comprehension', 'Was ist ein Argument der Kritiker?', ['Von der Förderung profitiert vor allem ein gut verdienendes, gebildetes Publikum.', 'Theater sind zu klein.', 'Es gibt zu wenige Opern.'], 0),
        TF('Laut Text decken die Eintrittskarten bei vielen Bühnen den größten Teil der Kosten.', false),
        q('contextual_vocabulary', '„unabhängig vom Geldbeutel“ bedeutet:', ['egal, wie viel Geld man hat', 'ohne Portemonnaie', 'mit eigenem Geld'], 0),
      ]),
    x: [
      K('word_categorization', [['pro Förderung', ['Kultur ist ein öffentliches Gut.', 'Tickets bleiben bezahlbar.', 'Städte werden attraktiver.']], ['contra / Kritik', ['Vor allem Wohlhabende profitieren.', 'Viele Steuerzahler gehen nie in die Oper.']]]),
      P('answer_spoken_question', { q: 'Sollte der Staat Theater und Opern mit Steuergeld unterstützen? Nehmen Sie differenziert Stellung.', model: 'Im Prinzip finde ich die Förderung richtig, weil Kultur sonst nur für Reiche bezahlbar wäre. Allerdings würde ich darauf achten, dass auch Menschen erreicht werden, die bisher nie ins Theater gehen – zum Beispiel durch Projekte an Schulen.' }, { hint: 'Im Prinzip … , allerdings … // Prensipte … , ancak … // U principu … , ali …' }),
    ],
  },
  9: {
    i: "Writing an exhibition review. // Bir sergi eleştirisi yazmak. // Pisanje kritike izložbe.",
    g: ['de-g-relative-clauses-genitive', "Reviews often use dessen/deren to add information compactly: Die Fotografin, deren Bilder …; ein Raum, in dessen Mitte … // Eleştirilerde dessen/deren bilgiyi kısa yoldan ekler. // Kritike često koriste dessen/deren za sažeto dodavanje informacija.",
      [['Besonders gelungen ist der letzte Raum, in dessen Mitte eine riesige Installation aus Glas steht.', "Particularly successful is the last room, in the middle of which there is a huge glass installation. // Özellikle başarılı olan, ortasında camdan dev bir enstalasyonun durduğu son oda. // Posebno uspjela je posljednja prostorija, u čijoj sredini stoji ogromna staklena instalacija."]]],
    v: [n('Kritik', 'f', 'die Kritiken', "review (of a work) // eleştiri yazısı // kritika|recenzija", { id: 'kritik-rezension' }), w('sehenswert', 'adjective', "worth seeing // görülmeye değer // vrijedan pogleda")],
    r: 'ausstellung kuenstlerin ueberzeugend zeitgenoessisch wirken-eindruck',
    x: [
      W('essay', "Write a review of an exhibition you visited (real or imagined; if imagined, say so) for a city magazine (170–210 words): introduction (what, where, until when), description of two works, your evaluation (strengths and weaknesses), recommendation. Use at least three relative clauses with dessen/deren. // Ziyaret ettiğiniz bir sergi için (gerçek ya da hayalî; hayalîyse belirtin) bir şehir dergisine eleştiri yazın (170–210 sözcük). // Napišite kritiku izložbe koju ste posjetili (stvarne ili zamišljene; ako je zamišljena, navedite to) za gradski časopis (170–210 riječi).", 170, 210, ['task', 'structure', 'grammar', 'vocabulary', 'coherence'],
        'Zwischen Licht und Beton (fiktive Ausstellung)\n\nNoch bis Ende Juni zeigt die Städtische Galerie die Ausstellung „Zwischen Licht und Beton“ mit Fotografien und Installationen zum Thema Stadt. Im Mittelpunkt steht die junge Fotografin Lina Brandt, deren Arbeiten hier zum ersten Mal in einer Einzelausstellung zu sehen sind.\n\nGleich im ersten Raum hängt eine Serie über ein Hochhaus, dessen Bewohner Brandt ein Jahr lang begleitet hat. Die Porträts sind ruhig und genau; man spürt das Vertrauen, das zwischen Fotografin und Menschen entstanden ist. Besonders beeindruckend ist der letzte Raum, in dessen Mitte eine Installation aus alten Fenstern steht, durch die man auf projizierte Stadtansichten blickt.\n\nNicht alles überzeugt: Einige Texte an den Wänden sind so theoretisch, dass sie die Bilder eher verdecken als erklären. Auch wirkt der mittlere Raum etwas überfüllt.\n\nInsgesamt ist die Ausstellung jedoch sehenswert – gerade für Menschen, deren Bild von „ihrer“ Stadt sich vielleicht verändern darf. Planen Sie etwa eine Stunde ein.',
        ["what, where, until when // ne, nerede, ne zamana kadar // šta, gdje, do kada", "two works described // iki eser betimlendi // opisana dva djela", "strengths and weaknesses // güçlü ve zayıf yönler // jake i slabe strane", "recommendation // öneri // preporuka", "three relative clauses with dessen/deren // dessen/deren ile üç ilgi cümlesi // tri odnosne rečenice s dessen/deren", "mark if imagined // hayalîyse belirtin // označite ako je zamišljeno"]),
    ],
  },
  10: {
    i: "Review: art, culture and relative clauses. // Tekrar: sanat, kültür ve ilgi cümleleri. // Ponavljanje: umjetnost, kultura i odnosne rečenice.",
    g: ['de-g-relative-clauses', "Relative pronoun = gender/number of the noun + case in the relative clause: der Film, den ich gesehen habe; die Sängerin, der ich zugehört habe; das Museum, dessen Sammlung … // İlgi zamiri: ismin cinsiyeti/sayısı + ilgi cümlesindeki hâl. // Odnosna zamjenica: rod/broj imenice + padež u odnosnoj rečenici.",
      [['Das ist der Schauspieler, den ich gestern gesehen habe und dessen Stimme ich so mag.', "That's the actor I saw yesterday and whose voice I like so much. // Bu, dün gördüğüm ve sesini çok sevdiğim oyuncu. // To je glumac kojeg sam jučer vidio i čiji mi se glas toliko sviđa."]]],
    r: 'gemaelde skulptur ausstellung kuenstlerin kunstwerk leinwand sammlung zeitgenoessisch atelier darstellen unscheinbar bildhauer vordergrund betrachter duester urauffuehrung anspruchsvoll inszenierung buehne ensemble ueberzeugend provokant ausloesen geschmackssache beliebig kulturfoerderung zuschuss kommune sehenswert',
    x: [
      C('case_selection', 'Der Film, ___ Regisseur aus Sarajevo kommt, gewann einen Preis.', ['dessen', 'deren', 'den'], 0),
      C('case_selection', 'Die Ausstellung, ___ ich gestern besucht habe, war großartig.', ['die', 'deren', 'der'], 0),
      C('case_selection', 'Die Schauspielerin, ___ das Publikum applaudierte, verbeugte sich.', ['der', 'deren', 'die'], 0),
      Z('multiple_blanks', 'Die Musiker, ___ Konzert ausverkauft war, spielten in einer Halle, in ___ Mitte die Bühne stand.', [['deren', ['deren', 'dessen', 'die']], ['deren', ['deren', 'dessen', 'der']]]),
      M('definition_matching', [['die Inszenierung', 'wie ein Stück auf die Bühne gebracht wird'], ['der Zuschuss', 'Geld, das man zur Unterstützung bekommt'], ['sehenswert', 'es lohnt sich, es anzuschauen'], ['die Uraufführung', 'die allererste Aufführung eines Werkes']]),
      I('translate_sentence', 'Übersetzen Sie: The painter whose pictures we saw lives in Vienna.', ['Der Maler, dessen Bilder wir gesehen haben, lebt in Wien.', 'Der Maler, dessen Bilder wir sahen, lebt in Wien.']),
    ],
  },
};
