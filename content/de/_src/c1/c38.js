const { n, vb, w, s, dl, rd, q, TF, C, Z, I, O, M, K, W, P, R, LT } = require('../h');

module.exports = {
  1: {
    i: "Global issues: food security, climate justice. // Küresel sorunlar. // Globalni problemi.",
    v: [
      n('Ernährungssicherheit', 'f', '(kein Plural)', "food security // gıda güvenliği // sigurnost hrane"),
      n('Klimagerechtigkeit', 'f', '(kein Plural)', "climate justice // iklim adaleti // klimatska pravda"),
      n('Fluchtursache', 'f', 'die Fluchtursachen', "cause of displacement // göç nedeni // uzrok bijega"),
      n('Armutsbekämpfung', 'f', '(kein Plural)', "fight against poverty // yoksullukla mücadele // borba protiv siromaštva"),
      n('Pandemievorsorge', 'f', '(kein Plural)', "pandemic preparedness // pandemiye hazırlık // pripravnost na pandemije"),
      n('Lieferkette', 'f', 'die Lieferketten', "supply chain // tedarik zinciri // lanac snabdijevanja", { id: 'lieferkette' }),
      w('globaler Süden', 'phrase', "Global South // Küresel Güney // globalni jug", { id: 'globaler-sueden' }),
    ],
    r: 'kipppunkt schwellenland verantwortung',
    s: [
      s('Klimagerechtigkeit bedeutet unter anderem, dass diejenigen, die am wenigsten zur Erwärmung beigetragen haben, oft am stärksten betroffen sind.', "Climate justice means, among other things, that those who contributed least to warming are often hit hardest. // İklim adaleti, diğer şeylerin yanı sıra, ısınmaya en az katkıda bulunanların çoğu zaman en çok etkilendiği anlamına gelir. // Klimatska pravda znači, između ostalog, da su oni koji su najmanje doprinijeli zagrijavanju često najteže pogođeni.", 'Klimagerechtigkeit'),
      s('Die Pandemie hat gezeigt, wie verletzlich globale Lieferketten sind.', "The pandemic showed how vulnerable global supply chains are. // Pandemi küresel tedarik zincirlerinin ne kadar kırılgan olduğunu gösterdi. // Pandemija je pokazala koliko su globalni lanci snabdijevanja ranjivi.", 'Lieferketten'),
    ],
    x: [
      M('definition_matching', [['die Ernährungssicherheit', 'alle Menschen haben dauerhaft Zugang zu ausreichender Nahrung'], ['die Fluchtursache', 'Grund, warum Menschen ihre Heimat verlassen müssen'], ['die Pandemievorsorge', 'Vorbereitung auf künftige Pandemien'], ['die Lieferkette', 'Weg eines Produkts vom Rohstoff bis zum Kunden']]),
      K('word_categorization', [['Klima', ['Klimagerechtigkeit', 'Kipppunkt', 'Emissionen']], ['Gesundheit', ['Pandemievorsorge', 'Impfstoffverteilung']], ['Ernährung / Armut', ['Ernährungssicherheit', 'Armutsbekämpfung']]]),
      C('vocabulary_in_context', 'Kriege, Dürren und Verfolgung gehören zu den wichtigsten ___.', ['Fluchtursachen', 'Lieferketten', 'Pandemien'], 0),
    ],
  },
  2: {
    i: "Reading: the 2030 Agenda – sustainable development goals. // Okuma: 2030 Gündemi. // Čitanje: Agenda 2030.",
    g: ['de-g-konjunktiv-ii-mixed', "Reports on missed targets use mixed conditionals: Wären die Mittel früher bereitgestellt worden, stünde man heute besser da. // Kaçırılan hedefler karışık koşul cümleleriyle anlatılır. // Propušteni ciljevi opisuju se miješanim kondicionalom.",
      [['Hätte es die Pandemie nicht gegeben, wären manche Ziele heute vermutlich näher.', "Had there been no pandemic, some goals would probably be closer today. // Pandemi olmasaydı bazı hedefler bugün muhtemelen daha yakın olurdu. // Da nije bilo pandemije, neki ciljevi bi danas vjerovatno bili bliže."]]],
    v: [n('Nachhaltigkeitsziel', 'n', 'die Nachhaltigkeitsziele', "sustainable development goal // sürdürülebilir kalkınma hedefi // cilj održivog razvoja"), n('Zwischenbilanz', 'f', 'die Zwischenbilanzen', "interim assessment // ara değerlendirme // međubilans"), w('verfehlen', 'verb', "to miss (a target) // (hedefi) tutturamamak // promašiti (cilj)", { id: 'verfehlen-ziel' })],
    r: 'armutsbekaempfung ernaehrungssicherheit',
    rd: rd('Die Agenda 2030', 'news', `
Im September 2015 verabschiedeten die Mitgliedstaaten der Vereinten Nationen die „Agenda 2030 für nachhaltige Entwicklung“. Ihr Kern sind 17 Nachhaltigkeitsziele, im Englischen Sustainable Development Goals (SDGs) genannt, die mit 169 Unterzielen verbunden sind. Sie reichen von der Beendigung extremer Armut und des Hungers über hochwertige Bildung und Gleichstellung der Geschlechter bis zu Klimaschutz und dem Schutz der Meere.

Anders als frühere Entwicklungsziele gelten die SDGs ausdrücklich für alle Länder – nicht nur für den globalen Süden. Auch reiche Industriestaaten müssen also berichten, wie sie etwa ihren Ressourcenverbrauch senken oder Ungleichheit verringern.

Die Zwischenbilanzen der vergangenen Jahre fallen allerdings ernüchternd aus. Berichte der Vereinten Nationen kamen zu dem Ergebnis, dass ein großer Teil der Ziele bis 2030 voraussichtlich verfehlt wird; bei manchen Zielen gab es zeitweise sogar Rückschritte. Als Gründe werden unter anderem die Corona-Pandemie, bewaffnete Konflikte, steigende Lebensmittel- und Energiepreise sowie die Folgen des Klimawandels genannt. Hätte es diese Krisen nicht gegeben, wäre die Lage heute nach Einschätzung vieler Fachleute deutlich besser – wobei Kritikerinnen und Kritiker betonen, dass auch ohne Krisen zu wenig investiert worden sei.

Trotzdem halten viele Beobachter die Agenda für wertvoll. Sie biete einen gemeinsamen Bezugsrahmen, an dem sich Regierungen, Unternehmen und Zivilgesellschaft messen lassen müssten. Ob die Ziele bis 2030 erreicht werden oder nicht: Die Frage, wie ein gutes Leben für alle innerhalb der planetaren Grenzen möglich ist, wird sich auch danach stellen.`,
      [['verabschieden', "to adopt (a resolution) // kabul etmek // usvojiti"], ['ernüchternd', "sobering // hayal kırıcı, ayıltıcı // otrježnjujući"], ['der Bezugsrahmen', "frame of reference // referans çerçevesi // referentni okvir"], ['die planetaren Grenzen', "planetary boundaries // gezegen sınırları // planetarne granice"]],
      [
        q('main_idea', 'Was ist die Hauptaussage des Textes?', ['Die Agenda 2030 ist ein wichtiger Rahmen, doch viele Ziele werden voraussichtlich verfehlt.', 'Alle Ziele sind bereits erreicht.', 'Die Agenda gilt nur für arme Länder.'], 0),
        q('specific_information', 'Wie viele Nachhaltigkeitsziele umfasst die Agenda?', ['17', '169', '2030'], 0),
        q('mc_comprehension', 'Was unterscheidet die SDGs von früheren Entwicklungszielen?', ['Sie gelten ausdrücklich für alle Länder.', 'Sie sind rechtlich bindend.', 'Sie betreffen nur das Klima.'], 0),
        TF('Laut Text hat es bei manchen Zielen zeitweise Rückschritte gegeben.', true),
      ]),
    x: [
      C('specific_information', 'Welche Gründe für Rückschläge nennt der Text NICHT?', ['zu viele Nachhaltigkeitsziele', 'die Corona-Pandemie', 'bewaffnete Konflikte'], 0),
    ],
  },
  3: {
    i: "Past condition, present result: Hätte man früher gehandelt, wäre die Lage heute besser. // Geçmiş koşul, bugünkü sonuç. // Prošli uslov, sadašnji rezultat.",
    g: ['de-g-konjunktiv-ii-mixed', "Wenn/verb-first + hätte/wäre + Partizip II → wäre/hätte/würde/könnte (heute). // Geçmiş koşul → bugünkü sonuç. // Prošli uslov → sadašnji rezultat.",
      [['Wenn mehr Länder ihre Zusagen eingehalten hätten, gäbe es heute weniger Hunger.', "If more countries had kept their pledges, there would be less hunger today. // Daha fazla ülke sözünü tutsaydı bugün daha az açlık olurdu. // Da je više zemalja održalo obećanja, danas bi bilo manje gladi."]]],
    v: [n('Zusage', 'f', 'die Zusagen', "pledge, commitment // taahhüt, söz // obećanje|obaveza", { id: 'zusage-pledge' }), w('rechtzeitig', 'adverb', "in time // zamanında // na vrijeme", { id: 'rechtzeitig' })],
    x: [
      I('sentence_transformation', 'Gemischt: Man hat die Deiche nicht rechtzeitig erhöht. Deshalb ist das Dorf heute überflutet.', ['Wenn man die Deiche rechtzeitig erhöht hätte, wäre das Dorf heute nicht überflutet.', 'Hätte man die Deiche rechtzeitig erhöht, wäre das Dorf heute nicht überflutet.']),
      I('sentence_transformation', 'Gemischt: Ich habe kein Spanisch gelernt. Deshalb kann ich mich jetzt nicht verständigen.', ['Wenn ich Spanisch gelernt hätte, könnte ich mich jetzt verständigen.', 'Hätte ich Spanisch gelernt, könnte ich mich jetzt verständigen.']),
      Z('multiple_blanks', 'Wäre das Abkommen 2010 ___ (unterzeichnen), ___ die Emissionen heute niedriger.', [['unterzeichnet worden', ['unterzeichnet worden', 'unterzeichnet', 'unterzeichnen']], ['wären', ['wären', 'waren', 'würden']]]),
      O('word_ordering', 'Bilden Sie den Satz.', 'Hätten || wir || früher || gespart, || könnten || wir || uns || das Haus || jetzt || leisten.'),
    ],
  },
  4: {
    i: "Listening: a speech before the United Nations (fictional). // Dinleme: BM'de bir konuşma (kurgusal). // Slušanje: govor pred Ujedinjenim nacijama (izmišljeno).",
    v: [n('Generalversammlung', 'f', 'die Generalversammlungen', "General Assembly // Genel Kurul // Generalna skupština"), w('multilateral', 'adjective', "multilateral // çok taraflı // multilateralan"), n('Inselstaat', 'm', 'die Inselstaaten', "island state // ada devleti // ostrvska država")],
    r: 'klimagerechtigkeit kipppunkt verantwortung',
    d: dl("Rede vor den Vereinten Nationen // BM'de konuşma // Govor pred UN", "Fictional speech by the foreign minister of a fictional small island state, 'Republik Maloa', to the General Assembly. // Kurgusal küçük ada devleti 'Maloa Cumhuriyeti'nin dışişleri bakanının Genel Kurul'daki kurgusal konuşması. // Izmišljeni govor ministrice vanjskih poslova izmišljene ostrvske države 'Republika Maloa'.", [
      ['Ministerin', 'Herr Präsident, Exzellenzen, meine Damen und Herren. Ich spreche heute im Namen eines Landes, dessen höchster Punkt drei Meter über dem Meeresspiegel liegt.', "Mr President, Excellencies, ladies and gentlemen. I speak today on behalf of a country whose highest point lies three metres above sea level. // Sayın Başkan, Ekselansları, bayanlar baylar. Bugün en yüksek noktası deniz seviyesinden üç metre yukarıda olan bir ülke adına konuşuyorum. // Gospodine predsjedniče, ekselencije, dame i gospodo. Danas govorim u ime zemlje čija je najviša tačka tri metra iznad nivoa mora."],
      ['Ministerin', 'Mein Land hat zu den globalen Emissionen so gut wie nichts beigetragen. Und doch sind wir es, deren Brunnen versalzen und deren Küsten verschwinden. Hätte die internationale Gemeinschaft vor dreißig Jahren entschlossen gehandelt, müssten wir heute nicht über die Umsiedlung ganzer Dörfer sprechen.', "My country has contributed virtually nothing to global emissions. And yet it is we whose wells are salinating and whose coasts are disappearing. Had the international community acted decisively thirty years ago, we wouldn't have to talk today about relocating entire villages. // Ülkem küresel emisyonlara neredeyse hiç katkıda bulunmadı. Yine de kuyuları tuzlanan ve kıyıları kaybolan biziz. Uluslararası toplum otuz yıl önce kararlı davransaydı bugün bütün köylerin taşınmasını konuşmak zorunda kalmazdık. // Moja zemlja nije doprinijela gotovo ništa globalnim emisijama. Pa ipak, naši bunari se zaslanjuju i naše obale nestaju. Da je međunarodna zajednica prije trideset godina odlučno djelovala, danas ne bismo morali govoriti o preseljenju čitavih sela."],
      ['Ministerin', 'Ich sage das nicht, um anzuklagen, sondern um zu erinnern. Wir alle kennen die Zusagen. Wären sie eingehalten worden, stünde ich heute nicht hier, um um Hilfe zu bitten.', "I don't say this to accuse but to remind. We all know the pledges. Had they been kept, I wouldn't be standing here today asking for help. // Bunu suçlamak için değil, hatırlatmak için söylüyorum. Hepimiz taahhütleri biliyoruz. Tutulmuş olsalardı bugün burada yardım istemek için durmuyor olurdum. // Ne kažem ovo da bih optuživala, nego da bih podsjetila. Svi znamo obećanja. Da su održana, danas ne bih stajala ovdje i molila za pomoć."],
      ['Ministerin', 'Wir bitten um dreierlei: um die Einhaltung der Klimaziele, um verlässliche Mittel für Anpassung und um einen fairen Ausgleich für Schäden, die sich nicht mehr verhindern lassen. Multilaterale Zusammenarbeit ist für uns keine Option, sondern eine Überlebensfrage. Ich danke Ihnen.', "We ask for three things: compliance with the climate targets, reliable funds for adaptation and fair compensation for damage that can no longer be prevented. For us, multilateral cooperation is not an option but a question of survival. Thank you. // Üç şey istiyoruz: iklim hedeflerine uyulması, uyum için güvenilir fonlar ve artık önlenemeyecek zararlar için adil bir tazminat. Çok taraflı işbirliği bizim için bir seçenek değil, bir hayatta kalma meselesi. Teşekkür ederim. // Molimo za tri stvari: poštovanje klimatskih ciljeva, pouzdana sredstva za prilagođavanje i pravednu naknadu za štete koje se više ne mogu spriječiti. Multilateralna saradnja za nas nije opcija, nego pitanje opstanka. Hvala vam."],
    ]),
    x: [
      C('extended_listening', 'Was ist die Situation des Landes der Ministerin?', ['Es hat kaum Emissionen verursacht, ist aber stark vom Meeresspiegelanstieg betroffen.', 'Es ist ein großer Ölproduzent.', 'Es liegt in den Bergen.'], 0),
      C('extended_listening', 'Welche drei Forderungen stellt sie?', ['Einhaltung der Klimaziele, Mittel für Anpassung, Ausgleich für Schäden', 'Waffen, Kredite, Touristen', 'neue Grenzen, mehr Einwanderung, Handelsverträge'], 0),
      C('speaker_intention', 'Warum sagt sie „nicht, um anzuklagen, sondern um zu erinnern“?', ['um diplomatisch zu bleiben und trotzdem Verantwortung anzusprechen', 'weil sie niemandem Schuld gibt', 'weil sie das Thema wechseln will'], 0),
      I('dictation', "Write what you hear. // Duyduğunuzu yazın. // Napišite šta čujete.", ['Wären sie eingehalten worden, stünde ich heute nicht hier.'], { audio: 'Wären sie eingehalten worden, stünde ich heute nicht hier.' }),
    ],
  },
  5: {
    i: "Present condition, past result: Wäre ich mutiger, hätte ich damals widersprochen. // Şimdiki koşul, geçmiş sonuç. // Sadašnji uslov, prošli rezultat.",
    g: ['de-g-konjunktiv-ii-mixed', "A permanent trait or situation (Konjunktiv II present) explains a past outcome (Konjunktiv II past). // Kalıcı özellik geçmiş sonucu açıklar. // Trajna osobina objašnjava prošli ishod.",
      [['Wenn ich nicht so ungeduldig wäre, hätte ich die Anleitung zu Ende gelesen.', "If I weren't so impatient, I would have read the instructions to the end. // Bu kadar sabırsız olmasaydım talimatları sonuna kadar okurdum. // Da nisam tako nestrpljiv, pročitao bih uputstvo do kraja."]]],
    v: [w('ungeduldig', 'adjective', "impatient // sabırsız // nestrpljiv", { id: 'ungeduldig' }), w('zurückhaltend', 'adjective', "reserved // çekingen // suzdržan", { id: 'zurueckhaltend' })],
    x: [
      I('sentence_transformation', 'Gemischt: Er ist sehr zurückhaltend. Deshalb hat er sich in der Sitzung nicht gemeldet.', ['Wenn er nicht so zurückhaltend wäre, hätte er sich in der Sitzung gemeldet.', 'Wäre er nicht so zurückhaltend, hätte er sich in der Sitzung gemeldet.']),
      C('correct_sentence_selection', 'Welcher Satz drückt aus: Sie ist (generell) nicht organisiert – deshalb hat sie die Frist verpasst?', ['Wäre sie besser organisiert, hätte sie die Frist nicht verpasst.', 'Wäre sie besser organisiert gewesen, würde sie die Frist nicht verpassen.', 'Wenn sie besser organisiert ist, verpasst sie die Frist nicht.'], 0),
      W('short_message', "Write 3–4 sentences of self-reflection with mixed conditionals in both directions (e.g. about a decision, a trait, a missed chance). // Her iki yönde karışık koşul cümleleriyle 3–4 cümlelik öz değerlendirme yazın. // Napišite 3–4 rečenice samorefleksije s miješanim kondicionalima u oba smjera.", 40, 70, ['grammar', 'clarity', 'task'],
        'Wenn ich nach dem Abitur nicht sofort angefangen hätte zu arbeiten, hätte ich heute vielleicht einen Studienabschluss. Andererseits wäre ich dann jetzt nicht so selbstständig. Wäre ich etwas mutiger, hätte ich mich letztes Jahr auf die Stelle in Wien beworben. Vielleicht hole ich das nach.',
        ["past → present // geçmiş → şimdi // prošlo → sadašnje", "present → past // şimdi → geçmiş // sadašnje → prošlo", "correct verb forms // doğru fiil biçimleri // tačni glagolski oblici"]),
    ],
  },
  6: {
    i: "Dialogue: What could have been done? Discussing missed opportunities. // Diyalog: Ne yapılabilirdi? // Dijalog: Šta se moglo uraditi?",
    v: [n('Versäumnis', 'n', 'die Versäumnisse', "omission, failure // ihmal // propust"), w('im Nachhinein', 'phrase', "in hindsight // sonradan bakınca // naknadno|retrospektivno"), w('hinterher ist man immer klüger', 'phrase', "hindsight is easy // sonradan herkes akıllıdır // poslije je svako pametan", { id: 'hinterher-ist-man-immer-klueger' })],
    r: 'pandemievorsorge lieferkette',
    d: dl("Was hätte man tun können? // Ne yapılabilirdi? // Šta se moglo uraditi?", "Two friends, a nurse (Elif) and an economist (Paul), look back on the early phase of the COVID-19 pandemic. // İki arkadaş, bir hemşire (Elif) ve bir iktisatçı (Paul), COVID-19 pandemisinin ilk evresine dönüp bakıyor. // Dvoje prijatelja, medicinska sestra (Elif) i ekonomista (Paul), osvrću se na ranu fazu pandemije COVID-19.", [
      ['Paul', 'Im Nachhinein frage ich mich oft, was man am Anfang der Pandemie hätte anders machen können.', "In hindsight I often wonder what could have been done differently at the beginning of the pandemic. // Sonradan bakınca pandeminin başında neyin farklı yapılabileceğini sık sık düşünüyorum. // Naknadno se često pitam šta se na početku pandemije moglo drugačije uraditi."],
      ['Elif', 'Einiges. Wenn es damals genug Schutzausrüstung auf Lager gegeben hätte, hätten wir in der Klinik nicht wochenlang Masken wiederverwenden müssen.', "Quite a bit. If there had been enough protective equipment in stock back then, we wouldn't have had to reuse masks in the clinic for weeks. // Epey şey. O zaman depoda yeterli koruyucu ekipman olsaydı klinikte haftalarca maskeleri yeniden kullanmak zorunda kalmazdık. // Dosta toga. Da je tada bilo dovoljno zaštitne opreme na zalihama, ne bismo u klinici sedmicama morali ponovo koristiti maske."],
      ['Paul', 'Ja, das war ein klares Versäumnis. Und wären die Lieferketten nicht so abhängig von wenigen Produzenten, hätte man schneller nachbestellen können.', "Yes, that was a clear failure. And if supply chains weren't so dependent on a few producers, one could have reordered more quickly. // Evet, bu açık bir ihmaldi. Ve tedarik zincirleri birkaç üreticiye bu kadar bağımlı olmasaydı daha hızlı yeniden sipariş verilebilirdi. // Da, to je bio jasan propust. A da lanci snabdijevanja nisu toliko zavisni od nekolicine proizvođača, moglo se brže naručiti."],
      ['Elif', 'Gleichzeitig muss man fair sein: Hinterher ist man immer klüger. Am Anfang wusste niemand genau, wie sich das Virus verbreitet.', "At the same time we have to be fair: hindsight is easy. At the beginning nobody knew exactly how the virus spread. // Aynı zamanda adil olmak gerekir: Sonradan herkes akıllıdır. Başta kimse virüsün nasıl yayıldığını tam bilmiyordu. // Istovremeno, treba biti fer: poslije je svako pametan. Na početku niko nije tačno znao kako se virus širi."],
      ['Paul', 'Stimmt. Trotzdem: Es gab Pandemiepläne. Hätte man die ernster genommen, wären wir heute vielleicht besser auf die nächste Krise vorbereitet.', "True. Still: there were pandemic plans. Had they been taken more seriously, we might be better prepared for the next crisis today. // Doğru. Yine de: Pandemi planları vardı. Daha ciddiye alınsalardı bugün bir sonraki krize belki daha iyi hazırlıklı olurduk. // Tačno. Ipak: postojali su planovi za pandemiju. Da su shvaćeni ozbiljnije, danas bismo možda bili bolje pripremljeni za sljedeću krizu."],
    ]),
    x: [
      C('dialogue_comprehension', 'Welches Versäumnis nennt Elif?', ['Es gab nicht genug Schutzausrüstung auf Lager.', 'Es gab zu viele Masken.', 'Die Klinik war geschlossen.'], 0),
      C('speaker_intention', 'Warum sagt Elif „Hinterher ist man immer klüger“?', ['um fair zu bleiben und die damalige Unsicherheit zu berücksichtigen', 'um Paul zu widersprechen', 'um das Thema zu beenden'], 0),
      R('guided_conversation', "Discuss a missed opportunity in your town or country (e.g. public transport, housing, digitalisation). Use mixed conditionals and stay fair. // Şehrinizde veya ülkenizde kaçırılmış bir fırsatı tartışın. // Raspravite propuštenu priliku u vašem gradu ili zemlji.", [
        ['Gesprächspartnerin', 'Was hätte deine Stadt in den letzten zwanzig Jahren anders machen sollen?', "What should your city have done differently in the last twenty years? // Şehrin son yirmi yılda neyi farklı yapmalıydı? // Šta je tvoj grad trebao drugačije uraditi u posljednjih dvadeset godina?"],
        LT(['Hätte man früher in die Straßenbahn investiert, gäbe es heute weniger Staus. Allerdings war das Geld damals knapp – im Nachhinein ist das leicht gesagt.', 'Alles war falsch.', 'Nichts, alles war perfekt.'], 0),
      ]),
    ],
  },
  7: {
    i: "International cooperation: agreements, summits, development cooperation. // Uluslararası işbirliği. // Međunarodna saradnja.",
    v: [
      n('Abkommen', 'n', 'die Abkommen', "agreement, treaty // anlaşma // sporazum"),
      n('Entwicklungszusammenarbeit', 'f', '(kein Plural)', "development cooperation // kalkınma işbirliği // razvojna saradnja"),
      vb('ratifizieren', 'ratifiziert|ratifizierte|hat ratifiziert', "to ratify // onaylamak // ratifikovati"),
      n('Verhandlungsrunde', 'f', 'die Verhandlungsrunden', "round of negotiations // müzakere turu // runda pregovora"),
      n('Geberland', 'n', 'die Geberländer', "donor country // bağışçı ülke // zemlja donator"),
      w('auf Augenhöhe', 'phrase', "as equals // eşit düzeyde // ravnopravno|u ravni očiju"),
    ],
    r: 'gipfel multilateral',
    s: [
      s('Das Abkommen tritt erst in Kraft, wenn es von genügend Staaten ratifiziert wurde.', "The agreement only enters into force once it has been ratified by enough states. // Anlaşma ancak yeterli sayıda devlet tarafından onaylandığında yürürlüğe girer. // Sporazum stupa na snagu tek kad ga ratifikuje dovoljno država.", 'ratifiziert'),
      s('Viele Partnerländer fordern eine Entwicklungszusammenarbeit auf Augenhöhe.', "Many partner countries call for development cooperation as equals. // Birçok ortak ülke eşit düzeyde kalkınma işbirliği talep ediyor. // Mnoge partnerske zemlje traže ravnopravnu razvojnu saradnju.", 'auf Augenhöhe'),
    ],
    x: [
      O('sentence_ordering', 'Ordnen Sie den Weg eines internationalen Abkommens.', 'Verhandlungsrunden auf einem Gipfel || Einigung auf einen Text || Unterzeichnung durch die Staaten || Ratifizierung durch die Parlamente || Inkrafttreten'),
      M('word_matching', [['ratifizieren', 'durch das Parlament bestätigen'], ['das Geberland', 'Staat, der Hilfsgelder bereitstellt'], ['auf Augenhöhe', 'gleichberechtigt'], ['die Verhandlungsrunde', 'Abschnitt von Gesprächen']]),
      C('vocabulary_in_context', 'Die Staaten konnten sich nach drei ___ endlich einigen.', ['Verhandlungsrunden', 'Geberländern', 'Abkommen'], 0),
    ],
  },
  8: {
    i: "Culture: responsibility in the world – Germany's international role. // Kültür: Dünyada sorumluluk. // Kultura: odgovornost u svijetu.",
    c: "Austria and Switzerland are both neutral states; Vienna and Geneva host major UN offices and many international organisations. // Avusturya ve İsviçre tarafsız devletlerdir; Viyana ve Cenevre önemli BM ofislerine ev sahipliği yapar. // Austrija i Švicarska su neutralne države; Beč i Ženeva su sjedišta važnih ureda UN-a.",
    v: [n('Außenpolitik', 'f', '(kein Plural)', "foreign policy // dış politika // vanjska politika", { id: 'aussenpolitik' }), n('Zurückhaltung', 'f', '(kein Plural)', "restraint // itidal, çekingenlik // suzdržanost", { id: 'zurueckhaltung' }), n('Entwicklungshilfe', 'f', '(kein Plural)', "development aid // kalkınma yardımı // razvojna pomoć")],
    r: 'verantwortung multilateral geberland entwicklungszusammenarbeit',
    rd: rd('Verantwortung in der Welt', 'culture', `
Welche Rolle soll Deutschland in der Welt spielen? Diese Frage wird seit Jahrzehnten diskutiert – und die Antworten haben sich gewandelt.

Nach dem Zweiten Weltkrieg und den Verbrechen des Nationalsozialismus setzte die Bundesrepublik bewusst auf Zurückhaltung, Westbindung und multilaterale Zusammenarbeit. Die europäische Integration, die NATO und die Vereinten Nationen, denen beide deutsche Staaten 1973 beitraten, bildeten den Rahmen. Militärische Einsätze im Ausland waren lange umstritten; erst in den 1990er-Jahren beteiligte sich die Bundeswehr an internationalen Einsätzen außerhalb des NATO-Gebiets, deren Zulässigkeit das Bundesverfassungsgericht 1994 unter der Bedingung eines Bundestagsbeschlusses bestätigte.

In der Entwicklungszusammenarbeit gehört Deutschland seit Jahren zu den größten Geberländern der Welt. Gleichzeitig wird darüber gestritten, wie wirksam diese Hilfe ist und ob sie Partnerländer wirklich auf Augenhöhe behandelt. Kritiker aus dem globalen Süden weisen zudem darauf hin, dass Handelspolitik und Agrarsubventionen reicher Länder manche Entwicklungserfolge wieder zunichtemachen könnten.

Spätestens seit dem russischen Angriff auf die Ukraine 2022 hat sich die Debatte erneut verschoben. Der damalige Bundeskanzler sprach von einer „Zeitenwende“; Fragen der Verteidigung und Sicherheit rückten stärker in den Mittelpunkt. Ob Deutschland seiner Verantwortung gerecht wird, wird je nach politischer Perspektive sehr unterschiedlich beurteilt: Den einen tut es zu wenig, den anderen zu viel.

Einig sind sich die meisten zumindest darin, dass globale Herausforderungen wie Klimawandel, Pandemien und Migration kein Land allein lösen kann. Hätte die internationale Gemeinschaft das früher konsequenter beherzigt, stünde sie heute womöglich besser da.`,
      [['die Westbindung', "integration with the West // Batı'ya bağlanma // vezanost za Zapad"], ['zunichtemachen', "to wipe out, ruin // boşa çıkarmak // poništiti|uništiti"], ['die Zeitenwende', "turning point, watershed // dönüm noktası // prekretnica"], ['beherzigen', "to take to heart // dikkate almak // uzeti k srcu"]],
      [
        q('main_idea', 'Wie beschreibt der Text Deutschlands internationale Rolle?', ['als im Wandel – von Zurückhaltung zu stärkerer Verantwortung, mit kontroversen Bewertungen', 'als unverändert seit 1945', 'als ausschließlich militärisch'], 0),
        q('specific_information', 'Wann traten beide deutsche Staaten den Vereinten Nationen bei?', ['1973', '1949', '1990'], 0),
        q('mc_comprehension', 'Welche Kritik aus dem globalen Süden erwähnt der Text?', ['Handelspolitik und Agrarsubventionen reicher Länder könnten Entwicklungserfolge zunichtemachen.', 'Deutschland gibt zu viel Geld.', 'Entwicklungshilfe sollte ganz abgeschafft werden.'], 0),
        TF('Laut Text sind sich alle einig, dass Deutschland genau das Richtige tut.', false),
      ]),
    x: [
      P('answer_spoken_question', { q: 'Welche Verantwortung haben reiche Länder gegenüber ärmeren – etwa beim Klimawandel? Nennen Sie Argumente und eine Einschränkung.', model: 'Ich finde, reiche Länder tragen eine besondere Verantwortung, und zwar aus zwei Gründen. Zum einen haben sie historisch den größten Teil der Emissionen verursacht. Zum anderen verfügen sie über die finanziellen und technischen Mittel, um zu helfen. Hätten sie früher gehandelt, wären die Folgen für viele Länder heute weniger dramatisch. Einschränkend würde ich allerdings sagen, dass Hilfe nur dann wirkt, wenn sie auf Augenhöhe geplant wird und nicht an den Bedürfnissen vor Ort vorbeigeht.' }),
    ],
  },
  9: {
    i: "Writing: a policy essay on a global issue. // Yazma: küresel bir sorun üzerine politika denemesi. // Pisanje: esej o globalnom pitanju.",
    g: ['de-g-konjunktiv-ii-mixed', "Policy essays combine analysis of the past (Hätte man …, wäre heute …) with proposals (Sinnvoll wäre …, man sollte …). // Politika denemeleri geçmiş analizi ile önerileri birleştirir. // Eseji kombinuju analizu prošlosti s prijedlozima.",
      [['Hätte man die Frühwarnsysteme ausgebaut, wären die Schäden heute geringer; sinnvoll wäre es daher, jetzt zu investieren.', "Had early warning systems been expanded, damage would be lower today; it would therefore make sense to invest now. // Erken uyarı sistemleri genişletilseydi zararlar bugün daha az olurdu; bu nedenle şimdi yatırım yapmak mantıklı olur. // Da su sistemi ranog upozorenja prošireni, štete bi danas bile manje; stoga bi bilo smisleno sada investirati."]]],
    v: [n('Frühwarnsystem', 'n', 'die Frühwarnsysteme', "early warning system // erken uyarı sistemi // sistem ranog upozorenja"), n('Handlungsbedarf', 'm', '(kein Plural)', "need for action // eylem gereksinimi // potreba za djelovanjem")],
    r: 'ernaehrungssicherheit klimagerechtigkeit fluchtursache abkommen verfehlen-ziel',
    x: [
      W('essay', "Write a policy essay (250–300 words) on a global issue of your choice (e.g. food security, pandemic preparedness, climate adaptation, migration): analysis of the situation, what went wrong (mixed conditionals), two concrete proposals, a conclusion with a condition. Do not invent statistics – if you use figures, mark them as estimates or examples. // Seçtiğiniz küresel bir konuda politika denemesi yazın (250–300 sözcük). // Napišite esej (250–300 riječi) o globalnom pitanju po izboru.", 250, 300, ['structure', 'grammar', 'coherence', 'vocabulary'],
        'Ernährungssicherheit in Zeiten der Klimakrise\n\nObwohl weltweit genug Nahrung produziert wird, um alle Menschen zu ernähren, leiden nach Angaben der Vereinten Nationen weiterhin Hunderte Millionen Menschen an Hunger. Die Ursachen sind vielfältig: Kriege, Armut, Dürren und Überschwemmungen sowie stark schwankende Preise auf den Weltmärkten.\n\nViele Probleme sind dabei nicht neu. Hätte man in den vergangenen Jahrzehnten stärker in die kleinbäuerliche Landwirtschaft investiert, wären viele Regionen heute weniger abhängig von Importen. Und wären die Lieferketten weniger auf wenige Exportländer konzentriert, hätten Preisschocks wie der nach Beginn des Krieges in der Ukraine weniger dramatische Folgen gehabt.\n\nDaraus ergibt sich ein klarer Handlungsbedarf. Erstens sollten Entwicklungsgelder gezielt in klimaangepasste Landwirtschaft fließen – etwa in dürreresistente Sorten, Bewässerung und Lagerhaltung. Entscheidend ist, dass diese Programme auf Augenhöhe mit den Betroffenen geplant werden. Zweitens wären regionale Getreidereserven sinnvoll, um kurzfristige Engpässe abzufedern.\n\nMan könnte einwenden, dass solche Maßnahmen teuer sind. Dem ist entgegenzuhalten, dass Hungerkrisen langfristig weitaus höhere Kosten verursachen – menschlich wie wirtschaftlich – und Fluchtursachen verstärken.\n\nFazit: Ernährungssicherheit ist erreichbar, sofern Geberländer ihre Zusagen verlässlich einhalten und die Partnerländer selbst über ihre Prioritäten bestimmen können. Andernfalls dürfte das Ziel, den Hunger bis 2030 zu beenden, deutlich verfehlt werden.',
        ["analysis // analiz // analiza", "mixed conditionals // karışık koşul cümleleri // miješani kondicionali", "two proposals // iki öneri // dva prijedloga", "no invented statistics // uydurma istatistik yok // bez izmišljene statistike"]),
    ],
  },
  10: {
    i: "Review: global challenges. // Tekrar: küresel sorunlar. // Ponavljanje: globalni izazovi.",
    g: ['de-g-konjunktiv-ii-past', "Konjunktiv II past: hätte/wäre + Partizip II for unreal past: Wenn ich das gewusst hätte, wäre ich gekommen. // Geçmiş gerçek dışı durum. // Nerealna prošlost.",
      [['Wenn ich das gewusst hätte, wäre ich früher gekommen.', "If I had known that, I would have come earlier. // Bunu bilseydim daha erken gelirdim. // Da sam to znao, došao bih ranije."]]],
    r: 'ernaehrungssicherheit klimagerechtigkeit fluchtursache armutsbekaempfung pandemievorsorge lieferkette nachhaltigkeitsziel zwischenbilanz verfehlen-ziel generalversammlung inselstaat versaeumnis im-nachhinein abkommen entwicklungszusammenarbeit ratifizieren geberland auf-augenhoehe frühwarnsystem handlungsbedarf',
    x: [
      I('sentence_transformation', 'Gemischt: Wir haben nicht rechtzeitig reserviert. Jetzt haben wir keinen Tisch.', ['Wenn wir rechtzeitig reserviert hätten, hätten wir jetzt einen Tisch.', 'Hätten wir rechtzeitig reserviert, hätten wir jetzt einen Tisch.']),
      I('sentence_transformation', 'Konjunktiv II Vergangenheit: Ich wusste es nicht. Ich habe nicht geholfen.', ['Wenn ich es gewusst hätte, hätte ich geholfen.', 'Hätte ich es gewusst, hätte ich geholfen.']),
      M('definition_matching', [['das Versäumnis', 'etwas, das man hätte tun sollen, aber nicht getan hat'], ['die Zwischenbilanz', 'Bewertung auf halbem Weg'], ['der Handlungsbedarf', 'Notwendigkeit, etwas zu tun'], ['das Frühwarnsystem', 'warnt rechtzeitig vor Gefahren']]),
      C('correct_sentence_selection', 'Welcher Satz ist korrekt?', ['Man hätte die Krise früher erkennen müssen.', 'Man hätte die Krise früher erkennen gemusst.', 'Man wäre die Krise früher erkennen müssen.'], 0),
    ],
  },
};
