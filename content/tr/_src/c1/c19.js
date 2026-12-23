const { TF, v, n, vb, adj, ph, s, dl, C, Z, I, O, M, K, W, P, R, q, rd, gn } = require('../h');
const { fin } = require('./_x');

// C1 c19 — Neden ve Sonuç (causal-advanced). The island state, radio analysis, flat dispute and all cases are fictional.
const ch = {
  1: {
    i: 'Causal vocabulary: to stem from, to trigger, factor, root cause, chain reaction, to have consequences, because of (written), to fan the flames. // Kausaler Wortschatz. // Uzročni rječnik.',
    r: 'yol-acmak nedeniyle yuzunden sayesinde dolayisiyla',
    v: [
      vb('kaynaklanmak', 'kaynaklanıyorum', 'to stem from|to originate in (-dAn) // herrühren von|zurückgehen auf // proizlaziti iz|poticati od'),
      vb('tetiklemek', 'tetikliyorum', 'to trigger // auslösen // pokrenuti|izazvati'),
      n('etken', 'factor // der Faktor // faktor|činilac'),
      ph('kök neden', 'root cause // die Grundursache // osnovni uzrok'),
      ph('zincirleme etki', 'chain reaction|knock-on effect // die Kettenreaktion // lančana reakcija'),
      ph('sonuç doğurmak', 'to have consequences|to produce a result // Folgen haben // imati posljedice'),
      v('ötürü', 'preposition', 'because of|owing to (with ablative) // wegen|aufgrund // zbog|uslijed'),
      vb('körüklemek', 'körüklüyorum', 'to fan (the flames)|to aggravate // anfachen|schüren // raspirivati|podgrijavati'),
    ],
    s: [
      s('Sorun, eski yazılımdan kaynaklanıyor.', 'The problem stems from the old software. // Das Problem rührt von der alten Software her. // Problem proizlazi iz starog softvera.', 'kaynaklanıyor'),
      s('Küçük bir yanlış anlaşılma büyük bir tartışmayı tetikledi.', 'A small misunderstanding triggered a big argument. // Löste einen großen Streit aus. // Mali nesporazum izazvao je veliku svađu.', 'tetikledi'),
      s('Başarıda en önemli etken düzenli çalışmaktır.', 'The most important factor in success is working regularly. // Der wichtigste Faktor. // Najvažniji faktor uspjeha je redovan rad.', 'etken'),
      s('Belirtileri değil, kök nedeni tedavi etmeliyiz.', 'We must treat the root cause, not the symptoms. // Die Grundursache behandeln. // Moramo liječiti osnovni uzrok, a ne simptome.', 'kök nedeni'),
      s('Fabrikanın kapanması bütün kasabada zincirleme bir etki yarattı.', 'The closure of the factory created a chain reaction throughout the town. // Eine Kettenreaktion. // Zatvaranje fabrike izazvalo je lančanu reakciju u cijelom gradiću.', 'zincirleme bir etki'),
      s('Bu karar uzun vadede ciddi sonuçlar doğurabilir.', 'This decision may have serious consequences in the long term. // Ernsthafte Folgen haben. // Ova odluka dugoročno može imati ozbiljne posljedice.', 'sonuçlar doğurabilir'),
      s('Yaşanan gecikmeden ötürü yolcularımızdan özür dileriz.', 'We apologise to our passengers for the delay. // Wegen der Verspätung. // Izvinjavamo se putnicima zbog kašnjenja.', 'ötürü'),
      s('Sosyal medyadaki yalan haberler korkuyu daha da körükledi.', 'Fake news on social media fanned the fear even more. // Schürte die Angst. // Lažne vijesti na društvenim mrežama dodatno su raspirile strah.', 'körükledi'),
    ],
    x: [
      M('word_matching', [['kaynaklanmak', 'to stem from // herrühren // proizlaziti'], ['tetiklemek', 'to trigger // auslösen // pokrenuti'], ['kök neden', 'root cause // Grundursache // osnovni uzrok'], ['körüklemek', 'to fan the flames // schüren // raspirivati'], ['etken', 'factor // Faktor // faktor']]),
      C('vocabulary_in_context', 'Arıza, bozuk bir kablodan ___.', ['kaynaklanıyordu', 'tetikliyordu', 'körüklüyordu'], 0),
      Z('fill_blank', 'Kötü hava koşulların___ ötürü maç ertelendi. · Bu açıklama tartışmayı daha da ___.', ['dan :: dan,a,da', 'körükledi :: körükledi,kaynaklandı,doğurdu']),
      K('word_categorization', [['cause // Ursache // uzrok', ['etken', 'kök neden', 'tetikleyici olay']], ['effect // Wirkung // posljedica', ['zincirleme etki', 'sonuç', 'yan etki']]]),
      I('vocabulary_recall', 'Turkish for "root cause"? // „Grundursache“? // „osnovni uzrok“?', 'kök neden'),
    ],
  },
  2: {
    i: 'Reading: the causes of an economic crisis in a (fictional) island state – multiple causes, chain reactions, and careful causal language. // Lesen: Ursachen einer Wirtschaftskrise in einem fiktiven Inselstaat. // Čitanje: uzroci ekonomske krize u izmišljenoj otočnoj državi.',
    v: [
      n('devalüasyon', 'devaluation // die Abwertung // devalvacija'),
      ph('güven kaybı', 'loss of confidence // der Vertrauensverlust // gubitak povjerenja'),
      ph('kısır döngü', 'vicious circle // der Teufelskreis // začarani krug'),
      ph('kemer sıkmak', 'to tighten one\'s belt // den Gürtel enger schnallen // stegnuti kaiš'),
    ],
    s: [
      s('Devalüasyonun ardından ithal ürünlerin fiyatı yükseldi.', 'After the devaluation the price of imported goods rose. // Nach der Abwertung. // Nakon devalvacije porasle su cijene uvoznih proizvoda.', 'Devalüasyonun'),
      s('Skandal, kuruma karşı ciddi bir güven kaybına yol açtı.', 'The scandal led to a serious loss of confidence in the institution. // Vertrauensverlust. // Skandal je doveo do ozbiljnog gubitka povjerenja u instituciju.', 'güven kaybına'),
      s('Borç ödemek için yeni borç almak, bir kısır döngüdür.', 'Borrowing again to pay off debt is a vicious circle. // Ein Teufelskreis. // Uzimati novi dug da bi se platio stari je začarani krug.', 'kısır döngüdür'),
      s('Bu yıl tatile gitmiyoruz, biraz kemer sıkmamız lazım.', 'We\'re not going on holiday this year; we need to tighten our belts a bit. // Den Gürtel enger schnallen. // Ove godine ne idemo na odmor, moramo malo stegnuti kaiš.', 'kemer sıkmamız'),
    ],
    rd: rd('Mercan Adaları Krizinin Perde Arkası', 'academic',
      '(Bu kurgusal bir örnektir. "Mercan Adaları" diye bir ülke yoktur; metindeki olaylar, ekonomik krizlerin nasıl oluştuğunu genel olarak göstermek için uydurulmuştur. Rakam verilmemiştir.)\n\nEkonomik krizler nadiren tek bir nedenden kaynaklanır. Kurgusal Mercan Adaları örneği, birbirini besleyen etkenlerin nasıl zincirleme bir etki yarattığını açıkça gösteriyor.\n\nKrizin kök nedeni, ülkenin tek bir sektöre aşırı bağımlı olmasıydı. Adaların gelirinin büyük bölümü turizmden geliyordu; dolayısıyla turist sayısındaki her dalgalanma, doğrudan bütün ekonomiyi etkiliyordu. Üstelik iyi yıllarda hem devlet hem de pek çok işletme yabancı para cinsinden borçlanmıştı. Turizm geliri döviz olarak geldiği sürece bu borçlar sorun yaratmıyordu.\n\nKrizi tetikleyen olay ise üst üste iki kötü fırtına mevsimi oldu. Fırtınalar nedeniyle limanlar ve oteller hasar gördü, turist sayısı belirgin biçimde düştü. Döviz girişinin azalmasından ötürü yerel para hızla değer kaybetti ve hükümet sonunda devalüasyona gitmek zorunda kaldı. Devalüasyon, yabancı para cinsinden alınan borçları yerel para karşılığında bir anda ağırlaştırdı.\n\nBu noktada ekonomik bir sorun, bir güven sorununa dönüştü. Bankalarının zor durumda olduğu söylentileri yayılınca vatandaşlar mevduatlarını çekmek için kuyruklara girdi. Söylentiler panikten beslendi, panik de söylentileri körükledi. Bankalar kredi vermeyi kesince işletmeler yatırımı durdurdu, işsizlik arttı; işsizlik arttıkça da harcamalar azaldı. Ekonomi, klasik bir kısır döngüye girmişti.\n\nHükümetin kemer sıkma politikası ise tartışmalı sonuçlar doğurdu. Bir kesim, bütçe açığını kapatmak için harcamaların kısılmasının kaçınılmaz olduğunu savundu. Diğerleri, kriz ortamında kamu harcamalarının azaltılmasının durgunluğu derinleştirdiğini ileri sürdü. İktisatçılar arasında bu tür politikaların etkisi hâlâ tartışılmaktadır; tek bir doğru cevap olduğunu söylemek zordur.\n\nMercan Adaları örneğinden çıkarılacak ders şudur: Kriz, fırtınalar yüzünden patlak vermiş gibi görünse de, asıl zemin yıllar içinde hazırlanmıştı. Tetikleyici olay ile kök nedeni birbirinden ayırmak, gelecekteki krizleri önlemenin ilk adımıdır.',
      null,
      [
        q('main_idea', 'Metnin ana fikri nedir?', ['Kriz tek bir nedenden değil, birbirini besleyen birçok etkenden kaynaklandı.', 'Kriz yalnızca fırtınalar yüzünden çıktı.', 'Kemer sıkma politikası krizi hemen çözdü.'], 0),
        q('specific_information', 'Metne göre krizin kök nedeni neydi?', ['Ülkenin turizme aşırı bağımlı olması', 'Fırtınalar', 'Bankaların kapanması'], 0),
        q('mc_comprehension', 'Devalüasyon borçları neden ağırlaştırdı?', ['Borçlar yabancı para cinsinden alınmıştı.', 'Faizler sıfıra indi.', 'Turistler borç ödemeyi bıraktı.'], 0),
        q('contextual_vocabulary', '"Söylentiler panikten beslendi, panik de söylentileri körükledi." Bu cümle neyi anlatıyor?', ['Birbirini güçlendiren iki etkeni (bir kısır döngüyü)', 'Söylentilerin sona erdiğini', 'Paniğin bir avantaj olduğunu'], 0),
        q('true_false', 'Yazar, kemer sıkma politikasının kesinlikle doğru olduğunu savunuyor.', ['Doğru', 'Yanlış'], 1),
        q('mc_comprehension', 'Yazara göre krizleri önlemenin ilk adımı nedir?', ['Tetikleyici olayı kök nedenden ayırmak', 'Turizmi tamamen yasaklamak', 'Bankaları kapatmak'], 0),
      ],
      [['perde arkası', 'behind the scenes // hinter den Kulissen // iza kulisa'], ['dalgalanma', 'fluctuation // Schwankung // oscilacija'], ['cinsinden', 'denominated in // in (Währung) // u (valuti)'], ['mevduat', 'bank deposit // Einlage // depozit, ušteđevina'], ['söylenti', 'rumour // Gerücht // glasina'], ['patlak vermek', 'to break out // ausbrechen // izbiti'], ['zemin hazırlamak', 'to pave the way // den Boden bereiten // pripremiti teren']]),
    x: [
      O('sentence_ordering', 'Put the chain of events in order. // Ordne die Ereigniskette. // Poredaj lanac događaja.', 'Fırtınalar limanlara ve otellere zarar verdi. || Turist sayısı ve döviz girişi azaldı. || Yerel para değer kaybetti ve devalüasyon yapıldı. || Borçlar ağırlaştı ve bankalara güven sarsıldı. || Krediler kesildi, işsizlik arttı.'),
      K('word_categorization', [['root cause // Grundursache // osnovni uzrok', ['tek sektöre bağımlılık', 'yabancı para cinsinden borçlanma']], ['trigger // Auslöser // okidač', ['iki kötü fırtına mevsimi']], ['consequence // Folge // posljedica', ['devalüasyon', 'güven kaybı', 'işsizlik']]]),
      M('definition_matching', [['mevduat', 'bankaya yatırılan para'], ['söylenti', 'doğruluğu belli olmayan, ağızdan ağıza dolaşan haber'], ['patlak vermek', 'birdenbire ortaya çıkmak'], ['dalgalanma', 'bir inip bir çıkma']]),
      C('long_reading', 'How does the text treat the austerity debate? // Wie behandelt der Text die Sparpolitik? // Kako tekst tretira štednju?', ['it presents both views and says economists still disagree // beide Seiten, Ökonomen uneinig // predstavlja oba stava, ekonomisti se i dalje ne slažu', 'it says austerity always works // wirkt immer // da uvijek djeluje', 'it ignores it // ignoriert // ignoriše je'], 0),
    ],
  },
  3: {
    i: 'Grammar: -mAsI nedeniyle / sebebiyle, -DIğIndAn (dolayı), -dAn ötürü, bare ablative, -mAsI hasebiyle, sayesinde vs. yüzünden. // Grammatik: kausale Satzglieder. // Gramatika: uzročni izrazi.',
    v: [
      adj('mütevellit', 'arising from|resulting from (with ablative; Ottoman, often ironic) // herrührend von // koji proizlazi iz', { reg: 'formal' }),
      v('hasebiyle', 'preposition', 'by reason of|on account of (Ottoman, official) // aufgrund (veraltet) // usljed|po osnovu', { reg: 'formal' }),
      ph('sebebiyet vermek', 'to cause|to give rise to (legal) // verursachen (juristisch) // prouzrokovati', { reg: 'formal' }),
    ],
    s: [
      s('Bu, tamamen dikkatsizlikten mütevellit bir hataydı.', 'This was a mistake arising purely from carelessness. // Ein aus Unachtsamkeit entstandener Fehler. // Bila je to greška nastala isključivo iz nepažnje.', 'mütevellit'),
      s('Görevi hasebiyle sık sık yurt dışına gidiyor.', 'On account of his position he often travels abroad. // Aufgrund seines Amtes. // Zbog svoje funkcije često putuje u inostranstvo.', 'hasebiyle'),
      s('Kazaya sebebiyet veren sürücü hakkında soruşturma başlatıldı.', 'An investigation was opened into the driver who caused the accident. // Der den Unfall verursachende Fahrer. // Pokrenuta je istraga protiv vozača koji je prouzrokovao nesreću.', 'sebebiyet veren'),
    ],
    g: gn('tr-g-causal-advanced', 'Cause from neutral to formal: -DIğI için → -DIğIndAn (dolayı) → -mAsI nedeniyle / sebebiyle / dolayısıyla (news, reports) → N-dAn ötürü → -mAsI hasebiyle, N-dAn mütevellit (Ottoman; mütevellit is often ironic today). Bare ablative for emotions and states: Sevinçten ağladı, Yorgunluktan uyuyakaldı. sayesinde (thanks to) for positive causes, yüzünden (because of, blame) for negative ones – swapping them creates irony. Note: nedeniyle takes a noun or -mAsI clause (Havanın bozması nedeniyle), not -DIğI. // Neutral → formell: -DIğI için → -DIğIndAn → -mAsI nedeniyle/sebebiyle → -dAn ötürü → -mAsI hasebiyle, -dAn mütevellit. Bloßer Ablativ für Gefühle (Sevinçten ağladı). sayesinde = positiv, yüzünden = negativ. nedeniyle nach Nomen/-mAsI. // Neutralno → formalno: -DIğI için → -DIğIndAn → -mAsI nedeniyle/sebebiyle → -dAn ötürü → -mAsI hasebiyle, -dAn mütevellit. Goli ablativ za osjećanja (Sevinçten ağladı). sayesinde = pozitivno, yüzünden = negativno. nedeniyle poslije imenice/-mAsI.', [
      ['Bakım çalışmaları nedeniyle hat bir hafta kapalı kalacak.', 'Because of maintenance work the line will be closed for a week. // Wegen Wartungsarbeiten. // Zbog radova na održavanju linija će biti zatvorena sedmicu dana.'],
      ['Heyecandan ne diyeceğimi unuttum.', 'I forgot what to say out of excitement. // Vor Aufregung. // Od uzbuđenja sam zaboravio šta ću reći.'],
    ]),
    x: [
      I('sentence_transformation', 'Rewrite with -mAsI nedeniyle: Yol buzlandı, kazalar arttı. → Yolun … // Mit -mAsI nedeniyle. // S -mAsI nedeniyle.', 'buzlanması nedeniyle kazalar arttı|Yolun buzlanması nedeniyle kazalar arttı.'),
      Z('multiple_blanks', 'Sevinç___ ağlamaya başladı. · Senin ___ projeyi zamanında bitirdik (thanks). · Senin ___ otobüsü kaçırdık (blame).', ['ten :: ten,e,le', 'sayende :: sayende,yüzünden,için', 'yüzünden :: yüzünden,sayende,gibi']),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist korrekt? // Koja je rečenica ispravna?', ['Grevin sürmesi nedeniyle seferler iptal edildi.', 'Grev sürdüğü nedeniyle seferler iptal edildi.', 'Grev sürmekten nedeniyle seferler iptal edildi.'], 0),
      C('mc_comprehension', '"Senin sayende her şey mahvoldu!" The speaker is… // Der Sprecher ist … // Govornik je…', ['ironic – blaming you // ironisch, gibt dir die Schuld // ironičan – krivi tebe', 'thanking you // dankt dir // zahvaljuje ti', 'neutral // neutral // neutralan'], 0),
      M('word_matching', [['-DIğI için', 'neutral // neutral // neutralno'], ['-mAsI nedeniyle', 'written, news // schriftlich // pisano, vijesti'], ['-mAsI hasebiyle', 'Ottoman, official // osmanisch, amtlich // osmanski, službeno'], ['-dAn mütevellit', 'Ottoman, often ironic // osmanisch, oft ironisch // osmanski, često ironično']]),
    ],
  },
  4: {
    i: 'Listening: a (fictional) radio analysis – why young people leave small towns for big cities: push and pull factors. // Hören: eine fiktive Radioanalyse über Landflucht. // Slušanje: izmišljena radijska analiza o odlasku mladih u velike gradove.',
    v: [
      ph('itici güç', 'push factor|driving force // die treibende Kraft // pokretačka sila|potisni faktor'),
      ph('çekim merkezi', 'centre of attraction|magnet // der Anziehungspunkt // centar privlačenja'),
      n('piyasa', 'market (economy) // der Markt // tržište'),
    ],
    s: [
      s('İşsizlik, göçün en önemli itici gücü olarak görülüyor.', 'Unemployment is seen as the main push factor of migration. // Die treibende Kraft der Migration. // Nezaposlenost se smatra glavnom pokretačkom silom migracije.', 'itici gücü'),
      s('Üniversite, kasabayı bölgenin çekim merkezi hâline getirdi.', 'The university turned the town into the region\'s centre of attraction. // Zum Anziehungspunkt. // Univerzitet je gradić pretvorio u centar privlačenja regije.', 'çekim merkezi'),
      s('Konut piyasasında fiyatlar hızla değişiyor.', 'Prices on the housing market are changing rapidly. // Auf dem Wohnungsmarkt. // Na tržištu nekretnina cijene se brzo mijenjaju.', 'piyasasında'),
    ],
    x: [
      C('extended_listening', 'According to the guest, why is migration hard to explain with one reason? // Warum keine einzige Ursache? // Zašto se migracija ne može objasniti jednim razlogom?', ['push and pull factors work together and reinforce each other // Push- und Pull-Faktoren verstärken sich // potisni i privlačni faktori djeluju zajedno', 'there is no migration // es gibt keine Migration // nema migracije', 'only salaries matter // nur Gehälter // samo plate su važne'], 0, { a: '(Kurgusal bir radyo programı.) Sunucu: Gençler neden küçük şehirlerden büyük şehirlere taşınıyor? Stüdyoda sosyolog Doç. Dr. Arda Tekin var. Hocam, tek bir nedenden söz edebilir miyiz? Konuk: Ne yazık ki hayır. Göç genellikle itici ve çekici etkenlerin bir araya gelmesinden kaynaklanır. İtici güç, çoğu zaman küçük yerlerde iş imkânlarının sınırlı olmasıdır. Ne var ki yalnızca iş değil; kültürel olanakların azlığı, özellikle genç kadınlar için sosyal baskı da önemli bir etken. Çekici tarafta ise büyük şehrin üniversiteleri, iş piyasası ve sunduğu anonimlik var. Sunucu: Peki bu bir kısır döngü mü? Konuk: Bir anlamda evet. Gençler gittikçe küçük şehirdeki işletmeler kalifiye çalışan bulamıyor; dolayısıyla yeni işler açılmıyor, bu da daha fazla genci göçe itiyor. Hâl böyleyken son yıllarda uzaktan çalışmanın yaygınlaşmasıyla bazı gençlerin geri döndüğünü de görüyoruz. Bu eğilimin kalıcı olup olmayacağını ise zaman gösterecek.' }),
      C('specific_information', 'Which factor does the guest mention especially for young women? // Faktor speziell für junge Frauen? // Faktor posebno za mlade žene?', ['social pressure // sozialer Druck // društveni pritisak', 'high rents // hohe Mieten // visoke kirije', 'bad weather // schlechtes Wetter // loše vrijeme'], 0, { a: 'kültürel olanakların azlığı, özellikle genç kadınlar için sosyal baskı da önemli bir etken.' }),
      C('listen_select', 'What new trend does the guest mention? // Welcher neue Trend? // Koji novi trend?', ['some young people returning thanks to remote work // Rückkehr durch Homeoffice // povratak nekih mladih zbog rada na daljinu', 'all young people staying // alle bleiben // svi ostaju', 'cities banning migration // Städte verbieten Zuzug // gradovi zabranjuju doseljavanje'], 0, { a: 'son yıllarda uzaktan çalışmanın yaygınlaşmasıyla bazı gençlerin geri döndüğünü de görüyoruz.' }),
      C('speaker_intention', '"Bu eğilimin kalıcı olup olmayacağını ise zaman gösterecek." The guest is… // Der Gast ist … // Gost je…', ['cautious – not overclaiming // vorsichtig // oprezan – ne tvrdi previše', 'certain the trend will last // sicher // siguran', 'dismissive // abwertend // omalovažavajući'], 0, { a: 'Bu eğilimin kalıcı olup olmayacağını ise zaman gösterecek.' }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Göç genellikle itici ve çekici etkenlerin bir araya gelmesinden kaynaklanır.', { a: 'Göç genellikle itici ve çekici etkenlerin bir araya gelmesinden kaynaklanır.' }),
    ],
  },
  5: {
    i: 'Writing: a cause-and-effect essay – distinguish root causes from triggers, show chains, avoid confusing correlation with causation. // Schreiben: ein Ursache-Wirkungs-Essay. // Pisanje: esej o uzroku i posljedici.',
    v: [
      ph('ardında yatan', 'underlying|lying behind // dahinterliegend // koji leži iza'),
      adj('eş zamanlı', 'simultaneous // gleichzeitig // istovremen'),
      vb('indirgemek', 'indirgiyorum', 'to reduce (to)|to boil down to // reduzieren auf // svesti na'),
    ],
    s: [
      s('Davranışın ardında yatan nedenleri anlamaya çalışmalıyız.', 'We must try to understand the reasons underlying the behaviour. // Die dahinterliegenden Gründe. // Moramo pokušati razumjeti razloge koji leže iza tog ponašanja.', 'ardında yatan'),
      s('İki olayın eş zamanlı olması, birinin diğerine neden olduğu anlamına gelmez.', 'Two events happening simultaneously doesn\'t mean one caused the other. // Gleichzeitigkeit ist keine Ursache. // To što su se dva događaja desila istovremeno ne znači da je jedan uzrokovao drugi.', 'eş zamanlı'),
      s('Bu karmaşık sorunu tek bir nedene indirgemek yanlış olur.', 'It would be wrong to reduce this complex problem to a single cause. // Auf eine Ursache reduzieren. // Bilo bi pogrešno svesti ovaj složen problem na jedan uzrok.', 'indirgemek'),
    ],
    x: [
      C('correct_sentence_selection', 'Which sentence avoids confusing correlation with causation? // Welcher Satz verwechselt nicht Korrelation und Kausalität? // Koja rečenica ne miješa korelaciju i uzročnost?', ['Dondurma satışları ile boğulma vakaları yazın birlikte artıyor; ikisinin ardında yatan ortak etken sıcak havadır.', 'Dondurma satışları boğulmalara neden oluyor.', 'Boğulma vakaları dondurma satışlarını artırıyor.'], 0),
      O('sentence_ordering', 'Order the paragraph. // Ordne den Absatz. // Poredaj pasus.', 'Şehirlerdeki trafik sorununu tek bir nedene indirgemek mümkün değil. || Kök neden, onlarca yıl boyunca toplu taşıma yerine özel araca dayalı planlama yapılmasıdır. || Buna, hızlı nüfus artışı ve yetersiz otopark düzenlemesi eklenince sorun büyüdü. || Dolayısıyla çözüm de tek bir önlemle değil, kapsamlı bir planla mümkün olabilir.'),
      Z('fill_blank', 'Sorunun ardında ___ asıl neden yetersiz eğitimdir. · Bu durumu tek bir etkene ___ doğru değil.', ['yatan :: yatan,kalan,duran', 'indirgemek :: indirgemek,yükseltmek,kaynaklanmak']),
      W('essay', 'Write a cause-and-effect essay (150–180 words): "Why do many people read fewer books today?" Distinguish at least one root cause and one trigger, describe a chain, and be careful not to overclaim. Use: kaynaklanmak, dolayısıyla, -mAsI nedeniyle, ardında yatan. // Ursache-Wirkungs-Essay: Warum lesen viele weniger? // Esej: zašto mnogi danas čitaju manje knjiga?', 150, 180, 'Birçok kişi bugün eskisine göre daha az kitap okuduğunu söylüyor. Bu eğilimi tek bir nedene indirgemek yanıltıcı olur; birbirini besleyen birkaç etkenden söz etmek daha doğru.\n\nBence ardında yatan kök neden, dikkatimizin sürekli bölünmesidir. Akıllı telefonların yaygınlaşması nedeniyle gün içinde onlarca bildirim alıyoruz. Bu durum, uzun ve kesintisiz bir metne odaklanmayı zorlaştırıyor. Odaklanmak zorlaştıkça okumak keyif vermiyor; keyif vermediği için de daha az okuyoruz. Böylece bir kısır döngü oluşuyor.\n\nBuna ek olarak, uzun çalışma saatleri ve yorgunluktan ötürü pek çok kişi akşamları daha az emek isteyen eğlencelere yöneliyor. Dolayısıyla sorun yalnızca teknolojiden kaynaklanmıyor; yaşam tarzımızla da ilgili.\n\nYine de genelleme yapmaktan kaçınmak gerekir: Sesli kitaplar ve okuma kulüpleri sayesinde okumaya yeniden başlayanlar da var. Belki de değişen, okuyup okumadığımızdan çok, nasıl okuduğumuzdur.', ['root cause & trigger // Grundursache & Auslöser // uzrok i okidač', 'chain // Kette // lanac', 'caution // Vorsicht // oprez'], { rubric: ['structure', 'coherence', 'grammar', 'vocabulary'] }),
    ],
  },
  6: {
    i: 'Dialogue: "Who is to blame?" – neighbours argue about water damage in a building: blame, responsibility, shifting fault, and finding the real cause. // Dialog: Wer ist schuld? // Dijalog: Ko je kriv?',
    v: [
      ph('günah keçisi', 'scapegoat // der Sündenbock // žrtveni jarac'),
      ph('suçu üstüne atmak', 'to put the blame on someone // die Schuld zuschieben // svaliti krivicu na nekoga'),
      ph('sorumlu tutmak', 'to hold responsible // verantwortlich machen // smatrati odgovornim'),
      n('ihmal', 'negligence|neglect // die Fahrlässigkeit|Vernachlässigung // nemar|zanemarivanje'),
    ],
    s: [
      s('Proje başarısız olunca stajyeri günah keçisi yaptılar.', 'When the project failed, they made the intern the scapegoat. // Zum Sündenbock gemacht. // Kad je projekat propao, od pripravnika su napravili žrtvenog jarca.', 'günah keçisi'),
      s('Kendi hatasını kabul etmek yerine suçu benim üstüme attı.', 'Instead of admitting his own mistake, he put the blame on me. // Schob mir die Schuld zu. // Umjesto da prizna svoju grešku, svalio je krivicu na mene.', 'suçu benim üstüme attı'),
      s('Hasardan yönetimi sorumlu tutuyoruz.', 'We hold the management responsible for the damage. // Wir machen die Verwaltung verantwortlich. // Za štetu smatramo odgovornom upravu.', 'sorumlu tutuyoruz'),
      s('Bakımın ihmal edilmesi asansörün bozulmasına yol açtı.', 'Neglect of maintenance led to the lift breaking down. // Vernachlässigung der Wartung. // Zanemarivanje održavanja dovelo je do kvara lifta.', 'ihmal'),
    ],
    d: dl('Su Kimden Sızıyor? // Woher kommt das Wasser? // Odakle curi voda?', 'Fictional: in an apartment building, Selma (2nd floor) finds water damage on her ceiling; she talks with Murat (3rd floor) and the building manager, Nihat Bey. // Fiktiv. // Izmišljeno.', [
      ['Selma', 'Murat Bey, mutfağımın tavanı sırılsıklam oldu. Sizin daireden su sızıyor olabilir mi?', 'Mr Murat, my kitchen ceiling is soaking wet. Could water be leaking from your flat? // Mein Küchendach ist durchnässt. // Gospodine Murat, plafon u mojoj kuhinji je potpuno mokar. Može li biti da voda curi iz vašeg stana?'],
      ['Murat', 'Hemen suçu benim üstüme atmayın lütfen! Bizim evde her şey kuru. Kaldı ki çamaşır makinemizi geçen ay yeniledik.', 'Please don\'t immediately put the blame on me! Everything is dry in our flat. Besides, we replaced our washing machine last month. // Schieben Sie mir nicht gleich die Schuld zu! // Molim vas, nemojte odmah svaljivati krivicu na mene! Kod nas je sve suho. Uostalom, prošlog mjeseca smo zamijenili veš-mašinu.'],
      ['Selma', 'Sizi günah keçisi yapmak gibi bir niyetim yok, inanın. Sadece nedenini anlamak istiyorum, çünkü leke her gün büyüyor.', 'I have no intention of making you a scapegoat, believe me. I just want to understand the cause, because the stain is getting bigger every day. // Ich will Sie nicht zum Sündenbock machen. // Nemam namjeru da vas napravim žrtvenim jarcem, vjerujte. Samo želim shvatiti uzrok, jer se mrlja svaki dan širi.'],
      ['Nihat Bey', 'Komşular, durun bakalım. Ben tesisatçıyı çağırdım, baktı. Sorun ne Murat Bey\'in dairesinden ne de sizin mutfağınızdan kaynaklanıyor. Binanın ortak boru hattı çatlamış.', 'Neighbours, hold on. I called the plumber and he had a look. The problem doesn\'t stem from Mr Murat\'s flat or from your kitchen. The building\'s shared pipe has cracked. // Das gemeinsame Rohr ist gerissen. // Komšije, polako. Pozvao sam vodoinstalatera i pogledao je. Problem ne proizlazi ni iz stana gospodina Murata ni iz vaše kuhinje. Napukla je zajednička cijev zgrade.'],
      ['Selma', 'Peki boru neden çatladı? Geçen kış da benzer bir sorun yaşanmıştı. Bu bir ihmal değil mi?', 'And why did the pipe crack? There was a similar problem last winter. Isn\'t this negligence? // Ist das nicht Fahrlässigkeit? // A zašto je cijev napukla? I prošle zime je bio sličan problem. Nije li to nemar?'],
      ['Nihat Bey', 'Haklılık payınız var. Borular eski; değiştirilmesini önermiştim ama toplantıda bütçe nedeniyle ertelendi. Dolayısıyla tek bir kişiyi sorumlu tutmak doğru olmaz; hepimiz o kararda oy kullandık. Bu sefer masrafı aidattan karşılayıp boruların tamamını yenileyelim derim.', 'You have a point. The pipes are old; I had suggested replacing them, but at the meeting it was postponed for budget reasons. So it wouldn\'t be right to hold one person responsible – we all voted on that decision. This time I suggest we cover the cost from the service charges and renew all the pipes. // Man kann nicht eine Person verantwortlich machen. // Imate pravo. Cijevi su stare; predlagao sam da se zamijene, ali je na sastanku to odgođeno zbog budžeta. Dakle, ne bi bilo ispravno smatrati jednu osobu odgovornom; svi smo glasali za tu odluku. Ovaj put predlažem da trošak pokrijemo iz zajedničkih sredstava i obnovimo sve cijevi.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is the real cause of the leak? // Wahre Ursache? // Stvarni uzrok?', ['a cracked shared pipe // ein gerissenes gemeinsames Rohr // napukla zajednička cijev', 'Murat\'s washing machine // Murats Waschmaschine // Muratova veš-mašina', 'Selma\'s kitchen // Selmas Küche // Selmina kuhinja'], 0),
      C('dialogue_comprehension', 'Why was the pipe replacement postponed? // Warum verschoben? // Zašto je zamjena odgođena?', ['because of the budget // wegen des Budgets // zbog budžeta', 'because nobody noticed // niemand bemerkte es // niko nije primijetio', 'because the plumber was ill // Klempner krank // vodoinstalater je bio bolestan'], 0),
      C('speaker_intention', 'Why does Nihat Bey say "hepimiz o kararda oy kullandık"? // Warum sagt er das? // Zašto to kaže?', ['to share responsibility and avoid blaming one person // Verantwortung teilen // da podijeli odgovornost', 'to blame Selma // Selma beschuldigen // da okrivi Selmu', 'to end the friendship // Freundschaft beenden // da prekine prijateljstvo'], 0),
      K('word_categorization', [['blaming // beschuldigen // okrivljavanje', ['suçu üstüne atmak', 'günah keçisi yapmak', 'sorumlu tutmak']], ['de-escalating // deeskalieren // smirivanje', ['Haklılık payınız var', 'Sadece nedenini anlamak istiyorum', 'durun bakalım']]]),
      R('roleplay', 'Your team missed a deadline. A colleague blames you. Calmly reject the unfair blame, identify the real (shared) cause, and propose a solution. // Weise unfaire Schuld ruhig zurück. // Smireno odbij nepravednu krivicu.', [
        ['Meslektaş', 'Teslim tarihini senin yüzünden kaçırdık; raporu geç gönderdin.', 'We missed the deadline because of you; you sent the report late. // Deinetwegen. // Zbog tebe smo probili rok; kasno si poslao izvještaj.'],
        ['Sen', '…', true],
        ['Meslektaş', 'Yani benim de bir payım olduğunu mu söylüyorsun?', 'So you\'re saying I share some of the blame? // Ich habe also auch Schuld? // Znači kažeš da i ja imam udjela?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Grammar: result and conclusion connectors – dolayısıyla, bu itibarla, binaenaleyh, şu hâlde; cause connectors zira, mademki, nitekim. // Grammatik: Folge- und Grundkonnektoren. // Gramatika: veznici posljedice i uzroka.',
    v: [
      ph('bu itibarla', 'accordingly|in this respect (official) // demgemäß // shodno tome', { reg: 'formal' }),
      ph('şu hâlde', 'in that case|so then // in diesem Fall|also // u tom slučaju|dakle'),
      ph('ivme kazanmak', 'to gain momentum // an Fahrt gewinnen // dobiti na zamahu'),
    ],
    s: [
      s('Talebiniz yönetmeliğe uygundur; bu itibarla onaylanmıştır.', 'Your request complies with the regulation; accordingly, it has been approved. // Demgemäß genehmigt. // Vaš zahtjev je u skladu s pravilnikom; shodno tome je odobren.', 'bu itibarla'),
      s('Bilet kalmamış mı? Şu hâlde yarına erteleyelim.', 'No tickets left? In that case, let\'s postpone until tomorrow. // In diesem Fall verschieben wir. // Nema više karata? U tom slučaju, odgodimo za sutra.', 'Şu hâlde'),
      s('Kampanya sosyal medyada hızla ivme kazandı.', 'The campaign quickly gained momentum on social media. // Gewann schnell an Fahrt. // Kampanja je brzo dobila na zamahu na društvenim mrežama.', 'ivme kazandı'),
    ],
    g: gn('tr-g-causal-advanced', 'Result connectors (neutral → formal): bu yüzden, bundan dolayı, o yüzden (spoken) → dolayısıyla (therefore; very common) → bu itibarla (accordingly; official letters) → binaenaleyh (hence; Ottoman/legal, today rare or humorous). şu hâlde / o hâlde = in that case (drawing a practical conclusion). Cause connectors: çünkü (neutral), zira (formal; follows the main clause), mademki (since, given that – speaker treats the cause as accepted): Mademki geldin, yardım et. nitekim = as a matter of fact / and indeed (gives confirming evidence): Uyarmıştım; nitekim öyle oldu. // Folge: bu yüzden → dolayısıyla → bu itibarla (amtlich) → binaenaleyh (veraltet/scherzhaft); şu hâlde = in diesem Fall. Grund: çünkü, zira (formell, nachgestellt), mademki (da ja), nitekim (wie sich bestätigte). // Posljedica: bu yüzden → dolayısıyla → bu itibarla (službeno) → binaenaleyh (zastarjelo/šaljivo); şu hâlde = u tom slučaju. Uzrok: çünkü, zira (formalno, iza glavne rečenice), mademki (kad već), nitekim (kao što se i potvrdilo).', [
      ['Mademki bu kadar emin konuşuyorsun, kanıtını göster.', 'Since you\'re speaking so confidently, show your proof. // Da du so sicher bist … // Kad već tako sigurno govoriš, pokaži dokaz.'],
      ['Uzmanlar fiyatların artacağını söylemişti; nitekim öyle de oldu.', 'Experts had said prices would rise, and indeed that\'s what happened. // Und so kam es auch. // Stručnjaci su rekli da će cijene porasti; i tako je i bilo.'],
    ]),
    x: [
      Z('multiple_blanks', 'Eksik belge var; ___ başvurunuz işleme alınamamıştır. · ___ bu kadar istiyorsun, git o zaman. · Yağmur yağacak demiştim; ___ yağdı.', ['bu itibarla :: bu itibarla,mademki,nitekim', 'Mademki :: Mademki,Nitekim,Zira', 'nitekim :: nitekim,mademki,zira']),
      C('mc_comprehension', 'In which text type would you expect "binaenaleyh" today? // Wo erwartet man „binaenaleyh“? // Gdje se danas očekuje „binaenaleyh“?', ['an old legal text or a humorous imitation of formal style // alter Rechtstext oder Parodie // stari pravni tekst ili šaljiva imitacija', 'a text message to a friend // SMS an Freund // poruka prijatelju', 'a children\'s book // Kinderbuch // dječja knjiga'], 0),
      I('sentence_transformation', 'Combine with "zira" (reason after the main clause): Toplantıya katılamadım. Uçağım rötar yaptı. → … // Mit zira verbinden. // Spoji sa zira.', 'Toplantıya katılamadım, zira uçağım rötar yaptı.|Toplantıya katılamadım; zira uçağım rötar yaptı.'),
      O('word_ordering', 'Order: "In that case, let\'s start tomorrow." // Ordne. // Poredaj.', 'Şu hâlde yarın başlayalım'),
      M('word_matching', [['dolayısıyla', 'therefore // daher // stoga'], ['mademki', 'since (given that) // da ja // kad već'], ['nitekim', 'and indeed // und tatsächlich // kao što se i pokazalo'], ['zira', 'because (formal) // denn // jer (formalno)']]),
    ],
  },
  8: {
    i: 'Culture: fate and responsibility in proverbs and everyday sayings – between "kader" and "tedbir". // Kultur: Schicksal und Verantwortung in Sprichwörtern. // Kultura: sudbina i odgovornost u poslovicama.',
    v: [
      n('tevekkül', 'trust in God|resignation to fate // das Gottvertrauen|die Ergebung // tevekkul|pouzdanje u Boga'),
      n('mukadderat', 'destiny|fate (formal, Ottoman) // das Schicksal // sudbina (formalno)', { reg: 'formal' }),
      n('nasip', 'one\'s portion|lot (what is destined for one) // das Los|der zugedachte Anteil // nafaka|suđeno'),
      ph('kör talih', 'bad luck|blind fate // das blinde Schicksal|Pech // zla sreća|slijepa sudbina'),
      n('tedbir', 'precaution|measure // die Vorsichtsmaßnahme // mjera opreza'),
    ],
    s: [
      s('Elinden geleni yaptıktan sonra sonucu tevekkülle bekledi.', 'Having done her best, she awaited the result with trust and calm acceptance. // Mit Gottvertrauen. // Nakon što je dala sve od sebe, rezultat je čekala s tevekkulom.', 'tevekkülle'),
      s('Bir ülkenin mukadderatı birkaç kişinin kararına bırakılmamalı.', 'A country\'s destiny should not be left to the decision of a few people. // Das Schicksal eines Landes. // Sudbina jedne zemlje ne bi trebala biti prepuštena odluci nekolicine ljudi.', 'mukadderatı'),
      s('Bu evi almak nasip olmadı, başka bir ev buluruz.', 'It wasn\'t meant to be that we bought this house; we\'ll find another. // Es sollte nicht sein. // Nije nam bilo suđeno da kupimo ovu kuću, naći ćemo drugu.', 'nasip'),
      s('Kör talih, final maçında en iyi oyuncumuzu sakatladı.', 'Bad luck had our best player injured in the final. // Blindes Pech. // Zla sreća je u finalu povrijedila našeg najboljeg igrača.', 'Kör talih'),
      s('Deprem bölgesinde gerekli tedbirler alınmalı.', 'The necessary precautions must be taken in the earthquake zone. // Vorsichtsmaßnahmen treffen. // U zoni zemljotresa moraju se preduzeti potrebne mjere opreza.', 'tedbirler'),
    ],
    c: 'Turkish – like Bosnian – has a rich vocabulary for fate, much of it of Arabic and Persian origin and shared with the Ottoman cultural world: "kader" (fate), "kısmet" and "nasip" (one\'s lot), "alın yazısı" (lit. "forehead writing"), "mukadderat" (destiny, formal), "tevekkül" (trust in God / calm acceptance). Bosnian speakers will recognise "kismet", "nafaka", "tevekkul". These words are used by religious and secular speakers alike, often simply as polite or comforting formulas: "Kısmet değilmiş" (it wasn\'t meant to be) after a failed plan, "Nasipse" (if it\'s meant to be) before an uncertain one. At the same time, proverbs balance fate with personal responsibility. The well-known "Tedbir kuldan, takdir Allah\'tan" (precaution is up to the human, the decision up to God) asks people to do their part first. "Ne ekersen onu biçersin" (you reap what you sow) and "Damlaya damlaya göl olur" (drop by drop a lake forms) stress effort and consequences, while "Başa gelen çekilir" (what befalls you must be endured) and "Her işte bir hayır vardır" (there is good in everything) offer consolation. In public debate, the line between fate and responsibility can be sensitive: after accidents or disasters, commentators and citizens often criticise explanations that point only to fate and ask about precautions, planning and accountability. Learners should notice the register: "kader" and "kısmet" in everyday talk are usually conventional and gentle; in analytical texts, causes are expressed with "neden", "etken", "ihmal" and "sorumluluk". // Wie das Bosnische hat das Türkische viele Wörter für Schicksal, oft arabisch-persischen Ursprungs: „kader“, „kısmet“, „nasip“, „alın yazısı“, „mukadderat“, „tevekkül“ (bosn. kismet, nafaka, tevekkul). Sie werden von religiösen wie säkularen Sprechern als tröstende Formeln benutzt: „Kısmet değilmiş“, „Nasipse“. Sprichwörter balancieren Schicksal und Verantwortung: „Tedbir kuldan, takdir Allah\'tan“ (Vorsorge ist Sache des Menschen, die Entscheidung Gottes), „Ne ekersen onu biçersin“, „Damlaya damlaya göl olur“; Trost: „Başa gelen çekilir“, „Her işte bir hayır vardır“. Nach Unglücken kritisieren viele Erklärungen, die nur auf das Schicksal verweisen, und fragen nach Vorsorge und Verantwortung. Im Alltag sind „kader/kısmet“ meist konventionell; in Analysen spricht man von „neden, etken, ihmal, sorumluluk“. // Kao i bosanski, turski ima bogat rječnik za sudbinu, često arapsko-perzijskog porijekla: „kader“, „kısmet“, „nasip“, „alın yazısı“, „mukadderat“, „tevekkül“ (bos. kismet, nafaka, tevekkul). Koriste ih i religiozni i sekularni govornici kao utješne formule: „Kısmet değilmiş“, „Nasipse“. Poslovice balansiraju sudbinu i odgovornost: „Tedbir kuldan, takdir Allah\'tan“ (mjera je na čovjeku, odluka na Bogu), „Ne ekersen onu biçersin“, „Damlaya damlaya göl olur“; utjeha: „Başa gelen çekilir“, „Her işte bir hayır vardır“. Nakon nesreća mnogi kritikuju objašnjenja koja upućuju samo na sudbinu i pitaju za mjere opreza i odgovornost. U svakodnevici su „kader/kısmet“ uglavnom konvencionalni; u analizama se govori o „neden, etken, ihmal, sorumluluk“.',
    x: [
      M('word_matching', [['Tedbir kuldan, takdir Allah\'tan.', 'Do your part; the outcome is not in your hands. // Tu deinen Teil. // Uradi svoj dio, ishod nije u tvojim rukama.'], ['Ne ekersen onu biçersin.', 'You reap what you sow. // Wie man sät, so erntet man. // Šta posiješ, to ćeš i požnjeti.'], ['Damlaya damlaya göl olur.', 'Many small efforts add up. // Steter Tropfen … // Zrno po zrno – pogača.'], ['Başa gelen çekilir.', 'What befalls you must be endured. // Was kommt, muss man ertragen. // Šta te snađe, moraš podnijeti.']]),
      K('word_categorization', [['fate // Schicksal // sudbina', ['kısmet', 'nasip', 'alın yazısı', 'mukadderat']], ['responsibility / effort // Verantwortung // odgovornost', ['tedbir', 'sorumluluk', 'ihmal']]]),
      C('mc_comprehension', 'According to the text, what do many people criticise after disasters? // Was wird kritisiert? // Šta mnogi kritikuju?', ['explanations that point only to fate // Erklärungen nur mit Schicksal // objašnjenja koja upućuju samo na sudbinu', 'the use of proverbs // Sprichwörter // upotrebu poslovica', 'religious people // religiöse Menschen // religiozne ljude'], 0),
      C('appropriate_response', 'A friend didn\'t get a flat she really wanted. A gentle, conventional comfort: // Tröstende Formel: // Utješna formula:', ['Üzülme, kısmet değilmiş; daha iyisi çıkar.', 'Senin suçun, geç kaldın.', 'Bu ihmalin sonucudur.'], 0),
      W('open_question', 'Choose one Turkish proverb from this lesson and one Bosnian (or other) proverb with a similar meaning. Explain in 70–90 words what they say about fate and responsibility. // Vergleiche zwei Sprichwörter. // Uporedi dvije poslovice.', 70, 90, '"Tedbir kuldan, takdir Allah\'tan" atasözü, insanın önce elinden geleni yapması gerektiğini, sonucun ise her zaman kendi elinde olmadığını anlatır. Bosnacadaki "Čuvaj se, pa će te i Bog čuvati" sözü de benzer bir fikri dile getirir: Önce sen kendini koru, gerisi ondan sonra gelir. Bence her iki söz de kaderi inkâr etmiyor; ne var ki sorumluluğu kadere yüklemeye de izin vermiyor. Dolayısıyla bu sözler pasif bir teslimiyet değil, dengeli bir yaşam tavrı öğütlüyor.', ['two proverbs // zwei Sprichwörter // dvije poslovice', 'fate vs. responsibility // Schicksal vs. Verantwortung // sudbina i odgovornost']),
    ],
  },
  9: {
    i: 'Speaking: explaining a complex cause – multi-dimensional problems, interconnected factors, hedged causal claims. // Sprechen: eine komplexe Ursache erklären. // Govor: objašnjavanje složenog uzroka.',
    v: [
      adj('çok boyutlu', 'multi-dimensional|multifaceted // vielschichtig // višedimenzionalan'),
      ph('birbirine bağlı', 'interconnected|interdependent // miteinander verbunden // međusobno povezan'),
      vb('ateşlemek', 'ateşliyorum', 'to ignite|to spark (off) // entfachen|auslösen // zapaliti|potaknuti'),
    ],
    s: [
      s('İklim değişikliği çok boyutlu bir sorundur.', 'Climate change is a multi-dimensional problem. // Ein vielschichtiges Problem. // Klimatske promjene su višedimenzionalan problem.', 'çok boyutlu'),
      s('Eğitim, sağlık ve gelir düzeyi birbirine bağlı etkenlerdir.', 'Education, health and income level are interconnected factors. // Miteinander verbundene Faktoren. // Obrazovanje, zdravlje i nivo prihoda su međusobno povezani faktori.', 'birbirine bağlı'),
      s('Bir tweet, haftalarca sürecek bir tartışmayı ateşledi.', 'A single tweet sparked a debate that would last for weeks. // Entfachte eine Debatte. // Jedan tvit potaknuo je raspravu koja će trajati sedmicama.', 'ateşledi'),
    ],
    x: [
      P('presentation', { q: 'Explain a complex cause (about 60 seconds): "Why are housing prices rising in many big cities?" Speak generally (no invented figures). Mention at least three interconnected factors, separate root causes from triggers, and hedge your claims. // Erkläre komplexe Ursachen steigender Wohnpreise. // Objasni složene uzroke rasta cijena stanova.', m: 'Konut fiyatlarındaki artış çok boyutlu bir sorun ve tek bir nedene indirgemek bence yanıltıcı olur. İlk olarak, büyük şehirler iş ve eğitim imkânları nedeniyle sürekli göç alıyor; dolayısıyla konut talebi artıyor. İkincisi, inşaat maliyetlerinin yükselmesi arzı yavaşlatıyor. Üçüncüsü, pek çok kişi birikimini korumak için konuta yatırım yapıyor; bu da fiyatları daha da körükleyebiliyor. Bu etkenler birbirine bağlı: Fiyatlar arttıkça yatırım amaçlı alımlar cazip hâle geliyor, bu da fiyatları yeniden artırıyor. Kök neden belki de uzun vadeli planlama eksikliği; ani faiz değişiklikleri gibi olaylar ise daha çok tetikleyici rol oynuyor gibi görünüyor. Elbette her şehrin koşulları farklı ve bu konuda uzmanlar arasında da farklı görüşler var.', e: ['çok boyutlu', 'birbirine bağlı', 'dolayısıyla', 'kök neden', 'tetikleyici', 'gibi görünüyor'] }),
      C('appropriate_response', 'Someone says: "Gençler tembel olduğu için işsizlik artıyor." You want to challenge the simplification politely. // Vereinfachung höflich hinterfragen. // Učtivo ospori pojednostavljenje.', ['Bunu tek bir nedene indirgemek bence zor; ekonomik durum, eğitimle iş piyasası arasındaki uyumsuzluk gibi birbirine bağlı etkenler de var.', 'Haklısın, gençler tembel.', 'Bu çok saçma bir fikir.'], 0),
      P('read_aloud', { t: 'Tetikleyici olay ile kök nedeni birbirinden ayırmak, sorunu çözmenin ilk adımıdır.' }),
      R('guided_conversation', 'A journalist interviews you (as a fictional local expert) about why a town\'s main street shops are closing. Explain several causes and their connections, and hedge where needed. // Erkläre im Interview die Ursachen. // Objasni uzroke u intervjuu.', [
        ['Gazeteci', 'Çarşıdaki dükkânlar birer birer kapanıyor. Sizce bunun nedeni ne?', 'The shops in the high street are closing one by one. What do you think is the reason? // Warum schließen die Läden? // Radnje u čaršiji se zatvaraju jedna za drugom. Šta je po vašem mišljenju razlog?'],
        ['Sen', '…', true],
        ['Gazeteci', 'Peki belediye ne yapabilir?', 'And what can the municipality do? // Was kann die Stadt tun? // A šta općina može uraditi?'],
        ['Sen', '…', true],
      ]),
    ],
  },
  10: {
    i: 'Chapter review: causal vocabulary, formal causal structures, result connectors, fate vs. responsibility. // Kapitelwiederholung. // Ponavljanje poglavlja.',
    v: [],
    s: [
      s('Sorunun kök nedeni çözülmedikçe benzer krizler kaçınılmaz olacaktır.', 'As long as the root cause of the problem isn\'t solved, similar crises will be inevitable. // Solange die Grundursache nicht gelöst ist … // Dok se osnovni uzrok problema ne riješi, slične krize bit će neizbježne.', 'kök nedeni'),
    ],
    x: [
      Z('multiple_blanks', 'Arıza eski bir kablo___ kaynaklanıyordu. · Grevin sür___ nedeniyle seferler iptal edildi. · Başvurunuz eksik; bu ___ reddedilmiştir.', ['dan :: dan,a,la', 'mesi :: mesi,düğü,eceği', 'itibarla :: itibarla,hâlde,nedenle']),
      M('word_matching', [['tetiklemek', 'to trigger // auslösen // pokrenuti'], ['kısır döngü', 'vicious circle // Teufelskreis // začarani krug'], ['günah keçisi', 'scapegoat // Sündenbock // žrtveni jarac'], ['ihmal', 'negligence // Fahrlässigkeit // nemar'], ['tedbir', 'precaution // Vorsichtsmaßnahme // mjera opreza']]),
      C('reverse_translation', 'Owing to the heavy rain, the match was postponed. // Wegen des starken Regens … // Zbog jake kiše utakmica je odgođena.', ['Şiddetli yağmurdan ötürü maç ertelendi.', 'Şiddetli yağmur sayesinde maç ertelendi.', 'Şiddetli yağmura karşın maç ertelendi.'], 0),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Napiši šta čuješ.', 'Sorunun kök nedeni çözülmedikçe benzer krizler kaçınılmaz olacaktır.', { a: 'Sorunun kök nedeni çözülmedikçe benzer krizler kaçınılmaz olacaktır.' }),
      C('listen_select', 'What does the speaker identify as the trigger? // Was ist der Auslöser? // Šta govornik vidi kao okidač?', ['a sudden price increase // eine plötzliche Preiserhöhung // nagli rast cijena', 'years of poor planning // jahrelange schlechte Planung // godine lošeg planiranja', 'the weather // das Wetter // vrijeme'], 0, { a: 'Protestoların kök nedeni yıllardır süren kötü planlamaydı; ne var ki olayları tetikleyen, ulaşım ücretlerine yapılan ani zamdı.' }),
      W('essay', 'Write an analytical essay (170–200 words): "Why do some local traditions disappear?" Use a formal register, distinguish root causes and triggers, show at least one chain, and use at least four structures from this chapter (-mAsI nedeniyle, -dAn ötürü, kaynaklanmak, dolayısıyla, bu itibarla, zira, nitekim …). // Analytischer Essay: Warum verschwinden Traditionen? // Analitički esej: zašto nestaju lokalne tradicije?', 170, 200, 'Yerel geleneklerin kaybolması, çoğu zaman tek bir nedenden değil, birbirine bağlı birçok etkenden kaynaklanmaktadır.\n\nBu sürecin kök nedeni, kırsaldan kente göçün yol açtığı nüfus değişimidir. Gençlerin eğitim ve iş imkânları nedeniyle köylerden ayrılması, geleneklerin kuşaktan kuşağa aktarılmasını zorlaştırmaktadır. Dolayısıyla bir türküyü, bir el sanatını ya da bir düğün âdetini sürdürecek kişi sayısı azalmaktadır.\n\nKüreselleşmenin etkisi de göz ardı edilemez. Medya ve sosyal ağlar sayesinde dünyanın her yerinde benzer eğlence biçimleri yaygınlaşmakta, bu da yerel pratikleri "eski moda" gösterebilmektedir. Kaldı ki ekonomik baskılardan ötürü pek çok aile, zaman ve emek gerektiren gelenekleri sürdürmekte zorlanmaktadır.\n\nBazı durumlarda ise tek bir olay tetikleyici rol oynar: Örneğin son ustanın vefatı, bir zanaatın birdenbire yok olmasına neden olabilir.\n\nNe var ki bu süreç kaçınılmaz değildir. Nitekim bazı bölgelerde belgeleme projeleri ve gençlere yönelik atölyeler sayesinde unutulmaya yüz tutmuş gelenekler yeniden canlandırılmıştır. Bu itibarla çözüm, gelenekleri dondurmak değil, onları yaşayan kültürün bir parçası olarak yeniden anlamlandırmaktır.', ['formal register // formell // formalan registar', 'root vs. trigger // Ursache vs. Auslöser // uzrok i okidač', 'chain // Kette // lanac', 'four structures // vier Strukturen // četiri strukture'], { rubric: ['structure', 'formality', 'grammar', 'coherence'] }),
    ],
  },
};
module.exports = fin(ch);
