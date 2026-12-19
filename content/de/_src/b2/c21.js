const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Vocabulary for media analysis: filter bubble, clickbait, source. // Medya analizi sözcükleri: filtre balonu, tık tuzağı, kaynak. // Vokabular za analizu medija: filter-mjehurić, clickbait, izvor.",
    v: [
      n('Filterblase', 'f', 'die Filterblasen', "filter bubble // filtre balonu // filter-mjehurić"),
      n('Clickbait', 'm', '(kein Plural)', "clickbait // tık tuzağı // clickbait|mamac za klikove"),
      n('Empfehlungsalgorithmus', 'm', 'die Empfehlungsalgorithmen', "recommendation algorithm // öneri algoritması // algoritam preporuka"),
      n('Echokammer', 'f', 'die Echokammern', "echo chamber // yankı odası // eho-komora"),
      vb('verbreiten', 'verbreitet|verbreitete|hat verbreitet', "to spread, to disseminate // yaymak // širiti"),
      n('Aufmerksamkeit', 'f', '(kein Plural)', "attention // dikkat, ilgi // pažnja"),
      w('reißerisch', 'adjective', "sensationalist // sansasyonel // senzacionalistički"),
      n('Nutzerprofil', 'n', 'die Nutzerprofile', "user profile // kullanıcı profili // korisnički profil"),
      n('Medienkompetenz', 'f', '(kein Plural)', "media literacy // medya okuryazarlığı // medijska pismenost"),
      w('einseitig', 'adjective', "one-sided // tek taraflı // jednostran"),
      n('Urheber', 'm', 'die Urheber', "originator, author // yaratıcı, kaynak kişi // autor|začetnik", { f: 'Urheberin' }),
    ],
    r: 'quelle schlagzeile reichweite teilen',
    s: [
      s('Wer nur liest, was der Algorithmus vorschlägt, landet schnell in einer Filterblase.', "Anyone who only reads what the algorithm suggests quickly ends up in a filter bubble. // Sadece algoritmanın önerdiğini okuyan kişi çabucak bir filtre balonuna düşer. // Ko čita samo ono što algoritam predloži, brzo završi u filter-mjehuriću.", 'Filterblase'),
      s('Reißerische Schlagzeilen sollen vor allem Aufmerksamkeit und Klicks erzeugen.', "Sensationalist headlines are mainly meant to generate attention and clicks. // Sansasyonel manşetler özellikle dikkat ve tık üretmeyi amaçlar. // Senzacionalistički naslovi prije svega trebaju privući pažnju i klikove.", 'Reißerische'),
    ],
    x: [
      M('definition_matching', [['die Filterblase', 'Man sieht vor allem Inhalte, die zur eigenen Meinung passen.'], ['der Clickbait', 'eine Überschrift, die nur zum Klicken verleiten soll'], ['einseitig', 'nur eine Perspektive zeigen'], ['der Urheber', 'die Person, von der etwas stammt']]),
      C('vocabulary_in_context', '„Du wirst nicht glauben, was dann passierte!“ ist ein typisches Beispiel für ___.', ['Clickbait', 'Medienkompetenz', 'ein Nutzerprofil'], 0),
      C('synonym_selection', 'Was bedeutet „reißerisch“?', ['übertrieben, auf Sensation aus', 'sachlich und nüchtern', 'langweilig'], 0),
    ],
  },
  2: {
    i: "What the algorithm wants: an article on recommendation systems. // Algoritma ne istiyor: öneri sistemleri üzerine bir makale. // Šta algoritam želi: članak o sistemima preporuka.",
    v: [n('Verweildauer', 'f', '(kein Plural)', "time spent (on a site/app) // kalma süresi // vrijeme zadržavanja"), w('polarisierend', 'adjective', "polarizing // kutuplaştırıcı // polarizirajući"), vb('auswerten', 'wertet aus|wertete aus|hat ausgewertet', "to evaluate, to analyse // değerlendirmek // analizirati")],
    r: 'empfehlungsalgorithmus filterblase aufmerksamkeit nutzerprofil',
    rd: rd('Was der Algorithmus will', 'article', `
Kaum jemand sieht in sozialen Netzwerken eine neutrale Auswahl von Beiträgen. Welche Videos und Posts erscheinen, entscheiden Empfehlungsalgorithmen. Sie werten aus, was wir anklicken, liken, teilen – und wie lange wir bei einem Beitrag verweilen. Aus diesen Daten entsteht ein Nutzerprofil, und das System schlägt uns mehr von dem vor, was uns vermutlich gefällt.

Das Ziel der Plattformen ist dabei meist nicht, uns gut zu informieren, sondern unsere Aufmerksamkeit möglichst lange zu binden. Je länger die Verweildauer, desto mehr Werbung kann angezeigt werden. Fachleute weisen darauf hin, dass emotionale und polarisierende Inhalte dabei oft im Vorteil sein dürften: Was empört oder Angst macht, wird häufiger kommentiert und geteilt.

Ob Algorithmen tatsächlich zu abgeschlossenen Filterblasen führen, ist in der Forschung allerdings umstritten. Viele Menschen nutzen mehrere Quellen und begegnen online durchaus auch anderen Meinungen. Problematisch kann es aber werden, wenn jemand sich fast ausschließlich über eine einzige Plattform informiert.

Was hilft? Bewusst verschiedene Quellen nutzen, auch einmal gezielt nach Gegenpositionen suchen und sich fragen: Warum wird mir gerade dieser Beitrag angezeigt? Wer weiß, wie das System funktioniert, kann es zumindest teilweise durchschauen.`,
      [['verweilen', "to linger, to stay // kalmak, oyalanmak // zadržati se"], ['binden', "to hold, to tie // bağlamak // vezati"], ['empören', "to outrage // öfkelendirmek // ogorčiti"], ['ausschließlich', "exclusively // yalnızca // isključivo"], ['durchschauen', "to see through // içyüzünü görmek // prozreti"]],
      [
        q('main_idea', 'Was ist die Hauptaussage des Textes?', ['Algorithmen wollen vor allem unsere Aufmerksamkeit binden; bewusstes Nutzen hilft, sie zu durchschauen.', 'Algorithmen informieren uns neutral.', 'Filterblasen sind wissenschaftlich eindeutig bewiesen.'], 0),
        q('specific_information', 'Welche Daten werten die Algorithmen aus?', ['was wir anklicken, liken, teilen und wie lange wir bleiben', 'nur unser Alter', 'unsere Kontodaten'], 0),
        q('mc_comprehension', 'Warum sind emotionale Inhalte oft im Vorteil?', ['Sie werden häufiger kommentiert und geteilt.', 'Sie sind kürzer.', 'Sie sind immer wahr.'], 0),
        TF('Laut Text ist in der Forschung unumstritten, dass Algorithmen zu abgeschlossenen Filterblasen führen.', false),
        q('contextual_vocabulary', '„… dürften dabei oft im Vorteil sein“ bedeutet:', ['sind wahrscheinlich oft im Vorteil', 'dürfen im Vorteil sein', 'sind sicher nie im Vorteil'], 0),
      ]),
    x: [
      W('summarization', "Summarize the article in 50–70 words. Mark uncertain claims with dürfte/könnte or vermutlich. // Makaleyi 50–70 sözcükte özetleyin. Belirsiz iddiaları dürfte/könnte ile işaretleyin. // Sažmite članak u 50–70 riječi. Nesigurne tvrdnje označite sa dürfte/könnte.", 50, 70, ['task', 'coherence', 'grammar'],
        'Empfehlungsalgorithmen werten unser Verhalten aus und zeigen uns mehr von dem, was uns vermutlich gefällt. Ihr Ziel ist es, unsere Aufmerksamkeit möglichst lange zu binden. Emotionale Inhalte dürften dabei im Vorteil sein. Ob echte Filterblasen entstehen, ist umstritten. Wer verschiedene Quellen nutzt und sich fragt, warum ihm ein Beitrag angezeigt wird, kann das System besser durchschauen.', []),
    ],
  },
  3: {
    i: "Claims of others and self-claims: sollen and wollen. // Başkalarının iddiaları ve kişinin kendi iddiaları: sollen ve wollen. // Tvrdnje drugih i vlastite tvrdnje: sollen i wollen.",
    g: ['de-g-subjective-modal-verbs', "sollen = others say so (reported, unconfirmed); wollen = the subject claims it about themselves (speaker doubts). With past infinitive for the past. // sollen = başkaları söylüyor; wollen = özne kendisi iddia ediyor (konuşan şüpheli). // sollen = drugi kažu; wollen = subjekt tvrdi za sebe (govornik sumnja).",
      [['Der Politiker will nichts gewusst haben.', "The politician claims to have known nothing. // Politikacı hiçbir şey bilmediğini iddia ediyor. // Političar tvrdi da ništa nije znao."], ['Das Video soll schon Millionen Mal geteilt worden sein.', "The video is said to have been shared millions of times already. // Videonun şimdiden milyonlarca kez paylaşıldığı söyleniyor. // Video je navodno već milionima puta podijeljen."]]],
    v: [w('angeblich', 'adverb', "allegedly // iddiaya göre // navodno"), vb('dementieren', 'dementiert|dementierte|hat dementiert', "to deny (officially) // yalanlamak // demantovati")],
    s: [
      s('Das Ministerium hat die Meldung inzwischen dementiert.', "The ministry has since denied the report. // Bakanlık bu arada haberi yalanladı. // Ministarstvo je u međuvremenu demantovalo vijest.", 'dementiert'),
    ],
    x: [
      I('sentence_transformation', 'Mit „sollen“: Es heißt, dass die Sängerin heimlich geheiratet hat.', ['Die Sängerin soll heimlich geheiratet haben.']),
      I('sentence_transformation', 'Mit „wollen“: Der Fahrer behauptet, die rote Ampel nicht gesehen zu haben.', ['Der Fahrer will die rote Ampel nicht gesehen haben.']),
      C('mc_comprehension', '„Er will den Brief nie bekommen haben.“ – Wer behauptet das?', ['er selbst', 'andere Leute', 'der Sprecher'], 0),
      Z('fill_blank', 'Der Account ___ von einer Agentur im Ausland betrieben worden sein – das berichten mehrere Medien.', [['soll', ['soll', 'will', 'muss']]]),
    ],
  },
  4: {
    i: "Grading certainty with modal verbs: muss, dürfte, könnte, kann nicht. // Kiplik fiillerle kesinliği derecelendirmek. // Stepenovanje sigurnosti modalnim glagolima.",
    g: ['de-g-subjective-modal-verbs', "muss (almost certain) – dürfte (very likely) – wird wohl (probably) – kann/könnte (possible) – kann nicht (impossible). // muss (neredeyse kesin) – dürfte (büyük ihtimal) – kann/könnte (olası) – kann nicht (imkânsız). // muss (gotovo sigurno) – dürfte (vrlo vjerovatno) – kann/könnte (moguće) – kann nicht (nemoguće).",
      [['Das dürfte stimmen. Das kann nicht sein.', "That's probably right. That can't be. // Bu büyük ihtimalle doğru. Bu olamaz. // To je vjerovatno tačno. To ne može biti."]]],
    v: [w('ausgeschlossen', 'adjective', "out of the question, impossible // imkânsız, söz konusu değil // isključeno"), w('plausibel', 'adjective', "plausible // makul, akla yatkın // uvjerljiv|plauzibilan")],
    r: 'vermutlich',
    s: [
      s('Das Foto kann nicht aus diesem Jahr stammen – das Gebäude wurde schon vor zehn Jahren abgerissen.', "The photo can't be from this year – the building was demolished ten years ago. // Fotoğraf bu yıldan olamaz – bina on yıl önce yıkıldı. // Fotografija ne može biti iz ove godine – zgrada je srušena prije deset godina.", 'kann nicht'),
    ],
    x: [
      O('word_ordering', 'Ordnen Sie von sehr sicher bis ausgeschlossen.', 'Das muss stimmen. || Das dürfte stimmen. || Das könnte stimmen. || Das kann nicht stimmen.', { unit: 'sentence' }),
      I('sentence_transformation', 'Mit Modalverb (sehr wahrscheinlich): Wahrscheinlich ist das Video bearbeitet worden.', ['Das Video dürfte bearbeitet worden sein.']),
      I('sentence_transformation', 'Mit Modalverb (ausgeschlossen): Es ist unmöglich, dass er das gesagt hat.', ['Er kann das nicht gesagt haben.']),
      C('appropriate_response', 'Jemand schickt Ihnen ein Zitat, das Sie für erfunden halten. Was sagen Sie vorsichtig?', ['Das könnte aus dem Zusammenhang gerissen sein – woher stammt es?', 'Das ist auf jeden Fall wahr.', 'Das hat er hundertprozentig gesagt.'], 0),
    ],
  },
  5: {
    i: "The press review: understanding reported opinions from newspapers (fictional newspapers). // Basın özeti: gazetelerden aktarılan görüşleri anlamak (kurgusal gazeteler). // Pregled štampe: razumijevanje prenesenih mišljenja iz novina (izmišljene novine).",
    g: ['de-g-konjunktiv-i-indirect-speech', "Press reviews report commentaries in indirect speech with Konjunktiv I: Die Zeitung schreibt, die Entscheidung sei überfällig. // Basın özetleri yorumları Konjunktiv I ile dolaylı anlatımla aktarır. // Pregledi štampe prenose komentare u indirektnom govoru s Konjunktivom I.",
      [['Der Kommentator meint, die Regierung habe zu spät reagiert.', "The commentator thinks the government reacted too late. // Yorumcu hükümetin çok geç tepki verdiğini düşünüyor. // Komentator misli da je vlada prekasno reagovala."]]],
    v: [n('Presseschau', 'f', 'die Presseschauen', "press review // basın özeti // pregled štampe"), n('Leitartikel', 'm', 'die Leitartikel', "editorial, leading article // başyazı // uvodnik")],
    r: 'kommentar meldung',
    d: dl("Die Presseschau // Basın özeti // Pregled štampe", "A radio press review on a (fictional) decision: a city wants to ban mobile phones in all its schools. The newspapers quoted are fictional. // Bir radyo basın özeti: (kurgusal) bir karar – bir şehir tüm okullarında cep telefonunu yasaklamak istiyor. Alıntılanan gazeteler kurgusaldır. // Radio-pregled štampe o (izmišljenoj) odluci: grad želi zabraniti mobitele u svim školama. Citirane novine su izmišljene.", [
      ['Sprecher', 'Die Presseschau. Viele Zeitungen kommentieren heute das Handyverbot an den Schulen der Stadt Lindenau.', "The press review. Many newspapers are commenting today on the mobile phone ban in the schools of the city of Lindenau. // Basın özeti. Birçok gazete bugün Lindenau şehrinin okullarındaki cep telefonu yasağını yorumluyor. // Pregled štampe. Mnoge novine danas komentarišu zabranu mobitela u školama grada Lindenaua."],
      ['Sprecher', 'Der „Lindenauer Kurier“ begrüßt die Entscheidung. Die Schule sei ein Ort des Lernens und der Begegnung, schreibt das Blatt. Viele Lehrkräfte hätten schon lange beklagt, dass die Schüler in den Pausen nur noch auf ihre Bildschirme starrten.', "The 'Lindenauer Kurier' welcomes the decision. School is a place of learning and encounter, the paper writes. Many teachers had long complained that students did nothing but stare at their screens during breaks. // 'Lindenauer Kurier' kararı memnuniyetle karşılıyor. Gazeteye göre okul öğrenme ve buluşma yeri. Birçok öğretmen uzun zamandır öğrencilerin teneffüslerde sadece ekranlarına baktığından yakınıyormuş. // 'Lindenauer Kurier' pozdravlja odluku. Škola je, piše list, mjesto učenja i susreta. Mnogi nastavnici su se, navodno, odavno žalili da učenici na odmorima samo bulje u ekrane."],
      ['Sprecher', 'Kritischer sieht es die „Westdeutsche Morgenpost“. Ein Verbot löse das eigentliche Problem nicht, heißt es dort. Kinder müssten lernen, verantwortungsvoll mit digitalen Medien umzugehen – und das gelinge nicht, indem man die Geräte einfach wegsperre.', "The 'Westdeutsche Morgenpost' takes a more critical view. A ban does not solve the actual problem, it says. Children have to learn to deal responsibly with digital media – and that won't succeed by simply locking the devices away. // 'Westdeutsche Morgenpost' daha eleştirel bakıyor. Yasak asıl sorunu çözmüyormuş. Çocukların dijital medyayla sorumlu biçimde başa çıkmayı öğrenmesi gerekiyormuş – ve bu, cihazları kilit altına alarak başarılamazmış. // 'Westdeutsche Morgenpost' gleda kritičnije. Zabrana, kaže se tamo, ne rješava pravi problem. Djeca moraju naučiti odgovorno koristiti digitalne medije – a to ne uspijeva tako što se uređaji jednostavno zaključaju."],
      ['Sprecher', 'Und die „Neue Zeitung am Fluss“ fragt nüchtern, wer das Verbot eigentlich kontrollieren solle. Ohne zusätzliches Personal bleibe die Regel ein Papiertiger.', "And the 'Neue Zeitung am Fluss' asks soberly who is actually supposed to enforce the ban. Without additional staff the rule will remain a paper tiger. // 'Neue Zeitung am Fluss' ise yasağı aslında kimin denetleyeceğini soğukkanlılıkla soruyor. Ek personel olmadan kural kâğıttan kaplan olarak kalırmış. // A 'Neue Zeitung am Fluss' trezveno pita ko bi zapravo trebao kontrolisati zabranu. Bez dodatnog osoblja pravilo ostaje tigar od papira."],
    ]),
    x: [
      M('listen_match', [['Lindenauer Kurier', 'begrüßt das Verbot'], ['Westdeutsche Morgenpost', 'meint, Kinder müssten Medienkompetenz lernen'], ['Neue Zeitung am Fluss', 'fragt, wer das Verbot kontrollieren soll']]),
      C('extended_listening', 'Was bedeutet „Die Regel bleibt ein Papiertiger“?', ['Sie steht auf dem Papier, hat aber keine Wirkung.', 'Sie ist sehr streng.', 'Sie wird in der Zeitung gedruckt.'], 0),
      I('sentence_transformation', 'Indirekte Rede: Die Zeitung schreibt: „Ein Verbot löst das Problem nicht.“', ['Die Zeitung schreibt, ein Verbot löse das Problem nicht.']),
      C('speaker_intention', 'Warum benutzt der Sprecher den Konjunktiv I?', ['um deutlich zu machen, dass er Meinungen anderer wiedergibt', 'weil er selbst zustimmt', 'weil die Zeitungen lügen'], 0),
    ],
  },
  6: {
    i: "Where did you get that? Questioning the source of a claim. // Bunu nereden duydun? Bir iddianın kaynağını sorgulamak. // Odakle ti to? Preispitivanje izvora tvrdnje.",
    v: [n('Screenshot', 'm', 'die Screenshots', "screenshot // ekran görüntüsü // snimak ekrana"), vb('hinterfragen', 'hinterfragt|hinterfragte|hat hinterfragt', "to question critically // sorgulamak // preispitati"), w('aus dem Zusammenhang gerissen', 'phrase', "taken out of context // bağlamından koparılmış // istrgnut iz konteksta")],
    r: 'quelle urheber verbreiten',
    d: dl("Woher hast du das? // Bunu nereden duydun? // Odakle ti to?", "Two flatmates, Lukas and Aylin, in the kitchen. Lukas shows Aylin something on his phone. // İki ev arkadaşı, Lukas ve Aylin, mutfakta. Lukas, Aylin'e telefonunda bir şey gösteriyor. // Dvoje cimera, Lukas i Aylin, u kuhinji. Lukas pokazuje Aylin nešto na mobitelu.", [
      ['Lukas', 'Hast du das gesehen? Der Bürgermeister soll gesagt haben, Radfahrer seien „Verkehrshindernisse“. Unglaublich!', "Have you seen this? The mayor is supposed to have said cyclists are 'traffic obstacles'. Unbelievable! // Bunu gördün mü? Belediye başkanının bisikletlilerin 'trafik engeli' olduğunu söylediği iddia ediliyor. İnanılmaz! // Jesi li vidjela ovo? Gradonačelnik je navodno rekao da su biciklisti 'saobraćajne prepreke'. Nevjerovatno!"],
      ['Aylin', 'Woher hast du das?', "Where did you get that? // Bunu nereden duydun? // Odakle ti to?"],
      ['Lukas', 'Aus einer Gruppe. Jemand hat einen Screenshot geteilt.', "From a group. Someone shared a screenshot. // Bir gruptan. Biri ekran görüntüsü paylaşmış. // Iz jedne grupe. Neko je podijelio snimak ekrana."],
      ['Aylin', 'Ein Screenshot ohne Quelle? Der kann aus dem Zusammenhang gerissen sein – oder komplett gefälscht. Steht das irgendwo in einer Zeitung?', "A screenshot with no source? It could be taken out of context – or completely fake. Is it in a newspaper anywhere? // Kaynaksız bir ekran görüntüsü mü? Bağlamından koparılmış olabilir – ya da tamamen sahte. Herhangi bir gazetede var mı? // Snimak ekrana bez izvora? Može biti istrgnut iz konteksta – ili potpuno lažan. Piše li to igdje u novinama?"],
      ['Lukas', 'Moment … Ich finde nur Posts, die sich gegenseitig zitieren.', "Hang on … I can only find posts quoting each other. // Bir dakika … Sadece birbirini alıntılayan gönderiler buluyorum. // Čekaj … Nalazim samo postove koji citiraju jedni druge."],
      ['Aylin', 'Siehst du. Das muss nicht falsch sein, aber solange es keinen Beleg gibt, würde ich es nicht weiterverbreiten. Vielleicht gibt es ja ein Video der Sitzung – dann kann man nachhören, was er wirklich gesagt hat.', "You see. It doesn't have to be false, but as long as there's no evidence I wouldn't pass it on. Maybe there's a video of the meeting – then you can listen to what he really said. // Gördün mü? Yanlış olmak zorunda değil ama kanıt olmadıkça bunu yaymazdım. Belki toplantının bir videosu vardır – o zaman gerçekte ne dediğini dinleyebilirsin. // Vidiš. Ne mora biti netačno, ali dok nema dokaza, ne bih to dalje širila. Možda postoji video sjednice – onda se može preslušati šta je zaista rekao."],
    ]),
    x: [
      C('dialogue_comprehension', 'Warum ist Aylin skeptisch?', ['Der Screenshot hat keine Quelle, und sie findet keinen Beleg.', 'Sie mag den Bürgermeister.', 'Sie fährt nicht Rad.'], 0),
      C('dialogue_comprehension', 'Was schlägt Aylin vor?', ['nach einem Video der Sitzung zu suchen und bis dahin nichts weiterzuverbreiten', 'den Screenshot sofort zu teilen', 'den Bürgermeister zu beschimpfen'], 0),
      C('speaker_intention', 'Was meint Aylin mit „Das muss nicht falsch sein, aber …“?', ['Sie bleibt offen, verlangt aber einen Beleg.', 'Sie glaubt es sicher.', 'Sie hält es sicher für falsch.'], 0),
      R('roleplay', "A friend sends you a shocking 'news item' without a source. React politely, ask about the source and suggest how to check it. // Bir arkadaşınız size kaynaksız şok edici bir 'haber' gönderiyor. Kibarca tepki verin, kaynağı sorun. // Prijatelj vam šalje šokantnu 'vijest' bez izvora. Pristojno reagujte i pitajte za izvor.", [
        ['Freundin', 'Krass, hast du gelesen? Ab nächstem Monat sollen alle Bargeldzahlungen verboten werden!', "Wow, did you read this? All cash payments are supposed to be banned from next month! // Vay, okudun mu? Gelecek aydan itibaren tüm nakit ödemeler yasaklanacakmış! // Ludo, jesi li pročitao? Od sljedećeg mjeseca navodno će sva plaćanja gotovinom biti zabranjena!"],
        { learner: true, speaker: 'Sie', t: 'Echt? Das kann ich mir kaum vorstellen. Woher stammt die Information denn?' },
        ['Freundin', 'Das hat mir jemand weitergeleitet.', "Someone forwarded it to me. // Biri bana iletti. // Neko mi je to proslijedio."],
        { learner: true, speaker: 'Sie', t: 'Dann sollten wir es erst prüfen, bevor wir es weiterschicken. Eine so große Änderung müsste ja in seriösen Nachrichten stehen.' },
      ]),
    ],
  },
  7: {
    i: "Report, news item, commentary: distinguishing journalistic text types. // Haber, rapor, yorum: gazetecilik metin türlerini ayırt etmek. // Vijest, izvještaj, komentar: razlikovanje novinarskih vrsta teksta.",
    v: [
      n('Nachricht', 'f', 'die Nachrichten', "news item // haber // vijest", { id: 'nachricht-journalismus' }),
      n('Reportage', 'f', 'die Reportagen', "feature, reportage // röportaj, saha haberi // reportaža"),
      n('Glosse', 'f', 'die Glossen', "satirical column // hiciv köşe yazısı // glosa|satirični komentar"),
      n('Interview', 'n', 'die Interviews', "interview // röportaj (söyleşi) // intervju"),
      w('sachlich', 'adjective', "factual, objective // nesnel // činjeničan|objektivan"),
      w('meinungsbildend', 'adjective', "opinion-forming // kamuoyu oluşturan // koji oblikuje mišljenje"),
      n('Rubrik', 'f', 'die Rubriken', "section, column (in a newspaper) // bölüm, köşe // rubrika"),
      n('Redaktion', 'f', 'die Redaktionen', "editorial office, editorial team // yazı işleri // redakcija"),
      n('Agenturmeldung', 'f', 'die Agenturmeldungen', "news agency report // ajans haberi // agencijska vijest"),
      vb('recherchieren', 'recherchiert|recherchierte|hat recherchiert', "to research, to investigate // araştırmak // istraživati"),
    ],
    r: 'meldung bericht kommentar leitartikel',
    s: [
      s('Eine Nachricht beantwortet sachlich die W-Fragen, ein Kommentar gibt dagegen die Meinung des Autors wieder.', "A news item answers the W-questions factually, whereas a commentary expresses the author's opinion. // Bir haber 5N1K sorularını nesnel olarak yanıtlar, yorum ise yazarın görüşünü yansıtır. // Vijest činjenično odgovara na pitanja ko, šta, gdje, kada, a komentar nasuprot tome izražava mišljenje autora.", 'sachlich'),
      s('Für die Reportage hat die Journalistin drei Wochen vor Ort recherchiert.', "For the feature the journalist researched on location for three weeks. // Gazeteci bu röportaj için üç hafta yerinde araştırma yaptı. // Za reportažu je novinarka tri sedmice istraživala na licu mjesta.", 'recherchiert'),
    ],
    x: [
      M('definition_matching', [['die Nachricht', 'kurz und sachlich: Wer? Was? Wann? Wo?'], ['der Kommentar', 'die Meinung eines Journalisten'], ['die Reportage', 'lebendiger Bericht vom Ort des Geschehens'], ['die Glosse', 'kurzer, ironischer Meinungstext']]),
      K('word_categorization', [['informierend', ['die Nachricht', 'der Bericht', 'die Agenturmeldung']], ['meinungsbildend', ['der Kommentar', 'der Leitartikel', 'die Glosse']]]),
      C('vocabulary_in_context', 'Der Text beginnt mit „Meiner Ansicht nach hat die Regierung versagt.“ Es handelt sich um einen ___.', ['Kommentar', 'Agenturmeldung', 'Nachricht'], 0),
    ],
  },
  8: {
    i: "The German Press Code: journalistic ethics. // Alman Basın Kuralları: gazetecilik etiği. // Njemački kodeks štampe: novinarska etika.",
    v: [n('Pressekodex', 'm', '(kein Plural)', "press code // basın meslek ilkeleri // kodeks štampe"), n('Rüge', 'f', 'die Rügen', "reprimand // kınama // ukor"), n('Selbstkontrolle', 'f', '(kein Plural)', "self-regulation // öz denetim // samokontrola|samoregulacija")],
    r: 'redaktion recherchieren sachlich',
    rd: rd('Regeln für die Presse: der Pressekodex', 'culture', `
Wer kontrolliert eigentlich die Zeitungen? In Deutschland gibt es keine staatliche Pressebehörde – die Pressefreiheit ist im Grundgesetz garantiert. Stattdessen setzt die Branche auf freiwillige Selbstkontrolle: den Deutschen Presserat, der von Verlegerverbänden und Journalistenverbänden getragen wird.

Grundlage seiner Arbeit ist der Pressekodex, eine Sammlung publizistischer Grundsätze. Ganz am Anfang stehen die Achtung vor der Wahrheit und die Wahrung der Menschenwürde. Weitere Grundsätze betreffen etwa die Sorgfalt bei der Recherche, die klare Trennung von Werbung und redaktionellen Inhalten, den Schutz der Persönlichkeit und die Unschuldsvermutung: Wer einer Straftat verdächtigt wird, darf in der Berichterstattung nicht wie ein bereits Verurteilter dargestellt werden.

Jede Leserin und jeder Leser kann sich beim Presserat beschweren. Stellt er einen schweren Verstoß fest, kann er eine öffentliche Rüge aussprechen. Die betroffene Zeitung soll diese Rüge dann selbst abdrucken. Strafen im eigentlichen Sinn gibt es nicht – die Wirkung beruht auf der Öffentlichkeit und dem Ruf der Medien.

Kritiker meinen, eine Rüge sei zu wenig, um unseriöse Berichterstattung zu verhindern. Befürworter halten dagegen, dass staatliche Kontrolle der Presse ein viel größeres Risiko für die Demokratie wäre.`,
      [['die Pressefreiheit', "freedom of the press // basın özgürlüğü // sloboda štampe"], ['der Grundsatz', "principle // ilke // načelo"], ['die Wahrung', "preservation, safeguarding // korunma // očuvanje"], ['der Verstoß', "violation // ihlal // kršenje"], ['abdrucken', "to print // basmak, yayımlamak // odštampati"]],
      [
        q('main_idea', 'Was beschreibt der Text?', ['die freiwillige Selbstkontrolle der Presse durch den Presserat und den Pressekodex', 'eine staatliche Zensurbehörde', 'die Geschichte einer Zeitung'], 0),
        q('specific_information', 'Was steht ganz am Anfang des Pressekodex?', ['die Achtung vor der Wahrheit und die Wahrung der Menschenwürde', 'die Werbung', 'der Sport'], 0),
        q('mc_comprehension', 'Was bedeutet die Unschuldsvermutung für die Berichterstattung?', ['Verdächtige dürfen nicht wie Verurteilte dargestellt werden.', 'Journalisten sind immer unschuldig.', 'Man darf über Straftaten nicht berichten.'], 0),
        TF('Der Presserat kann hohe Geldstrafen verhängen.', false),
      ]),
    x: [
      C('scenario_decision', 'Eine Zeitung zeigt das Foto eines Verdächtigen mit der Überschrift „Der Täter“, obwohl es noch kein Urteil gibt. Gegen welchen Grundsatz verstößt sie wahrscheinlich?', ['die Unschuldsvermutung', 'die Trennung von Werbung und Redaktion', 'die Pressefreiheit'], 0),
      W('open_question', "Is voluntary self-regulation of the press enough? Answer in 60–80 words, using subjective modal verbs (dürfte, könnte, kann nicht) at least twice. // Basının gönüllü öz denetimi yeterli mi? 60–80 sözcükle yanıtlayın. // Je li dobrovoljna samoregulacija štampe dovoljna? Odgovorite u 60–80 riječi.", 60, 80, ['task', 'coherence', 'grammar'],
        'Ich halte die Selbstkontrolle grundsätzlich für richtig, weil staatliche Kontrolle die Pressefreiheit gefährden könnte. Eine Rüge dürfte für seriöse Zeitungen auch durchaus wirksam sein, denn ihr Ruf ist ihr wichtigstes Kapital. Bei Medien, die vor allem auf Klicks setzen, kann eine Rüge allerdings kaum etwas bewirken. Deshalb sollten Leserinnen und Leser selbst kritisch bleiben und Verstöße öfter melden.', []),
    ],
  },
  9: {
    i: "Comparing how two media report on the same event. // İki medyanın aynı olayı nasıl aktardığını karşılaştırmak. // Poređenje kako dva medija izvještavaju o istom događaju.",
    v: [n('Berichterstattung', 'f', '(kein Plural)', "reporting, coverage // haberleştirme // izvještavanje"), n('Wortwahl', 'f', '(kein Plural)', "choice of words // sözcük seçimi // izbor riječi")],
    r: 'reisserisch sachlich einseitig schlagzeile',
    rd: rd('Zwei Meldungen, ein Ereignis', 'news', `
Text A (fiktives Beispiel, Regionalzeitung):
Am Samstag haben in der Innenstadt von Lindenau rund 2000 Menschen für bezahlbaren Wohnraum demonstriert. Die Zahl nannte die Polizei, die Veranstalter sprachen von 5000 Teilnehmenden. Die Demonstration verlief nach Polizeiangaben weitgehend friedlich. Am Rande sei es zu einer Rangelei gekommen, ein Beamter sei leicht verletzt worden. Der Bürgermeister kündigte an, das Gespräch mit dem Bündnis suchen zu wollen.

Text B (fiktives Beispiel, Onlineportal):
CHAOS IN LINDENAU! Tausende Wutbürger legten am Samstag die City lahm. Polizist bei Krawallen verletzt! Anwohner berichten von Angst und Schrecken. Wie lange schaut der Bürgermeister noch tatenlos zu?`,
      [['die Rangelei', "scuffle // itiş kakış // gurkanje|naguravanje"], ['lahmlegen', "to paralyse, to bring to a standstill // felç etmek // paralizirati"], ['die Krawalle', "riots // kargaşa, ayaklanma // neredi"], ['tatenlos', "idle, without acting // hiçbir şey yapmadan // skrštenih ruku"], ['das Bündnis', "alliance // ittifak // savez"]],
      [
        q('main_idea', 'Was ist der wichtigste Unterschied zwischen Text A und Text B?', ['Text A ist sachlich und nennt Quellen, Text B ist reißerisch und wertend.', 'Text B enthält mehr Fakten.', 'Beide sind gleich sachlich.'], 0),
        q('specific_information', 'Wer nannte die Zahl von 2000 Teilnehmenden?', ['die Polizei', 'die Veranstalter', 'der Bürgermeister'], 0),
        q('mc_comprehension', 'Wie wirkt die Frage am Ende von Text B?', ['Sie unterstellt dem Bürgermeister Untätigkeit.', 'Sie ist eine neutrale Information.', 'Sie lobt den Bürgermeister.'], 0),
        TF('Text A verwendet den Konjunktiv, um Angaben der Polizei wiederzugeben.', true),
      ]),
    x: [
      W('essay', "Compare the two fictional reports (150–180 words): content, word choice, sources, use of indirect speech, effect on readers. Use subjective modal verbs (dürfte, könnte) and Konjunktiv I where appropriate. Conclude which report is more trustworthy and why. // İki kurgusal haberi karşılaştırın (150–180 sözcük). // Uporedite dvije izmišljene vijesti (150–180 riječi).", 150, 180, ['structure', 'coherence', 'grammar', 'vocabulary'],
        'Die beiden Texte berichten über dieselbe Demonstration in Lindenau, unterscheiden sich aber deutlich.\n\nText A ist eine sachliche Meldung. Er nennt konkrete Zahlen und gibt an, woher sie stammen: Die Polizei spricht von 2000, die Veranstalter von 5000 Teilnehmenden. Durch den Konjunktiv I („sei verletzt worden“) macht der Text deutlich, dass er Angaben anderer wiedergibt. Auch die Reaktion des Bürgermeisters wird neutral dargestellt.\n\nText B wirkt dagegen reißerisch. Großbuchstaben, Ausrufezeichen und Wörter wie „Chaos“, „Wutbürger“ und „Krawalle“ sollen Emotionen auslösen. Quellen werden nicht genannt; die „Anwohner“ bleiben anonym. Die Frage am Schluss unterstellt dem Bürgermeister, er tue nichts. Der Text dürfte vor allem darauf abzielen, Klicks zu erzeugen.\n\nInsgesamt halte ich Text A für deutlich glaubwürdiger, weil er Fakten von Meinungen trennt und seine Quellen offenlegt. Text B könnte zwar einzelne wahre Informationen enthalten, vermittelt aber ein verzerrtes Bild.',
        ["introduction: same event // giriş: aynı olay // uvod: isti događaj", "analysis of text A // A metninin analizi // analiza teksta A", "analysis of text B // B metninin analizi // analiza teksta B", "dürfte/könnte, Konjunktiv I // dürfte/könnte, Konjunktiv I // dürfte/könnte, Konjunktiv I", "reasoned conclusion // gerekçeli sonuç // obrazložen zaključak"]),
    ],
  },
  10: {
    i: "Review: reporting and evaluating claims with distance. // Tekrar: iddiaları mesafeli biçimde aktarmak ve değerlendirmek. // Ponavljanje: prenošenje i procjena tvrdnji s distancom.",
    r: 'filterblase clickbait echokammer verbreiten reisserisch medienkompetenz einseitig angeblich dementieren plausibel ausgeschlossen hinterfragen reportage recherchieren pressekodex ruege berichterstattung',
    x: [
      Z('multiple_blanks', 'Der Star ___ sich von seiner Frau getrennt haben – so berichten Klatschportale. Er selbst ___ davon nichts gewusst haben. Die Geschichte ___ also kaum stimmen.', [['soll', ['soll', 'will', 'kann']], ['will', ['soll', 'will', 'dürfte']], ['dürfte', ['dürfte', 'will', 'soll']]]),
      I('sentence_transformation', 'Indirekte Rede (Konjunktiv I): Der Sprecher sagte: „Die Zahlen sind falsch.“', ['Der Sprecher sagte, die Zahlen seien falsch.']),
      C('correct_sentence_selection', 'Welcher Satz drückt die größte Sicherheit aus?', ['Das muss ein Fehler gewesen sein.', 'Das könnte ein Fehler gewesen sein.', 'Das dürfte ein Fehler gewesen sein.'], 0),
      K('word_categorization', [['Behauptung anderer', ['Er soll gelogen haben.', 'Angeblich hat er gelogen.']], ['eigene Behauptung', ['Er will nicht gelogen haben.']], ['Vermutung des Sprechers', ['Er dürfte gelogen haben.', 'Er muss gelogen haben.']]]),
      P('answer_spoken_question', { q: 'Wie informieren Sie sich über aktuelle Ereignisse – und wie prüfen Sie, ob eine Information stimmt?', model: 'Ich lese meistens Nachrichten-Apps von zwei verschiedenen Zeitungen. Wenn ich in sozialen Netzwerken etwas Überraschendes sehe, frage ich mich zuerst, woher es stammt. Stimmt eine Meldung, dürfte sie auch in seriösen Medien zu finden sein.' }),
    ],
  },
};
