// A2 grammar topics for chapters 1–3
const { C, Z, I, O, M, K } = require('../x');
const CASE = 'Choose the correct case form. // Wähle die richtige Fallform. // Doğru hâl biçimini seçin.';

module.exports = [
  {
    id: 'bs-g-cases-overview', level: 'A2', cat: 'cases',
    t: 'The seven cases at a glance // Die sieben Fälle im Überblick // Yedi hâle genel bakış',
    e: [
      'Bosnian nouns, adjectives and pronouns change their ending according to their role in the sentence. There are **seven cases**. Each answers a question and follows certain prepositions.\n\n| case | question | use / prepositions | grad (m) | sestra (f) | selo (n) |\n|---|---|---|---|---|---|\n| nominative | ko? šta? | subject | grad | sestra | selo |\n| genitive | koga? čega? | of; iz, od, do, bez, kod, poslije, prije, umjesto; quantities | grada | sestre | sela |\n| dative | kome? čemu? | to/for somebody; prema, k(a) | gradu | sestri | selu |\n| accusative | koga? šta? | direct object; u/na + direction, za, kroz | grad | sestru | selo |\n| vocative | – | calling someone | grade! | sestro! | selo! |\n| instrumental | s kim? čim? | with; s(a), pod, nad, pred, između | gradom | sestrom | selom |\n| locative | o kome? gdje? | u/na + place, o, po, pri | gradu | sestri | selu |\n\n**Animate masculine** nouns have accusative = genitive: *Vidim brata* (not *brat*).\n\n**Dative and locative** have the same endings; only the preposition differs: *dajem sestri* (dat.) – *mislim o sestri* (loc.).\n\nThe same preposition can take two cases: **u/na + accusative** = direction (*idem u grad*), **u/na + locative** = place (*u gradu sam*).',
      'Bosnische Nomen, Adjektive und Pronomen ändern ihre Endung je nach Satzfunktion. Es gibt **sieben Fälle**.\n\n| Fall | Frage | Gebrauch / Präpositionen | grad | sestra | selo |\n|---|---|---|---|---|---|\n| Nominativ | ko? šta? | Subjekt | grad | sestra | selo |\n| Genitiv | koga? čega? | von; iz, od, do, bez, kod, poslije, prije | grada | sestre | sela |\n| Dativ | kome? | wem; prema, k(a) | gradu | sestri | selu |\n| Akkusativ | koga? šta? | Objekt; u/na + Richtung, za, kroz | grad | sestru | selo |\n| Vokativ | – | Anrede | grade! | sestro! | selo! |\n| Instrumental | s kim? čim? | mit; s(a), pod, nad, pred, između | gradom | sestrom | selom |\n| Lokativ | o kome? gdje? | u/na + Ort, o, po, pri | gradu | sestri | selu |\n\nBelebte Maskulina: Akkusativ = Genitiv (*Vidim brata*). Dativ und Lokativ haben dieselben Endungen. **u/na + Akkusativ** = wohin, **u/na + Lokativ** = wo – wie im Deutschen „in die Stadt / in der Stadt“.',
      'Boşnakçada isim, sıfat ve zamirler cümledeki görevine göre ek alır. **Yedi hâl** vardır.\n\n| hâl | soru | kullanım / edatlar | grad | sestra | selo |\n|---|---|---|---|---|---|\n| yalın | ko? šta? | özne | grad | sestra | selo |\n| tamlayan | koga? čega? | -in, -den; iz, od, do, bez, kod, poslije, prije | grada | sestre | sela |\n| yönelme | kome? | -e (kişiye); prema, k(a) | gradu | sestri | selu |\n| belirtme | koga? šta? | nesne; u/na + yön, za, kroz | grad | sestru | selo |\n| seslenme | – | hitap | grade! | sestro! | selo! |\n| araç | s kim? čim? | ile; s(a), pod, nad, pred, između | gradom | sestrom | selom |\n| bulunma | o kome? gdje? | u/na + yer, o, po, pri | gradu | sestri | selu |\n\nTürkçede de hâl ekleri vardır (*-i, -e, -de, -den, -le*); Boşnakçada ek, cinsiyete göre değişir. Canlı eril isimlerde belirtme = tamlayan (*Vidim brata*). **u/na + belirtme** = nereye, **u/na + bulunma** = nerede.',
    ],
    rules: [
      ['u/na: direction or place // u/na: Richtung oder Ort // u/na: yön mü yer mi', 'Direction (kuda?) → accusative: idem u školu. Place (gdje?) → locative: u školi sam. // Richtung (wohin?) → Akkusativ; Ort (wo?) → Lokativ. // Yön (nereye?) → belirtme; yer (nerede?) → bulunma.', [['Idem na posao. Sad sam na poslu.', 'I’m going to work. Now I’m at work. // Ich gehe zur Arbeit. Jetzt bin ich bei der Arbeit. // İşe gidiyorum. Şimdi işteyim.']]],
      ['Animate masculine accusative // Belebtes Maskulinum im Akkusativ // Canlı eril belirtme hâli', 'For people and animals the accusative looks like the genitive: brat → brata, pas → psa. // Bei Personen und Tieren: Akkusativ = Genitiv. // İnsan ve hayvanlarda belirtme = tamlayan.', [['Čekam prijatelja.', 'I’m waiting for a friend. // Ich warte auf einen Freund. // Bir arkadaşı bekliyorum.']]],
      ['Dative = locative endings // Dativ = Lokativ-Endungen // Yönelme = bulunma ekleri', 'gradu, sestri in both cases; the preposition tells you which case it is. // Dieselben Endungen; die Präposition entscheidet. // Aynı ekler; edat hangisi olduğunu gösterir.', [['Pišem sestri o gradu.', 'I’m writing to my sister about the town. // Ich schreibe meiner Schwester über die Stadt. // Kız kardeşime şehir hakkında yazıyorum.']]],
    ],
    mist: [
      ['Živim u Sarajevo.', 'Živim u Sarajevu.', 'Place (gdje?) → locative. // Ort → Lokativ. // Yer → bulunma hâli.'],
      ['Vidim brat.', 'Vidim brata.', 'Animate masculine accusative = genitive. // Belebt: Akk. = Gen. // Canlı eril: belirtme = tamlayan.'],
      ['Idem u kino sa prijatelj.', 'Idem u kino sa prijateljem.', 's(a) + instrumental. // s(a) + Instrumental. // s(a) + araç hâli.'],
    ],
    x: [
      C('case_selection', 'Kupujem poklon za ___ . (brat) // Kupujem poklon za ___ . (brat) // Kupujem poklon za ___ . (brat)', ['brata', 'brat', 'bratu'], 0, { i: CASE }),
      Z('multiple_blanks', 'Idem iz ___ (škola) u ___ (park) sa ___ (sestra).', ['škole', 'park', 'sestrom'], 'I’m going from school to the park with my sister. // Ich gehe von der Schule in den Park mit meiner Schwester. // Okuldan parka kız kardeşimle gidiyorum.'),
      K('word_categorization', [['genitive // Genitiv // tamlayan', ['bez', 'iz', 'kod']], ['accusative // Akkusativ // belirtme', ['kroz', 'za']], ['instrumental // Instrumental // araç', ['s', 'pod', 'između']]], { i: 'Which case follows the preposition? // Welcher Fall folgt der Präposition? // Edattan sonra hangi hâl gelir?' }),
      I('sentence_transformation', 'Change to a place: “Idem u grad.” → “Ja sam …” // Mach daraus einen Ort: „Idem u grad.“ → „Ja sam …“ // Yere çevirin: “Idem u grad.” → “Ja sam …”', 'Ja sam u gradu.|U gradu sam.'),
    ],
    rel: ['bs-g-genitive', 'bs-g-dative', 'bs-g-accusative', 'bs-g-instrumental', 'bs-g-locative', 'bs-g-vocative', 'bs-g-instrumental-plural', 'bs-g-locative-plural'],
  },
  {
    id: 'bs-g-conjunctions-jer-ali', level: 'A2', cat: 'conjunctions',
    t: 'Because, but, and, so: jer, ali, a, pa // Weil, aber, und, also: jer, ali, a, pa // Çünkü, ama, ise, bu yüzden: jer, ali, a, pa',
    e: [
      'Conjunctions join clauses. **The word order does not change after them** – unlike German *weil* or *dass*.\n\n| conjunction | meaning | example |\n|---|---|---|\n| **i** | and (adds) | Čitam i pišem. |\n| **a** | and / whereas (contrasts two things) | Ja pijem čaj, a on kahvu. |\n| **ali** | but (unexpected) | Umoran sam, ali idem. |\n| **nego** | but rather (after a negation) | Nije Turčin, nego Bosanac. |\n| **jer / zato što** | because | Ne idem jer sam bolestan. |\n| **zato** | that’s why | Bolestan sam, zato ne idem. |\n| **pa** | so, and then | Bio sam umoran, pa sam legao. |\n| **iako** | although | Iako je kasno, radim. |\n\n**jer** cannot start a sentence in neutral style; use **zato što** or **pošto** instead: *Zato što pada kiša, ostajemo kod kuće.*\n\nAnswer to *Zašto?* → *Zato što …* (or colloquially *Jer …*).',
      'Konjunktionen verbinden Sätze. **Die Wortstellung ändert sich danach nicht** – anders als bei „weil“ oder „dass“.\n\n| Konjunktion | Bedeutung | Beispiel |\n|---|---|---|\n| **i** | und | Čitam i pišem. |\n| **a** | und / während (Gegenüberstellung) | Ja pijem čaj, a on kahvu. |\n| **ali** | aber | Umoran sam, ali idem. |\n| **nego** | sondern | Nije Turčin, nego Bosanac. |\n| **jer / zato što** | weil, denn | Ne idem jer sam bolestan. |\n| **zato** | deshalb | Bolestan sam, zato ne idem. |\n| **pa** | also, und dann | Bio sam umoran, pa sam legao. |\n| **iako** | obwohl | Iako je kasno, radim. |\n\nAm Satzanfang lieber **zato što** statt *jer*.',
      'Bağlaçlar cümleleri birleştirir. Türkçede *-dığı için* gibi fiil değişir; **Boşnakçada sözcük sırası değişmez**.\n\n| bağlaç | anlam | örnek |\n|---|---|---|\n| **i** | ve | Čitam i pišem. |\n| **a** | ise, oysa (karşılaştırma) | Ja pijem čaj, a on kahvu. |\n| **ali** | ama | Umoran sam, ali idem. |\n| **nego** | -değil, … (bilakis) | Nije Turčin, nego Bosanac. |\n| **jer / zato što** | çünkü | Ne idem jer sam bolestan. |\n| **zato** | bu yüzden | Bolestan sam, zato ne idem. |\n| **pa** | o yüzden, sonra | Bio sam umoran, pa sam legao. |\n| **iako** | -e rağmen | Iako je kasno, radim. |\n\nCümle başında *jer* yerine **zato što** kullanın.',
    ],
    rules: [
      ['a vs. i // a oder i // a mı i mi', 'i adds, a contrasts two subjects or facts. // i fügt hinzu, a stellt gegenüber. // i ekler, a karşılaştırır.', [['Emir je inženjer, a Amra je medicinska sestra.', 'Emir is an engineer and Amra is a nurse. // Emir ist Ingenieur, Amra dagegen Krankenschwester. // Emir mühendis, Amra ise hemşire.']]],
      ['ali vs. nego // ali oder nego // ali mi nego mu', 'nego follows a negation: not X but Y. // nego nach Verneinung: nicht X, sondern Y. // nego olumsuzdan sonra gelir: X değil, Y.', [['Ne idem autobusom, nego pješke.', 'I’m not going by bus but on foot. // Ich fahre nicht mit dem Bus, sondern gehe zu Fuß. // Otobüsle değil, yürüyerek gidiyorum.']]],
    ],
    mist: [
      ['Ne dolazim jer posla imam.', 'Ne dolazim jer imam posla.', 'No verb-final order after jer. // Kein Verb am Ende nach jer. // jer’den sonra fiil sona gitmez.'],
      ['Nije skupo, ali jeftino.', 'Nije skupo, nego jeftino.', 'After a negation use nego. // Nach Verneinung nego. // Olumsuzdan sonra nego.'],
    ],
    x: [
      Z('fill_blank', 'Ne pijem kahvu, ___ čaj.', ['nego :: nego,ali,jer'], 'I don’t drink coffee but tea. // Ich trinke keinen Kaffee, sondern Tee. // Kahve değil, çay içerim.'),
      Z('fill_blank', 'Ostajem kod kuće ___ pada kiša.', ['jer|zato što :: jer,a,nego'], 'I’m staying at home because it’s raining. // Ich bleibe zu Hause, weil es regnet. // Yağmur yağdığı için evde kalıyorum.'),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?', ['Ja sam iz Berlina, a Mehmet je iz Istanbula.', 'Ja sam iz Berlina, nego Mehmet je iz Istanbula.', 'Ja sam iz Berlina, jer Mehmet je iz Istanbula.'], 0),
    ],
    rel: ['bs-g-connectors', 'bs-g-negation'],
  },
  {
    id: 'bs-g-verb-baviti-se', level: 'A2', cat: 'verbs',
    t: 'baviti se + instrumental; preferences // baviti se + Instrumental; Vorlieben // baviti se + araç hâli; tercihler',
    e: [
      '**baviti se** (to be engaged in, to do) is a reflexive verb that always takes the **instrumental**:\n\n| | baviti se |\n|---|---|\n| ja | bavim se |\n| ti | baviš se |\n| on/ona | bavi se |\n| mi | bavimo se |\n| vi | bavite se |\n| oni | bave se |\n\n*Bavim se sportom / muzikom / fotografijom / planinarenjem.* Question: ***Čime** se baviš?* – this can ask about hobbies or about your job.\n\nInstrumental singular: masculine/neuter **-om** (after a soft consonant **-em**: *pecanjem, plesom*), feminine **-om**.\n\n**Preferences**\n- *volim X* – I like X\n- *više volim X **nego** Y* – I prefer X to Y\n- *najviše volim X* – I like X most\n- *radije* + verb – rather: *Radije čitam.*\n\nAlso useful: *zanima me X* (X interests me – the person is in the accusative).',
      '**baviti se** (sich beschäftigen mit, betreiben) steht immer mit **Instrumental**: *Bavim se sportom / muzikom / planinarenjem.* Frage: ***Čime** se baviš?* (Hobby oder Beruf).\n\nEndungen: Mask./Neutr. **-om** (nach weichem Konsonanten **-em**), Fem. **-om**.\n\n**Vorlieben**: *volim X* – *više volim X nego Y* (lieber als) – *najviše volim X* (am liebsten); *radije* = lieber: *Radije čitam.*\n\n*Zanima me X* = mich interessiert X.',
      '**baviti se** (bir şeyle uğraşmak) her zaman **araç hâli** alır: *Bavim se sportom / muzikom / planinarenjem.* Soru: ***Čime** se baviš?* (hobi veya meslek).\n\nEkler: eril/nötr **-om** (yumuşak ünsüzden sonra **-em**), dişil **-om**.\n\n**Tercihler**: *volim X* – *više volim X nego Y* (Y’den daha çok) – *najviše volim X* (en çok); *radije* = tercihen: *Radije čitam.*\n\n*Zanima me X* = X ilgimi çekiyor.',
    ],
    rules: [
      ['Always instrumental // Immer Instrumental // Her zaman araç hâli', 'baviti se + -om/-em. // baviti se + -om/-em. // baviti se + -om/-em.', [['Moja mama se bavi slikanjem.', 'My mum paints (as a hobby). // Meine Mama malt (als Hobby). // Annem resimle uğraşıyor.']]],
      ['više … nego // mehr … als // … -den daha çok', 'Compare two things with nego. // Vergleich mit nego. // nego ile karşılaştırın.', [['Više volim zimu nego ljeto.', 'I prefer winter to summer. // Ich mag den Winter lieber als den Sommer. // Kışı yazdan daha çok severim.']]],
    ],
    mist: [
      ['Bavim se sport.', 'Bavim se sportom.', 'Instrumental needed. // Instrumental nötig. // Araç hâli gerekli.'],
      ['Ja se bavim sa muzikom.', 'Ja se bavim muzikom.', 'No preposition s(a). // Keine Präposition s(a). // s(a) edatı yok.'],
    ],
    x: [
      C('case_selection', 'Čime se baviš? — Bavim se ___ . (ples) // Čime se baviš? — Bavim se ___ . (ples) // Čime se baviš? — Bavim se ___ . (ples)', ['plesom', 'ples', 'plesu'], 0, { i: CASE }),
      Z('affix_exercise', 'Sestra se bavi odbojk___ , a brat fudbal___ .', ['om', 'om'], 'My sister plays volleyball and my brother football. // Meine Schwester spielt Volleyball und mein Bruder Fußball. // Kız kardeşim voleybol, erkek kardeşim futbol oynuyor.'),
      I('translate_sentence', 'Translate: “I prefer tea to coffee.” // Übersetze: „Ich mag Tee lieber als Kaffee.“ // Çevirin: “Çayı kahveden daha çok severim.”', 'Više volim čaj nego kahvu.|Više volim čaj nego kafu.|Ja više volim čaj nego kahvu.'),
    ],
    rel: ['bs-g-instrumental', 'bs-g-reflexive-verbs', 'bs-g-voljeti-svidjeti'],
  },
  {
    id: 'bs-g-instrumental-plural', level: 'A2', cat: 'cases',
    t: 'Instrumental plural // Instrumental Plural // Çoğul araç hâli',
    e: [
      'In the plural the instrumental has only two endings:\n\n| | singular | plural |\n|---|---|---|\n| masculine | prijatelj**em**, autobus**om** | prijatelj**ima**, autobus**ima** |\n| neuter | sel**om** | sel**ima** |\n| feminine | sestr**om** | sestr**ama** |\n| feminine in consonant | stvar**i** | stvar**ima** |\n\nThe **dative and locative plural have the same endings** (-ima / -ama), so learning one gives you three cases.\n\nAdjectives: *s dobrim prijateljima, s novim kolegicama* (-im for all genders).\n\nSpecial: *djeca* → *s djecom* (collective noun, singular form), *ljudi* → *s ljudima*, *ruke* → *rukama*, *noge* → *nogama*.\n\nThe instrumental is also used for means of transport: *Putujem vozovima i autobusima.*',
      'Im Plural hat der Instrumental nur zwei Endungen: Mask./Neutr. **-ima** (*s prijateljima*), Fem. **-ama** (*sa sestrama*), Fem. auf Konsonant **-ima** (*sa stvarima*). **Dativ und Lokativ Plural** haben dieselben Endungen. Adjektive: *s dobrim prijateljima*. Besonders: *s djecom*, *s ljudima*.',
      'Çoğulda araç hâlinin iki eki vardır: eril/nötr **-ima** (*s prijateljima*), dişil **-ama** (*sa sestrama*), ünsüzle biten dişil **-ima** (*sa stvarima*). **Yönelme ve bulunma çoğulu** da aynı eklere sahiptir. Sıfatlar: *s dobrim prijateljima*. Özel: *s djecom*, *s ljudima*.',
    ],
    rules: [
      ['-ima / -ama // -ima / -ama // -ima / -ama', 'Masculine and neuter -ima, feminine -ama. // Mask./Neutr. -ima, Fem. -ama. // Eril ve nötr -ima, dişil -ama.', [['Razgovaram s kolegama i s prijateljima.', 'I talk with colleagues and friends. // Ich spreche mit Kollegen und Freunden. // İş arkadaşlarımla ve arkadaşlarımla konuşuyorum.']]],
      ['Children and people // Kinder und Leute // Çocuklar ve insanlar', 's djecom, s ljudima. // s djecom, s ljudima. // s djecom, s ljudima.', [['Šetam s djecom u parku.', 'I walk with the children in the park. // Ich gehe mit den Kindern im Park spazieren. // Çocuklarla parkta yürüyorum.']]],
    ],
    mist: [
      ['s prijateljama', 's prijateljima', 'prijatelj is masculine → -ima. // Maskulin → -ima. // Eril → -ima.'],
      ['sa djecama', 'sa djecom', 'djeca declines like a feminine singular. // djeca wie Fem. Singular. // djeca dişil tekil gibi çekilir.'],
    ],
    x: [
      C('case_selection', 'Igram fudbal s ___ . (komšije) // Igram fudbal s ___ . (komšije) // Igram fudbal s ___ . (komšije)', ['komšijama', 'komšije', 'komšijima'], 0, { i: CASE, x: 'komšija is masculine but ends in -a, so -ama: s komšijama. // komšija ist maskulin auf -a → -ama. // komšija -a ile biten eril → -ama.' }),
      Z('affix_exercise', 'Putujem s roditelj___ i sa sestr___ .', ['ima', 'ama'], 'I travel with my parents and my sisters. // Ich reise mit meinen Eltern und Schwestern. // Annemle babamla ve kız kardeşlerimle seyahat ediyorum.'),
    ],
    rel: ['bs-g-instrumental', 'bs-g-dative-plural', 'bs-g-locative-plural'],
  },
  {
    id: 'bs-g-perfekat-review', level: 'A2', cat: 'verbs',
    t: 'Perfekat in depth // Das Perfekt vertieft // Perfekat ayrıntılı',
    e: [
      'A1 introduced the perfekat (*sam radio*). At A2 you use it for longer stories.\n\n**1. Participle agreement**: radio / radila / radilo; radili / radile / radila. A first-person speaker chooses by their own gender: *Bio sam umoran* (man) – *Bila sam umorna* (woman). Polite *Vi* → plural: *Jeste li bili …?*\n\n**2. Clitic position**: the auxiliary *sam, si, je, smo, ste, su* is in **second position**: *Jučer **sam** bio u gradu.* / *U gradu **sam** bio jučer.* With other clitics the order is: **li – auxiliary (except je) – dative – accusative – se – je**: *Dao **sam mu** knjigu.* / *Vratio **se**.* (je disappears next to se).\n\n**3. More irregular participles**: reći → rekao, rekla · moći → mogao · pomoći → pomogao · doći → došao · otići → otišao · naći → našao · sjesti → sjeo · umrijeti → umro · postići → postigao.\n\n**4. Aspect**: imperfective participles describe process or habit (*igrali smo svaki dan*), perfective ones describe a completed result (*pobijedili smo*).\n\n**5. Negation and questions**: *Nisam bio. Jesi li bio? Da li si bio?*',
      'In A2 erzählst du längere Geschichten im Perfekt.\n\n**1. Übereinstimmung**: radio / radila / radilo; radili / radile. Sprecher wählen nach eigenem Geschlecht: *Bio sam umoran* – *Bila sam umorna*.\n\n**2. Klitika an zweiter Stelle**: *Jučer sam bio u gradu.* Reihenfolge: li – Hilfsverb (außer je) – Dativ – Akkusativ – se – je: *Dao sam mu knjigu.* Neben *se* fällt *je* weg: *Vratio se.*\n\n**3. Unregelmäßig**: rekao, mogao, pomogao, došao, otišao, našao, sjeo, umro.\n\n**4. Aspekt**: Imperfektiv = Verlauf/Gewohnheit, Perfektiv = Ergebnis.\n\n**5.** *Nisam bio. Jesi li bio?*',
      'A2’de perfekat ile daha uzun hikâyeler anlatırsınız.\n\n**1. Uyum**: radio / radila / radilo; radili / radile. Konuşan kendi cinsiyetine göre seçer: *Bio sam umoran* (erkek) – *Bila sam umorna* (kadın).\n\n**2. Klitikler ikinci sırada**: *Jučer sam bio u gradu.* Sıra: li – yardımcı fiil (je hariç) – yönelme – belirtme – se – je: *Dao sam mu knjigu.* se’nin yanında *je* düşer: *Vratio se.*\n\n**3. Düzensiz**: rekao, mogao, pomogao, došao, otišao, našao, sjeo, umro.\n\n**4. Görünüş**: bitmemiş = süreç/alışkanlık, bitmiş = sonuç.\n\n**5.** *Nisam bio. Jesi li bio?*',
    ],
    rules: [
      ['Gender of the speaker // Geschlecht des Sprechers // Konuşanın cinsiyeti', 'Ja sam bio / Ja sam bila. // Ja sam bio / Ja sam bila. // Ja sam bio / Ja sam bila.', [['Bila sam u Mostaru i bilo mi je lijepo.', 'I was in Mostar and I liked it. // Ich war in Mostar und es hat mir gefallen. // Mostar’daydım ve çok hoşuma gitti.']]],
      ['je disappears next to se // je fällt neben se weg // se yanında je düşer', 'On se vratio (not: On se je vratio). // On se vratio. // On se vratio.', [['Selma se udala prošle godine.', 'Selma got married last year. // Selma hat letztes Jahr geheiratet. // Selma geçen yıl evlendi.']]],
    ],
    mist: [
      ['Ja sam bila umoran.', 'Ja sam bila umorna.', 'Adjective agrees too. // Auch das Adjektiv richtet sich. // Sıfat da uyar.'],
      ['On se je vratio.', 'On se vratio.', 'je drops next to se in standard usage. // je entfällt neben se. // Standartta se yanında je düşer.'],
      ['Ja sam rečao.', 'Ja sam rekao.', 'reći → rekao. // reći → rekao. // reći → rekao.'],
    ],
    x: [
      Z('verb_conjugation', 'Selma je ___ (reći) da ne može doći. Mi smo ___ (otići) kući.', ['rekla', 'otišli|otišle'], 'Selma said she couldn’t come. We went home. // Selma hat gesagt, dass sie nicht kommen kann. Wir sind nach Hause gegangen. // Selma gelemeyeceğini söyledi. Biz eve gittik.'),
      C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?', ['Emir se vratio kasno.', 'Emir se je vratio kasno.', 'Emir je se vratio kasno.'], 0),
      I('translate_sentence', 'Translate (a woman speaks): “I was tired.” // Übersetze (eine Frau spricht): „Ich war müde.“ // Çevirin (kadın konuşuyor): “Yorgundum.”', 'Bila sam umorna.|Ja sam bila umorna.'),
    ],
    rel: ['bs-g-perfekat', 'bs-g-aspect-pairs', 'bs-g-perfekat-word-order'],
  },
  {
    id: 'bs-g-aspect-pairs', level: 'A2', cat: 'verbs',
    t: 'Aspect pairs // Aspektpaare // Görünüş çiftleri',
    e: [
      'Almost every Bosnian verb has an **imperfective** and a **perfective** partner.\n\n- **Imperfective (nesvršeni vid)**: process, duration, repetition, habit. *Čitao sam knjigu.* (I was reading / I read for a while.)\n- **Perfective (svršeni vid)**: one complete action, a result. *Pročitao sam knjigu.* (I read the whole book.)\n\n**How pairs are formed**\n\n| type | imperfective | perfective |\n|---|---|---|\n| prefix | pisati, čitati, piti, jesti, igrati, učiti | **na**pisati, **pro**čitati, **po**piti, **po**jesti, **od**igrati, **na**učiti |\n| suffix change | kupovati, pobjeđivati, završavati, otvarati | kupiti, pobijediti, završiti, otvoriti |\n| different stem | uzimati, dolaziti, govoriti | uzeti, doći, reći |\n\n**Signals**: *svaki dan, često, uvijek, dok, cijeli dan* → imperfective. *jednom, odjednom, već, konačno, do kraja* → perfective.\n\n**Present tense**: a perfective present does not describe *now*. It is used after *kad, ako, da* and for the future: *Kad završim, zovem te.*\n\nA prefix can also change the meaning: *pisati* (write) → *prepisati* (copy), *potpisati* (sign).',
      'Fast jedes Verb hat einen **imperfektiven** (Verlauf, Dauer, Wiederholung) und einen **perfektiven** Partner (abgeschlossene Handlung, Ergebnis).\n\n| Typ | imperfektiv | perfektiv |\n|---|---|---|\n| Präfix | pisati, čitati, piti, igrati | napisati, pročitati, popiti, odigrati |\n| Suffix | kupovati, pobjeđivati, završavati | kupiti, pobijediti, završiti |\n| anderer Stamm | uzimati, dolaziti, govoriti | uzeti, doći, reći |\n\nSignale: *svaki dan, često, dok* → imperfektiv; *jednom, već, konačno* → perfektiv. Perfektives Präsens steht nicht für „jetzt“, sondern nach *kad, ako, da*. Das Deutsche hat keine Aspekte; am ehesten vergleichbar: „lesen“ vs. „durchlesen“.',
      'Neredeyse her fiilin **bitmemiş** (süreç, süre, tekrar) ve **bitmiş** (tamamlanmış eylem, sonuç) bir eşi vardır.\n\n| tür | bitmemiş | bitmiş |\n|---|---|---|\n| ön ek | pisati, čitati, piti, igrati | napisati, pročitati, popiti, odigrati |\n| sonek | kupovati, pobjeđivati, završavati | kupiti, pobijediti, završiti |\n| farklı kök | uzimati, dolaziti, govoriti | uzeti, doći, reći |\n\nİpuçları: *svaki dan, često, dok* → bitmemiş; *jednom, već, konačno* → bitmiş. Türkçedeki *okuyordum* / *okudum* (okuyup bitirdim) farkına benzer. Bitmiş fiilin şimdiki zamanı “şimdi” anlamına gelmez; *kad, ako, da*’dan sonra kullanılır.',
    ],
    rules: [
      ['Process vs. result // Verlauf vs. Ergebnis // Süreç mi sonuç mu', 'Pisao sam pismo (cijelo jutro). – Napisao sam pismo (gotovo je). // Pisao sam pismo (cijelo jutro). – Napisao sam pismo (gotovo je). // Pisao sam pismo (cijelo jutro). – Napisao sam pismo (gotovo je).', [['Cijelo jutro sam pisala mejl i konačno sam ga napisala.', 'I was writing the email all morning and finally I finished it. // Ich habe den ganzen Morgen an der E-Mail geschrieben und sie endlich fertig geschrieben. // Bütün sabah e-postayı yazdım ve sonunda bitirdim.']]],
      ['Habit → imperfective // Gewohnheit → imperfektiv // Alışkanlık → bitmemiş', 'Svaki dan sam kupovao hljeb. // Svaki dan sam kupovao hljeb. // Svaki dan sam kupovao hljeb.', [['Kao dijete sam često išao kod nane.', 'As a child I often went to grandma’s. // Als Kind bin ich oft zu Oma gegangen. // Çocukken sık sık nineme giderdim.']]],
    ],
    mist: [
      ['Svaki dan sam pročitao novine.', 'Svaki dan sam čitao novine.', 'Repetition → imperfective. // Wiederholung → imperfektiv. // Tekrar → bitmemiş.'],
      ['Sada pročitam knjigu.', 'Sada čitam knjigu.', 'Perfective present does not mean “now”. // Perfektives Präsens ≠ jetzt. // Bitmiş şimdiki zaman “şimdi” demek değildir.'],
    ],
    x: [
      M('word_matching', [['pisati', 'napisati'], ['kupovati', 'kupiti'], ['uzimati', 'uzeti'], ['učiti', 'naučiti']], { i: 'Match the pairs. // Ordne die Paare zu. // Çiftleri eşleştirin.' }),
      C('tense_selection', 'Konačno sam ___ zadaću! // Konačno sam ___ zadaću! // Konačno sam ___ zadaću!', ['završio', 'završavao'], 0, { i: 'Imperfective or perfective? // Imperfektiv oder Perfektiv? // Bitmemiş mi bitmiş mi?' }),
      C('tense_selection', 'Dok sam ___ , zazvonio je telefon. // Dok sam ___ , zazvonio je telefon. // Dok sam ___ , zazvonio je telefon.', ['kuhala', 'skuhala'], 0, { i: 'Imperfective or perfective? // Imperfektiv oder Perfektiv? // Bitmemiş mi bitmiş mi?' }),
    ],
    rel: ['bs-g-aspect-intro', 'bs-g-perfekat-review', 'bs-g-aspect-future'],
  },
];
