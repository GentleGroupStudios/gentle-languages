// B2 c07 Klima – Environment and climate
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, WHICH, LISTEN, RESP, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Climate and energy: emissions, fossil fuels, renewables, efficiency. // Klima und Energie: Emissionen, fossile Brennstoffe, Erneuerbare, Effizienz. // İklim ve enerji: emisyonlar, fosil yakıtlar, yenilenebilir enerji, verimlilik.',
    r: 'klimatske-promjene obnovljiva-energija hidroelektrana ugalj solarni-panel',
    v: [
      n('globalno zagrijavanje', 'n', null, 'global warming // die Erderwärmung // küresel ısınma'),
      n('fosilna goriva', 'n', null, 'fossil fuels // fossile Brennstoffe // fosil yakıtlar', { n: 'Plural; singular gorivo = fuel. // Plural; Singular gorivo. // Çoğul; tekili gorivo.' }),
      n('staklenički plinovi', 'm', null, 'greenhouse gases // die Treibhausgase // sera gazları', { n: 'Also: stakleničke plinove (acc.); “gasovi” is also used. // Auch „gasovi“. // “gasovi” da kullanılır.' }),
      n('vjetroelektrana', 'f', 'vjetroelektrane', 'wind farm // der Windpark // rüzgâr santrali'),
      n('termoelektrana', 'f', 'termoelektrane', 'thermal power plant // das Wärmekraftwerk // termik santral'),
      n('održivost', 'f', null, 'sustainability // die Nachhaltigkeit // sürdürülebilirlik'),
      n('energetska efikasnost', 'f', null, 'energy efficiency // die Energieeffizienz // enerji verimliliği'),
      n('ugljični otisak', 'm', null, 'carbon footprint // der CO2-Fußabdruck // karbon ayak izi'),
      vb('zagađivati', 'zagađujem,zagađuju,zagađivao', 'to pollute // verschmutzen // kirletmek'),
    ],
    s: [
      s('Termoelektrane na ugalj ispuštaju velike količine stakleničkih plinova.', 'Coal-fired power plants release large amounts of greenhouse gases. // Kohlekraftwerke stoßen große Mengen Treibhausgase aus. // Kömürle çalışan termik santraller büyük miktarda sera gazı salar.', 'stakleničkih plinova'),
      s('Bolja izolacija zgrada najjeftiniji je put do energetske efikasnosti.', 'Better building insulation is the cheapest route to energy efficiency. // Bessere Gebäudedämmung ist der billigste Weg zur Energieeffizienz. // Binaların daha iyi yalıtımı enerji verimliliğine giden en ucuz yoldur.', 'energetske efikasnosti'),
      s('Svaki let avionom povećava naš ugljični otisak.', 'Every flight increases our carbon footprint. // Jeder Flug vergrößert unseren CO2-Fußabdruck. // Her uçak yolculuğu karbon ayak izimizi büyütür.', 'ugljični otisak'),
    ],
    xa: 'o2 t1',
    x: [
      K('word_categorization', [['renewable // erneuerbar // yenilenebilir', ['vjetroelektrana', 'solarni panel', 'hidroelektrana']], ['fossil // fossil // fosil', ['termoelektrana na ugalj', 'nafta', 'zemni plin']]]),
      M('word_matching', [['globalno zagrijavanje', 'global warming // Erderwärmung // küresel ısınma'], ['održivost', 'sustainability // Nachhaltigkeit // sürdürülebilirlik'], ['ugljični otisak', 'carbon footprint // CO2-Fußabdruck // karbon ayak izi'], ['zagađivati', 'to pollute // verschmutzen // kirletmek']]),
      C('vocabulary_in_context', 'Na krovu škole postavljeno je pedeset ___.', ['solarnih panela', 'fosilnih goriva', 'termoelektrana'], 0),
    ],
  },
  2: {
    i: 'Read an article about small hydropower plants and the rivers of BiH. // Lies einen Artikel über Kleinwasserkraftwerke und die Flüsse Bosniens. // Küçük hidroelektrik santraller ve BiH nehirleri hakkında bir makale okuyun.',
    v: [
      n('mala hidroelektrana', 'f', 'male hidroelektrane', 'small hydropower plant // das Kleinwasserkraftwerk // küçük hidroelektrik santrali'),
      n('cjevovod', 'm', 'cjevovodi', 'pipeline // die Rohrleitung // boru hattı'),
      n('mještanin', 'm', 'mještani', 'local resident // der Anwohner|der Ortsansässige // yöre sakini', { n: 'Plural mještani; feminine mještanka. // Plural mještani; weiblich mještanka. // Çoğulu mještani; dişil mještanka.' }),
      n('ekosistem', 'm', 'ekosistemi', 'ecosystem // das Ökosystem // ekosistem'),
    ],
    rd: rd2('Zelena energija, suha korita', 'article',
      'Male hidroelektrane dugo su predstavljane kao čista, „zelena“ energija. Na prvi pogled, to ima smisla: voda se ne troši, a struja se proizvodi bez uglja. Zato su se posljednjih decenija u Bosni i Hercegovini, kao i u drugim zemljama Balkana, planirale i gradile brojne takve elektrane, najčešće na malim planinskim rijekama i potocima.\n\nKritičari, međutim, upozoravaju na drugu stranu priče. Mala hidroelektrana obično preusmjeri vodu u cjevovod dug nekoliko kilometara. Uslijed toga u prirodnom koritu ostaje malo vode, ponekad gotovo ništa, posebno ljeti. Ribe i drugi organizmi gube stanište, a cijeli ekosistem doline se mijenja. Mještani se žale da su ostali bez vode za stoku i bašte, a ponegdje i bez rijeke u kojoj su se kupali kao djeca.\n\nPored toga, ističu kritičari, većina takvih elektrana proizvodi vrlo malo struje u odnosu na štetu koju nanosi. Zagovornici odgovaraju da su potrebni svi obnovljivi izvori ako se želi odustati od uglja, i da problem nije tehnologija, nego loše planiranje i slaba kontrola.\n\nU nekoliko mjesta u BiH lokalno stanovništvo, često uz podršku ekoloških organizacija, organizovalo je dugotrajne proteste protiv gradnje. Neki projekti su zaustavljeni, a pitanje kako zaštititi rijeke i istovremeno proizvoditi čistu energiju i dalje je otvoreno.',
      [['preusmjeriti', 'to divert // umleiten // başka yöne çevirmek'], ['stanište', 'habitat // der Lebensraum // yaşam alanı'], ['nanositi štetu', 'to cause damage // Schaden anrichten // zarar vermek'], ['zagovornik', 'advocate // der Befürworter // savunucu'], ['dugotrajan', 'long-lasting // langwierig|lang anhaltend // uzun süreli']],
      [
        qi('Šta tekst prikazuje?', ['prednosti i nedostatke malih hidroelektrana', 'kako se gradi cjevovod', 'zašto je ugalj najbolji izvor energije'], 0),
        qs('Zašto u koritu ostaje malo vode?', ['Voda se preusmjerava u cjevovod.', 'Zbog suše svake zime.', 'Mještani je koriste za piće.'], 0),
        qm('Šta tvrde zagovornici?', ['Svi obnovljivi izvori su potrebni; problem je loše planiranje.', 'Ribe nisu važne.', 'Male elektrane proizvode najviše struje.'], 0),
        qt('Prema tekstu, svi projekti malih hidroelektrana u BiH su zaustavljeni.', 1),
        qv('U tekstu „uslijed toga“ znači …', ['kao posljedica toga', 'uprkos tome', 'prije toga'], 0),
      ]),
    x: [
      K('word_categorization', [['arguments for // Argumente dafür // lehte argümanlar', ['voda se ne troši', 'struja bez uglja', 'potrebni su svi obnovljivi izvori']], ['arguments against // Argumente dagegen // aleyhte argümanlar', ['suha korita', 'ribe gube stanište', 'malo struje, velika šteta']]]),
      C('long_reading', 'Kakav je ton teksta?', ['uravnotežen – prikazuje obje strane', 'potpuno za gradnju', 'šaljiv'], 0, { p: 'Male hidroelektrane dugo su predstavljane kao čista energija. Kritičari, međutim, upozoravaju na drugu stranu priče … Zagovornici odgovaraju da su potrebni svi obnovljivi izvori … Pitanje je i dalje otvoreno.' }),
    ],
  },
  3: {
    i: 'The past conditional: bio bih uradio; Da smo znali, … // Konditional der Vergangenheit: bio bih uradio; Da smo znali, … // Geçmiş şart: bio bih uradio; Da smo znali, …',
    r: 'sprijeciti',
    v: [
      v('bio bih', 'phrase', 'I would have (past conditional auxiliary) // ich wäre/hätte (Konditional II) // -ırdım|-mış olurdum (geçmiş şart)'),
      v('da smo znali', 'phrase', 'if we had known // wenn wir gewusst hätten // bilseydik'),
    ],
    s: [
      s('Da smo ranije reagovali, rijeka ne bi bila uništena.', 'If we had reacted earlier, the river would not have been destroyed. // Hätten wir früher reagiert, wäre der Fluss nicht zerstört worden. // Daha önce harekete geçseydik nehir yok edilmezdi.', 'ne bi bila uništena'),
      s('Bio bih došao na protest da nisam bio bolestan.', 'I would have come to the protest if I hadn’t been ill. // Ich wäre zum Protest gekommen, wenn ich nicht krank gewesen wäre. // Hasta olmasaydım protestoya gelirdim.', 'Bio bih došao', { alt: ['Bila bih došla na protest da nisam bila bolesna.'] }),
      s('Poplavu je bilo moguće spriječiti boljim planiranjem.', 'The flood could have been prevented with better planning. // Die Überschwemmung hätte durch bessere Planung verhindert werden können. // Sel daha iyi planlamayla önlenebilirdi.', 'spriječiti'),
    ],
    g: gn('bs-g-conditional-past', 'The past conditional = bio/bila + bih/bi/bismo/biste/bi + active participle: bio bih došao (I would have come). In speech the simple conditional is often used instead: došao bih. Unreal past condition: da + perfect: Da sam znao, bio bih došao / došao bih. Regret: Trebao sam …; Da sam bar …! Bilo bi bolje da smo … Use ako only for real conditions. // Konditional II = bio/bila + bih … + Partizip: bio bih došao. Mündlich oft einfacher Konditional. Irreal: da + Perfekt: Da sam znao, došao bih. Bedauern: Trebao sam …; Da sam bar …! // Geçmiş şart = bio/bila + bih … + ortaç: bio bih došao. Konuşmada sık sık basit şart. Gerçek dışı: da + perfekat: Da sam znao, došao bih. Pişmanlık: Trebao sam …; Da sam bar …!',
      [['Da je fabrika ugradila filtere, zrak bi bio čistiji.', 'If the factory had installed filters, the air would have been cleaner. // Hätte die Fabrik Filter eingebaut, wäre die Luft sauberer gewesen. // Fabrika filtre taksaydı hava daha temiz olurdu.']]),
    xa: 'o0 t2',
    x: [
      I('sentence_transformation', 'Unreal past: “Nismo znali za protest, pa nismo došli.” → Da … // Irreale Vergangenheit: // Geçmişte gerçek dışı:', 'Da smo znali za protest, došli bismo.|Da smo znali za protest, bili bismo došli.'),
      Z('verb_conjugation', 'Da je ljeto bilo kišno, rijeka ne ___ presušila. (biti)', ['bi'], 'If the summer had been rainy, the river would not have dried up. // Wäre der Sommer regnerisch gewesen, wäre der Fluss nicht ausgetrocknet. // Yaz yağışlı geçseydi nehir kurumazdı.'),
      C('correct_sentence_selection', WHICH, ['Da sam imao novca, kupio bih električni auto.', 'Ako bih imao novca, kupio sam električni auto.', 'Da sam imao novca, kupit ću električni auto.'], 0),
      C('tense_selection', 'Regret: “I should have recycled more.” // Bedauern: // Pişmanlık:', ['Trebao sam više reciklirati.', 'Trebam više reciklirati.', 'Trebat ću više reciklirati.'], 0),
    ],
  },
  4: {
    i: 'Listen to an interview with a climate expert. The expert is invented. // Hör ein Interview mit einer Klimaexpertin. Sie ist erfunden. // Bir iklim uzmanıyla röportaj dinleyin. Uzman uydurmadır.',
    v: [
      n('ekstremne vremenske prilike', 'f', null, 'extreme weather // extreme Wetterereignisse // aşırı hava olayları'),
      n('toplotni talas', 'm', 'toplotni talasi', 'heatwave // die Hitzewelle // sıcak hava dalgası'),
      vb('prilagođavati se', 'prilagođavam se,prilagođavaju se,prilagođavao se', 'to adapt (ongoing) // sich anpassen // uyum sağlamak'),
    ],
    s: [
      s('Toplotni talasi su sve češći i traju sve duže.', 'Heatwaves are becoming more frequent and lasting longer. // Hitzewellen werden häufiger und dauern länger. // Sıcak hava dalgaları gittikçe sıklaşıyor ve uzuyor.', 'Toplotni talasi'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'According to the expert, what must cities do besides reducing emissions? // Was müssen Städte laut Expertin außer Emissionssenkung tun? // Uzmana göre şehirler emisyonu azaltmanın yanında ne yapmalı?', ['adapt – more trees, shade and water // sich anpassen – mehr Bäume, Schatten, Wasser // uyum sağlamak – daha çok ağaç, gölge ve su', 'build more car parks // mehr Parkplätze bauen // daha çok otopark yapmak', 'nothing, it is too late // nichts, es ist zu spät // hiçbir şey, çok geç'], 0, { i: LISTEN, a: 'Novinar: Gospođo Kreso – naglašavamo da je naša gošća izmišljena stručnjakinja – da li su ekstremne vremenske prilike posljedica klimatskih promjena? – Stručnjakinja: Pojedinačno nevrijeme ne možemo direktno pripisati klimatskim promjenama. Ali trend je jasan: toplotni talasi su sve češći, a padavine sve neravnomjernije – dugo suše, pa obilne kiše. – Novinar: Šta gradovi mogu uraditi? – Stručnjakinja: Dvije stvari. Prvo, smanjiti emisije – javni prevoz, grijanje, izolacija. Drugo, prilagođavati se: više drveća, više hlada, javne česme, zelene površine umjesto betona. Da smo s tim počeli prije dvadeset godina, danas bi nam bilo lakše.' }),
      C('speaker_intention', 'Why does the expert say a single storm cannot be directly attributed to climate change? // Warum sagt die Expertin, ein einzelnes Unwetter lasse sich nicht direkt zuordnen? // Uzman neden tek bir fırtınanın doğrudan iklim değişikliğine bağlanamayacağını söylüyor?', ['to be scientifically precise // um wissenschaftlich genau zu sein // bilimsel olarak kesin olmak için', 'because she denies climate change // weil sie den Klimawandel leugnet // iklim değişikliğini inkâr ettiği için', 'to avoid the question // um der Frage auszuweichen // sorudan kaçmak için'], 0, { a: 'Pojedinačno nevrijeme ne možemo direktno pripisati klimatskim promjenama. Ali trend je jasan.' }),
      Z('listen_complete', 'Da smo s tim počeli prije dvadeset godina, danas bi nam bilo ___.', ['lakše'], 'If we had started with this twenty years ago, it would be easier for us today. // Hätten wir vor zwanzig Jahren damit angefangen, wäre es heute leichter. // Buna yirmi yıl önce başlasaydık bugün işimiz daha kolay olurdu.', { a: 'Da smo s tim počeli prije dvadeset godina, danas bi nam bilo lakše.' }),
    ],
  },
  5: {
    i: 'Cause and effect: zbog, uslijed, zahvaljujući, dovesti do, stoga. // Ursache und Wirkung: zbog, uslijed, zahvaljujući, dovesti do, stoga. // Neden ve sonuç: zbog, uslijed, zahvaljujući, dovesti do, stoga.',
    r: 'uzrok posljedica stoga',
    v: [
      v('uslijed', 'preposition', 'as a result of (Bosnian: + Gen, formal) // infolge (bosn.: + Gen.) // sonucunda (Boşnakçada + -in hâli)', { n: 'Also spelled usljed. // Auch usljed. // usljed de yazılır.' }),
      v('zahvaljujući', 'preposition', 'thanks to (Bosnian: + Dat) // dank (bosn.: + Dat.) // sayesinde (Boşnakçada + yönelme hâli)'),
      v('dovesti do', 'phrase', 'to lead to (Bosnian: + Gen) // führen zu // yol açmak'),
      vb('prouzrokovati', 'prouzrokujem,prouzrokuju,prouzrokovao', 'to cause // verursachen // neden olmak'),
    ],
    s: [
      s('Uslijed dugotrajne suše presušilo je nekoliko izvora.', 'As a result of the prolonged drought, several springs dried up. // Infolge der langen Dürre sind mehrere Quellen versiegt. // Uzun süren kuraklık sonucunda birkaç kaynak kurudu.', 'Uslijed'),
      s('Zahvaljujući volonterima, obala Une je očišćena za jedan vikend.', 'Thanks to volunteers, the bank of the Una was cleaned in one weekend. // Dank Freiwilligen wurde das Una-Ufer an einem Wochenende gereinigt. // Gönüllüler sayesinde Una kıyısı bir hafta sonunda temizlendi.', 'Zahvaljujući'),
      s('Nekontrolisana sječa šuma dovela je do klizišta.', 'Uncontrolled logging led to landslides. // Unkontrollierte Abholzung führte zu Erdrutschen. // Kontrolsüz orman kesimi heyelanlara yol açtı.', 'dovela je do'),
    ],
    g: gn('bs-g-cause-effect', 'Cause: zbog + Gen (neutral), uslijed + Gen (formal, often natural events), zahvaljujući + Dat (positive: thanks to), jer / zato što / budući da (clauses). Consequence: zato, zbog toga, stoga (formal), prema tome, pa (spoken), tako da; verbs dovesti do + Gen, izazvati, prouzrokovati, rezultirati + Instr. Do not use zahvaljujući for negative causes. // Ursache: zbog + Gen., uslijed + Gen. (formell), zahvaljujući + Dat. (positiv), jer / zato što / budući da. Folge: zato, stoga, prema tome, pa, tako da; dovesti do, izazvati, prouzrokovati. zahvaljujući nicht für Negatives. // Neden: zbog + -in hâli, uslijed + -in hâli (resmî), zahvaljujući + yönelme hâli (olumlu), jer / zato što / budući da. Sonuç: zato, stoga, prema tome, pa, tako da; dovesti do, izazvati, prouzrokovati. Olumsuz nedenler için zahvaljujući kullanılmaz.',
      [['Budući da je zrak zagađen, škole su zatvorene; stoga djeca uče od kuće.', 'Since the air is polluted, schools are closed; therefore the children are learning from home. // Da die Luft verschmutzt ist, sind die Schulen geschlossen; daher lernen die Kinder zu Hause. // Hava kirli olduğu için okullar kapalı; bu nedenle çocuklar evden öğreniyor.']]),
    xa: 'o0 t1',
    x: [
      C('case_selection', 'Uslijed obilnih ___ rijeka se izlila.', ['padavina', 'padavine', 'padavinama'], 0),
      C('correct_sentence_selection', WHICH, ['Zbog smoga je zabranjen saobraćaj u centru.', 'Zahvaljujući smogu, zabranjen je saobraćaj.', 'Zbog smog je zabranjen saobraćaj.'], 0),
      I('sentence_transformation', 'Use dovesti do: “Zbog zagađenja, broj ribe se smanjio.” → Zagađenje je … // Mit dovesti do: // dovesti do ile:', 'Zagađenje je dovelo do smanjenja broja ribe.|Zagađenje je dovelo do smanjenja broja riba.'),
      Z('multiple_blanks', 'Zima je bila topla, ___ nije bilo snijega na Bjelašnici. ___ toga, sezona je kraća.', ['pa|tako da :: pa,jer,iako', 'Zbog|Uslijed :: Zbog,Zahvaljujući,Iako'], 'The winter was warm, so there was no snow on Bjelašnica. Because of that, the season is shorter. // Der Winter war warm, also gab es keinen Schnee auf der Bjelašnica. Deshalb ist die Saison kürzer. // Kış ılık geçti, bu yüzden Bjelašnica’da kar yoktu. Bu nedenle sezon daha kısa.'),
    ],
  },
  6: {
    i: 'Activists and locals: a village resists a planned plant. The village and people are invented. // Aktivisten und Anwohner: ein Dorf wehrt sich gegen ein geplantes Kraftwerk. Dorf und Personen sind erfunden. // Aktivistler ve yöre halkı: bir köy planlanan santrale karşı çıkıyor. Köy ve kişiler uydurmadır.',
    v: [
      n('aktivistkinja', 'f', 'aktivistkinje', 'activist (female) // die Aktivistin // aktivist (kadın)', { n: 'Masculine: aktivista. // Männlich: aktivista. // Eril: aktivista.' }),
      n('dozvola za gradnju', 'f', 'dozvole za gradnju', 'building permit // die Baugenehmigung // inşaat izni'),
      v('mirno', 'adverb', 'peacefully // friedlich // barışçıl şekilde', { id: 'mirno-b2' }),
    ],
    d: dl('Most na rijeci // Die Brücke am Fluss // Nehirdeki köprü', 'An invented village in central Bosnia. Hasna (62) has been guarding the bridge for weeks; Emir, an engineer from Tuzla, visits. The story is inspired by real protests in BiH but is fictional. // Ein erfundenes Dorf in Zentralbosnien. Hasna (62) bewacht seit Wochen die Brücke; Emir, ein Ingenieur, besucht sie. Von realen Protesten inspiriert, aber erfunden. // Orta Bosna’da uydurma bir köy. Hasna (62) haftalardır köprüyü bekliyor; Tuzlalı mühendis Emir ziyarete geliyor. Gerçek protestolardan esinlenilmiş ama uydurmadır.', [
      ['Emir', 'Dobar dan. Vi ste gospođa Hasna? Čuo sam da ovdje dežurate danju i noću.', 'Good afternoon. Are you Mrs Hasna? I heard you’re keeping watch here day and night. // Guten Tag. Sind Sie Frau Hasna? Ich habe gehört, Sie halten hier Tag und Nacht Wache. // İyi günler. Hasna Hanım siz misiniz? Burada gece gündüz nöbet tuttuğunuzu duydum.'],
      ['Hasna', 'Jesam, sine. Mi žene se smjenjujemo. Mašine ne smiju preći most – mirno, bez svađe, ali ne smiju.', 'I am, son. We women take turns. The machines mustn’t cross the bridge – peacefully, without a fight, but they mustn’t. // Ja, mein Junge. Wir Frauen wechseln uns ab. Die Maschinen dürfen nicht über die Brücke – friedlich, ohne Streit, aber sie dürfen nicht. // Benim oğlum. Biz kadınlar nöbetleşe bekliyoruz. Makineler köprüden geçmemeli – barışçıl, kavgasız, ama geçmemeli.'],
      ['Emir', 'Ali investitor ima dozvolu za gradnju. Kaže da će elektrana dati struju za hiljadu domaćinstava.', 'But the investor has a building permit. He says the plant will provide electricity for a thousand households. // Aber der Investor hat eine Baugenehmigung. Er sagt, das Kraftwerk werde Strom für tausend Haushalte liefern. // Ama yatırımcının inşaat izni var. Santralin bin haneye elektrik vereceğini söylüyor.'],
      ['Hasna', 'Dozvolu je dobio, a nas niko nije pitao. Da su nas pitali, rekli bismo im da ljeti rijeka i ovako jedva teče.', 'He got the permit, but nobody asked us. If they had asked us, we would have told them that in summer the river barely flows as it is. // Die Genehmigung hat er bekommen, aber uns hat niemand gefragt. Hätte man uns gefragt, hätten wir gesagt, dass der Fluss im Sommer ohnehin kaum fließt. // İzni aldı ama bize kimse sormadı. Sorsalardı, yazın nehrin zaten zor aktığını söylerdik.'],
      ['Emir', 'Razumijem. Kao inženjer moram reći da i nama treba čista energija. Ugalj nije rješenje.', 'I understand. As an engineer I have to say we also need clean energy. Coal is no solution. // Ich verstehe. Als Ingenieur muss ich sagen, dass wir auch saubere Energie brauchen. Kohle ist keine Lösung. // Anlıyorum. Bir mühendis olarak temiz enerjiye ihtiyacımız olduğunu söylemeliyim. Kömür çözüm değil.'],
      ['Hasna', 'Slažem se. Neka stave solarne panele na krovove, neka griju škole pametnije. Ali rijeka je jedna. Kad je jednom stave u cijev, nema je više.', 'I agree. Let them put solar panels on roofs, let them heat schools more wisely. But there is only one river. Once they put it in a pipe, it’s gone. // Einverstanden. Sollen sie Solarmodule auf die Dächer setzen, die Schulen klüger heizen. Aber es gibt nur einen Fluss. Ist er einmal im Rohr, ist er weg. // Katılıyorum. Çatılara güneş paneli koysunlar, okulları daha akıllıca ısıtsınlar. Ama nehir bir tane. Bir kez boruya koydular mı, artık yok.'],
      ['Emir', 'Možda postoji kompromis – manja elektrana, više vode u koritu, stroža kontrola.', 'Maybe there’s a compromise – a smaller plant, more water left in the riverbed, stricter controls. // Vielleicht gibt es einen Kompromiss – ein kleineres Kraftwerk, mehr Wasser im Flussbett, strengere Kontrollen. // Belki bir uzlaşma vardır – daha küçük bir santral, yatakta daha çok su, daha sıkı denetim.'],
      ['Hasna', 'Možda. Ali to neka nam kažu ovdje, na mostu, a ne u nekoj kancelariji.', 'Maybe. But let them tell us that here, on the bridge, not in some office. // Vielleicht. Aber das sollen sie uns hier sagen, auf der Brücke, nicht in irgendeinem Büro. // Belki. Ama bunu bize burada, köprüde söylesinler, bir ofiste değil.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What is Hasna’s main complaint? // Was ist Hasnas Hauptkritik? // Hasna’nın asıl şikâyeti ne?', ['Nobody asked the locals before the permit was given. // Niemand hat die Anwohner gefragt. // İzin verilmeden önce yöre halkına sorulmadı.', 'She wants coal power. // Sie will Kohlestrom. // Kömür enerjisi istiyor.', 'She wants to sell her land. // Sie will ihr Land verkaufen. // Arazisini satmak istiyor.'], 0),
      C('dialogue_comprehension', 'What compromise does Emir suggest? // Welchen Kompromiss schlägt Emir vor? // Emir hangi uzlaşmayı öneriyor?', ['a smaller plant, more water in the riverbed, stricter controls // kleineres Kraftwerk, mehr Wasser, strengere Kontrollen // daha küçük santral, yatakta daha çok su, sıkı denetim', 'moving the village // das Dorf umsiedeln // köyü taşımak', 'a new bridge // eine neue Brücke // yeni bir köprü'], 0),
      C('speaker_intention', '“Mirno, bez svađe, ali ne smiju.” Hasna wants to stress that … // Hasna will betonen, dass … // Hasna … vurgulamak istiyor.', ['the protest is peaceful but determined // der Protest friedlich, aber entschlossen ist // protestonun barışçıl ama kararlı olduğunu', 'she is afraid of the workers // sie Angst vor den Arbeitern hat // işçilerden korktuğunu', 'she will leave soon // sie bald geht // yakında gideceğini'], 0),
      I('sentence_transformation', 'Report: Hasna: „Nas niko nije pitao.“ → Hasna kaže … // Indirekte Rede: // Dolaylı anlatım:', 'Hasna kaže da njih niko nije pitao.|Hasna kaže da ih niko nije pitao.'),
    ],
  },
  7: {
    i: 'The rivers of Bosnia and Herzegovina: Neretva, Drina, Una and others. // Die Flüsse Bosniens: Neretva, Drina, Una und andere. // Bosna-Hersek’in nehirleri: Neretva, Drina, Una ve diğerleri.',
    r: 'kanjon',
    v: [
      n('sliv', 'm', 'slivovi', 'river basin|catchment // das Einzugsgebiet // havza'),
      vb('ulijevati se', 'ulijeva se,ulijevaju se,ulijevao se', 'to flow into // münden // dökülmek (nehir)'),
    ],
    c: 'Rivers shape the landscape and the identity of Bosnia and Herzegovina; the country’s very name comes from the river Bosna. Most rivers – the Una, Sana, Vrbas, Bosna and Drina – belong to the Black Sea basin: they flow north into the Sava, which forms much of the northern border, and on into the Danube. The Neretva, by contrast, flows south through Konjic, Jablanica and Mostar into the Adriatic Sea, which is why its water is noticeably colder and greener. The Drina forms a long stretch of the border with Serbia and is known from Ivo Andrić’s novel about the bridge in Višegrad. The Una, with its waterfalls such as Štrbački buk, is protected as a national park. Rivers are also places of tradition: rafting on the Tara, Neretva and Una, and summer jumps from bridges, above all from the Old Bridge in Mostar. (Facts to be checked by a reviewer.) // Flüsse prägen Landschaft und Identität; schon der Landesname kommt vom Fluss Bosna. Die meisten Flüsse – Una, Sana, Vrbas, Bosna, Drina – gehören zum Einzugsgebiet des Schwarzen Meeres: Sie fließen nach Norden in die Save und weiter in die Donau. Die Neretva fließt dagegen nach Süden durch Konjic, Jablanica und Mostar in die Adria. Die Drina bildet einen langen Abschnitt der Grenze zu Serbien und ist aus Andrićs Roman über die Brücke in Višegrad bekannt. Die Una mit Wasserfällen wie Štrbački buk ist Nationalpark. Flüsse sind auch Orte der Tradition: Rafting und sommerliche Brückensprünge, vor allem von der Alten Brücke in Mostar. (Fakten noch zu prüfen.) // Nehirler Bosna-Hersek’in manzarasını ve kimliğini biçimlendirir; ülkenin adı bile Bosna nehrinden gelir. Nehirlerin çoğu – Una, Sana, Vrbas, Bosna ve Drina – Karadeniz havzasına aittir: kuzeye, Sava’ya, oradan da Tuna’ya akarlar. Neretva ise Konjic, Jablanica ve Mostar’dan geçerek güneye, Adriyatik’e akar. Drina, Sırbistan sınırının uzun bir bölümünü oluşturur ve Ivo Andrić’in Višegrad köprüsü hakkındaki romanından tanınır. Štrbački buk gibi şelaleleriyle Una milli park olarak korunur. Nehirler gelenek yerleridir de: rafting ve yazın köprülerden atlama, özellikle Mostar’daki Eski Köprü’den. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Neretva se ulijeva u Jadransko more, a Bosna u Savu.', 'The Neretva flows into the Adriatic Sea and the Bosna into the Sava. // Die Neretva mündet in die Adria, die Bosna in die Save. // Neretva Adriyatik Denizi’ne, Bosna ise Sava’ya dökülür.', 'ulijeva'),
      s('Kanjon Neretve kod Jablanice ljeti privlači mnogo raftera.', 'The Neretva canyon near Jablanica attracts many rafters in summer. // Die Neretva-Schlucht bei Jablanica zieht im Sommer viele Rafter an. // Jablanica yakınlarındaki Neretva kanyonu yazın birçok raftingciyi çeker.', 'Kanjon'),
    ],
    xa: 'r0 t0',
    x: [
      M('word_matching', [['Neretva', 'Jadransko more'], ['Bosna', 'Sava'], ['Drina', 'granica sa Srbijom'], ['Una', 'Štrbački buk']], { i: 'Match according to the note. // Ordne nach dem Text zu. // Nota göre eşleştirin.' }),
      C('short_reading', 'Zašto je Neretva drugačija od većine rijeka u BiH?', ['Teče prema jugu, u Jadransko more.', 'Najduža je rijeka u Evropi.', 'Nema mostova.'], 0, { p: 'Većina rijeka u BiH teče prema sjeveru, u Savu i dalje u Dunav. Neretva, naprotiv, teče prema jugu i ulijeva se u Jadransko more.' }),
    ],
  },
  8: {
    i: 'Write a letter to a newspaper about an environmental problem. // Schreib einen Leserbrief zu einem Umweltproblem. // Bir çevre sorunu hakkında gazeteye mektup yazın.',
    v: [
      n('pismo čitalaca', 'n', 'pisma čitalaca', 'letter to the editor // der Leserbrief // okur mektubu'),
    ],
    s: [
      s('Pišem vam kao dugogodišnji čitalac i stanovnik ovog naselja.', 'I am writing to you as a long-time reader and resident of this neighbourhood. // Ich schreibe Ihnen als langjähriger Leser und Bewohner dieses Viertels. // Size uzun süredir okurunuz ve bu mahallenin sakini olarak yazıyorum.', 'dugogodišnji'),
    ],
    xa: 't0',
    x: [
      W('formal_email', 'Write a letter to the editor (150–190 words) about air pollution in your town in winter: describe the problem, its causes (cause-effect connectors), what should have been done (past conditional) and what you propose now. // Schreib einen Leserbrief (150–190 Wörter) über Luftverschmutzung im Winter: Problem, Ursachen, was man hätte tun sollen, Vorschläge. // Kışın şehrinizdeki hava kirliliği hakkında gazeteye mektup yazın (150–190 kelime): sorun, nedenler, ne yapılmalıydı, öneriler.', 150, 190,
        'Poštovana redakcijo,\n\npišem vam kao dugogodišnji čitalac i stanovnik Zenice, zabrinut zbog zagađenja zraka koje se svake zime ponavlja.\n\nKad nema vjetra, iznad grada se zadrži gust smog, pa mnogi građani, posebno djeca i stariji, imaju problema s disanjem. Uzroci su poznati: grijanje na ugalj i drva u individualnim kućama, stari automobili i industrija. Uslijed toga, u nekim danima savjetuje se da djeca ne izlaze napolje.\n\nSmatram da je mnogo toga moglo biti urađeno ranije. Da su gradske vlasti prije deset godina počele subvencionisati izolaciju kuća i prelazak na čistije grijanje, danas bismo disali bolji zrak.\n\nZato predlažem tri mjere: jasan plan prelaska na daljinsko grijanje ili toplotne pumpe, javne podatke o kvalitetu zraka na ulaznim tablama u grad, te besplatan javni prevoz u danima kad je zagađenje najveće.\n\nNadam se da će ovo pismo potaknuti raspravu.\n\nS poštovanjem,\nAmra Delić',
        ck2('formal', 'greet', 'I used cause-effect connectors (zbog, uslijed, stoga …). // Kausalkonnektoren verwendet. // Neden-sonuç bağlaçları kullandım.', 'I used the past conditional at least once. // Mindestens einmal Konditional II. // En az bir kez geçmiş şart kullandım.', 'facts', 'len'), { rubric: ['task', 'formality', 'structure', 'grammar'] }),
    ],
  },
  9: {
    i: 'A climate debate: should coal power plants be closed by 2035? // Klimadebatte: Sollten Kohlekraftwerke bis 2035 geschlossen werden? // İklim tartışması: kömür santralleri 2035’e kadar kapatılmalı mı?',
    v: [
      n('energetska tranzicija', 'f', null, 'energy transition // die Energiewende // enerji dönüşümü'),
      n('rudar', 'm', 'rudari', 'miner // der Bergmann // madenci'),
    ],
    s: [
      s('Energetska tranzicija mora biti pravedna i prema rudarima.', 'The energy transition must also be fair to miners. // Die Energiewende muss auch gegenüber den Bergleuten gerecht sein. // Enerji dönüşümü madencilere karşı da adil olmalıdır.', 'Energetska tranzicija'),
    ],
    xa: 'r0',
    x: [
      R('free_conversation', 'Debate. Position: “Coal plants in the region should close by 2035.” Your partner is a miner’s son from Tuzla and is against. Respond with facts you are sure of, concessions and proposals. // Debatte. Dein Partner, Sohn eines Bergmanns aus Tuzla, ist dagegen. // Münazara. Partneriniz Tuzlalı bir madenci oğlu ve karşı çıkıyor.', [
        ['Kenan', 'Lako je reći „zatvorite rudnike“. Moj otac je cijeli život bio rudar. Šta će raditi hiljade ljudi?', 'It’s easy to say “close the mines”. My father was a miner all his life. What will thousands of people do? // Es ist leicht, „schließt die Bergwerke“ zu sagen. Mein Vater war sein Leben lang Bergmann. Was sollen Tausende Menschen tun? // “Madenleri kapatın” demek kolay. Babam bütün hayatı boyunca madenciydi. Binlerce insan ne yapacak?'],
        ['Ti', '…', true],
        ['Kenan', 'A struja? Zimi nam treba stabilan izvor, sunce ne sija noću.', 'And electricity? In winter we need a stable source; the sun doesn’t shine at night. // Und der Strom? Im Winter brauchen wir eine stabile Quelle, die Sonne scheint nachts nicht. // Peki ya elektrik? Kışın istikrarlı bir kaynağa ihtiyacımız var, güneş geceleri parlamıyor.'],
        ['Ti', '…', true],
        ['Kenan', 'Dobro, recimo da se slažem s ciljem. Ali zašto baš 2035.?', 'OK, let’s say I agree with the goal. But why 2035 of all years? // Gut, sagen wir, ich bin mit dem Ziel einverstanden. Aber warum ausgerechnet 2035? // Tamam, diyelim ki hedefe katılıyorum. Ama neden tam 2035?'],
        ['Ti', '…', true],
      ]),
      P('answer_spoken_question', { q: 'Šta biste Vi lično mogli uraditi da smanjite svoj ugljični otisak?', m: 'Iskreno, mogao bih manje voziti auto u gradu i češće ići pješice ili biciklom. Osim toga, mogao bih manje letjeti avionom. Da sam to radio ranije, uštedio bih i novac.' }),
    ],
  },
  10: {
    i: 'Review: climate vocabulary, past conditional, cause and effect. // Wiederholung: Klimawortschatz, Konditional II, Ursache und Wirkung. // Tekrar: iklim kelimeleri, geçmiş şart, neden-sonuç.',
    r: '*', xm: 6,
    s: [
      s('Da su vlasti poslušale stručnjake, poplava ne bi prouzrokovala tolike štete.', 'If the authorities had listened to the experts, the flood would not have caused so much damage. // Hätten die Behörden auf die Experten gehört, hätte das Hochwasser nicht so große Schäden verursacht. // Yetkililer uzmanları dinleseydi sel bu kadar zarara yol açmazdı.', 'ne bi prouzrokovala'),
    ],
    xa: 'o0 d0',
    x: [
      C('case_selection', 'Zahvaljujući novim ___, račun za struju je manji.', ['solarnim panelima', 'solarni paneli', 'solarnih panela'], 0),
      I('sentence_transformation', 'Unreal past: “Nije bilo kiše, pa je rijeka presušila.” → Da … // Irreal: // Gerçek dışı:', 'Da je bilo kiše, rijeka ne bi presušila.|Da je bilo kiše, rijeka ne bi bila presušila.'),
      C('synonym_selection', 'stoga', ['zato', 'iako', 'dok'], 0, { i: I2.syn }),
      C('listen_select', 'Why is the road closed? // Warum ist die Straße gesperrt? // Yol neden kapalı?', ['a landslide after heavy rain // ein Erdrutsch nach starkem Regen // şiddetli yağmurdan sonra heyelan', 'a protest // ein Protest // bir protesto', 'road works // Bauarbeiten // yol çalışması'], 0, { i: LISTEN, a: 'Saobraćajna informacija: uslijed obilnih padavina došlo je do klizišta, pa je put između Konjica i Jablanice zatvoren do daljnjeg.' }),
      C('identify_spoken_word', I2.spot, ['termoelektrana', 'vjetroelektrana', 'hidroelektrana'], 1, { a: 'vjetroelektrana' }),
    ],
  },
};
