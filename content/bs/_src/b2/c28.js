// B2 c28 Etika – Ethics
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Ethics: dignity, autonomy, principle, dilemma. // Ethik: Würde, Autonomie, Prinzip, Dilemma. // Etik: onur, özerklik, ilke, ikilem.',
    r: 'pristanak savjest odgovornost stav argument',
    v: [
      n('etika', 'f', null, 'ethics // die Ethik // etik'),
      v('etički', 'adjective', 'ethical // ethisch // etik', { f: { f: 'etička', n: 'etičko' } }),
      n('dostojanstvo', 'n', null, 'dignity // die Würde // onur|insan onuru'),
      n('autonomija', 'f', null, 'autonomy // die Autonomie // özerklik'),
      n('načelo', 'n', 'načela', 'principle // das Prinzip|der Grundsatz // ilke'),
      n('dilema', 'f', 'dileme', 'dilemma // das Dilemma // ikilem'),
      n('dužnost', 'f', 'dužnosti', 'duty // die Pflicht // görev|ödev'),
      v('moralno prihvatljiv', 'adjective', 'morally acceptable // moralisch vertretbar // ahlaken kabul edilebilir', { f: { f: 'moralno prihvatljiva', n: 'moralno prihvatljivo' } }),
      n('slobodna volja', 'f', null, 'free will // der freie Wille // özgür irade'),
    ],
    s: [
      s('Svaki čovjek ima pravo na dostojanstvo, bez obzira na godine ili zdravlje.', 'Every person has the right to dignity, regardless of age or health. // Jeder Mensch hat ein Recht auf Würde, unabhängig von Alter oder Gesundheit. // Her insanın yaşı ya da sağlığı ne olursa olsun onur hakkı vardır.', 'dostojanstvo'),
      s('Ljekari se nalaze pred dilemom: poštovati autonomiju pacijenta ili ga zaštititi?', 'Doctors face a dilemma: respect the patient’s autonomy or protect them? // Ärzte stehen vor einem Dilemma: Autonomie respektieren oder schützen? // Doktorlar bir ikilemle karşı karşıya: hastanın özerkliğine saygı mı, onu korumak mı?', 'dilemom'),
      s('Za mene je to pitanje načela, a ne koristi.', 'For me it’s a question of principle, not of benefit. // Für mich ist das eine Frage des Prinzips, nicht des Nutzens. // Benim için bu bir ilke meselesi, çıkar değil.', 'načela'),
    ],
    xa: 'o0 t1 d2',
    x: [
      M('definition_matching', [['autonomija', 'pravo da sam odlučuješ o sebi'], ['dilema', 'izbor između dvije teške mogućnosti'], ['načelo', 'osnovno pravilo ponašanja'], ['dostojanstvo', 'vrijednost koju svaki čovjek ima samim tim što je čovjek']], { i: I2.def }),
      C('vocabulary_in_context', 'Da li je ___ prihvatljivo lagati da bi se nekoga zaštitilo?', ['moralno', 'slobodno', 'etika'], 0),
      C('synonym_selection', 'načelo = ?', ['princip', 'početak', 'dužnost'], 0, { i: I2.syn }),
      K('word_categorization', [['values // Werte // değerler', ['dostojanstvo', 'autonomija', 'slobodna volja']], ['obligations // Pflichten // yükümlülükler', ['dužnost', 'obaveza', 'odgovornost']]]),
    ],
  },
  2: {
    i: 'Read an explanatory text on organ donation: two consent systems and the arguments. // Lies einen Erklärtext zur Organspende. // Organ bağışı üzerine açıklayıcı bir metin okuyun.',
    r: 'zloupotreba lista-cekanja',
    v: [
      n('darivanje organa', 'n', null, 'organ donation // die Organspende // organ bağışı'),
      n('transplantacija', 'f', 'transplantacije', 'transplant // die Transplantation // nakil'),
      n('izričit pristanak', 'm', null, 'explicit consent (opt-in) // die ausdrückliche Zustimmung // açık rıza'),
      n('pretpostavljeni pristanak', 'm', null, 'presumed consent (opt-out) // die vermutete Zustimmung (Widerspruchslösung) // varsayılan rıza'),
    ],
    rd: rd2('Ko odlučuje o mom tijelu?', 'article',
      'Transplantacija organa danas spašava živote, ali u mnogim zemljama organa nema dovoljno, pa pacijenti godinama čekaju na listi čekanja. Zato se u javnosti često raspravlja o tome kako bi se broj darivatelja mogao povećati.\n\nU svijetu postoje uglavnom dva sistema. U sistemu izričitog pristanka organi se mogu uzeti samo od osoba koje su za života jasno rekle „da“, na primjer potpisom na donorskoj kartici. U sistemu pretpostavljenog pristanka smatra se da je svaka osoba donor, osim ako se za života tome izričito nije usprotivila. Pravila se razlikuju od zemlje do zemlje, a u praksi se gotovo svugdje pita i porodica.\n\nPristalice pretpostavljenog pristanka tvrde da bi se tako spasilo više života, jer mnogi ljudi nemaju ništa protiv darivanja, ali nikad ne potpišu karticu. Kritičari odgovaraju da šutnja nije isto što i pristanak i da država ne bi smjela „pretpostavljati“ ništa o nečijem tijelu. Neki upozoravaju i na opasnost od zloupotrebe ako sistem nije transparentan.\n\nGotovo svi se slažu u jednom: o ovoj temi treba razgovarati u porodici. Ako znamo šta naši bližnji žele, u teškom trenutku bit će nam lakše poštovati njihovu volju.',
      [['darivatelj', 'donor // der Spender // bağışçı'], ['usprotiviti se', 'to object // widersprechen // itiraz etmek'], ['šutnja', 'silence // das Schweigen // sessizlik'], ['bližnji', 'loved ones|next of kin // die Angehörigen // yakınlar'], ['transparentan', 'transparent // transparent // şeffaf']],
      [
        qi('Šta je cilj teksta?', ['objasniti dva sistema i argumente za i protiv', 'uvjeriti čitaoca da postane donor', 'opisati jednu operaciju'], 0),
        qm('Šta znači „pretpostavljeni pristanak“?', ['svako je donor ako se nije usprotivio', 'samo potpisnici kartice su donori', 'porodica uvijek odlučuje sama'], 0),
        qs('Koji argument navode kritičari?', ['šutnja nije isto što i pristanak', 'transplantacija je preskupa', 'nema dovoljno ljekara'], 0),
        qt('Prema tekstu, pravila o darivanju organa ista su u svim zemljama.', 1),
        qv('„Bližnji“ u tekstu su …', ['članovi porodice i bliski ljudi', 'komšije iz zgrade', 'ljekari'], 0),
      ]),
    x: [
      C('main_idea', 'On what do almost all sides agree? // Worin sind sich fast alle einig? // Neredeyse herkes neyde hemfikir?', ['families should talk about it // Familien sollten darüber sprechen // aileler bunu konuşmalı', 'opt-out is best // die Widerspruchslösung ist am besten // varsayılan rıza en iyisi', 'nobody should donate // niemand sollte spenden // kimse bağışlamamalı'], 0),
      K('word_categorization', [['argument for presumed consent // pro Widerspruchslösung // varsayılan rıza lehine', ['spasilo bi se više života', 'mnogi nemaju ništa protiv']], ['argument against // dagegen // aleyhine', ['šutnja nije pristanak', 'opasnost od zloupotrebe']]]),
      I('complete_sentence', 'Complete: Pacijenti godinama čekaju na listi ___. // Ergänze. // Tamamlayın.', 'čekanja'),
    ],
  },
  3: {
    i: 'Hypothetical arguments: “Kad bi svi …”, “Šta bi bilo kad bi …?” // Hypothetische Argumente. // Varsayımsal argümanlar.',
    r: 'protuargument',
    v: [
      v('kad bi svi', 'phrase', 'if everyone (were to) // wenn alle // herkes … olsa', { reg: 'neutral' }),
      n('misaoni eksperiment', 'm', 'misaoni eksperimenti', 'thought experiment // das Gedankenexperiment // düşünce deneyi'),
      v('pod pretpostavkom da', 'phrase', 'assuming that // unter der Annahme, dass // … varsayımıyla', { reg: 'formal' }),
      n('posljedica po', 'f', null, 'consequence for // die Folge für // … için sonuç', { n: 'po + acc./loc. in this phrase. // po + Akk./Lok. // po + belirtme/bulunma hali.' }),
    ],
    s: [
      s('Kad bi svi tako razmišljali, niko ne bi plaćao porez.', 'If everyone thought like that, nobody would pay taxes. // Wenn alle so dächten, würde niemand Steuern zahlen. // Herkes böyle düşünse kimse vergi ödemezdi.', 'Kad bi svi'),
      s('Pod pretpostavkom da je zakon pravedan, da li ga treba poštovati uvijek?', 'Assuming the law is just, should it always be obeyed? // Angenommen, das Gesetz ist gerecht – sollte man es immer befolgen? // Yasanın adil olduğunu varsayarsak, ona her zaman uyulmalı mı?', 'Pod pretpostavkom'),
    ],
    g: gn('bs-g-argument-structure', 'Hypothetical arguments use the potential (conditional) with kad bi / ako bi: Kad bi svi tako postupili, … (universalisation test); Šta bi bilo kad bi …? (thought experiment). Unreal past: Da smo tada znali, … bismo … Structure an ethical argument: claim (Smatram da …) → hypothetical test (Zamislimo da …, Kad bi …) → consequence (… to bi značilo da …) → counter-argument (Neko bi mogao reći da …) → reply (Međutim, …) → conclusion (Zato …). // Hypothesen mit kad bi / ako bi + Konditional; Aufbau: These – Gedankenexperiment – Folge – Einwand – Erwiderung – Schluss. // Varsayımlar kad bi / ako bi + şart kipi; yapı: iddia – düşünce deneyi – sonuç – itiraz – yanıt – sonuç.',
      [['Zamislimo da bi se organi mogli kupovati – ko bi ih onda prodavao?', 'Let’s imagine organs could be bought – who would sell them then? // Stellen wir uns vor, Organe könnten gekauft werden – wer würde sie verkaufen? // Organların satın alınabildiğini düşünelim – o zaman onları kim satardı?']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Hypothetical: “Svi bacaju smeće na ulicu. Grad je prljav.” → Kad bi svi …, grad bi … // Hypothetisch: // Varsayımsal:', 'Kad bi svi bacali smeće na ulicu, grad bi bio prljav.'),
      O('sentence_ordering', 'Order the parts of the argument. // Ordne das Argument. // Argümanı sıralayın.', 'Smatram da je laganje uglavnom pogrešno. || Kad bi svi lagali, niko ne bi nikome vjerovao. || Neko bi mogao reći da je laž ponekad korisna. || Međutim, i tada treba dobro razmisliti. || Zato istinu smatram osnovnim načelom.'),
      Z('multiple_blanks', 'Šta ___ bilo kad ___ ljudi mogli živjeti dvjesto godina? :: bi,bi,će,bih', ['bi', 'bi'], 'What would happen if people could live two hundred years? // Was wäre, wenn Menschen zweihundert Jahre leben könnten? // İnsanlar iki yüz yıl yaşayabilse ne olurdu?'),
      C('correct_sentence_selection', 'Which sentence introduces a counter-argument? // Welcher Satz leitet einen Einwand ein? // Hangi cümle karşı argüman getiriyor?', ['Neko bi mogao reći da je to nepravedno prema siromašnima.', 'Zato zaključujem da sam u pravu.', 'Prvo ću objasniti pojam.'], 0),
    ],
  },
  4: {
    i: 'Listen to an (invented) bioethics radio debate. // Hör eine (erfundene) Bioethik-Debatte. // (Uydurma) bir biyoetik radyo tartışması dinleyin.',
    r: 'umjetna-inteligencija privatnost',
    v: [
      n('bioetika', 'f', null, 'bioethics // die Bioethik // biyoetik'),
      n('genetsko testiranje', 'n', null, 'genetic testing // der Gentest // genetik test'),
      n('zdravstveni podaci', 'm', null, 'health data // die Gesundheitsdaten // sağlık verileri', { n: 'Plural. // Plural. // Çoğul.' }),
      v('sklizak teren', 'phrase', 'slippery slope|delicate ground // ein heikles Terrain // kaygan zemin'),
    ],
    s: [
      s('Pitanje ko smije vidjeti zdravstvene podatke je sklizak teren.', 'The question of who may see health data is delicate ground. // Die Frage, wer Gesundheitsdaten sehen darf, ist heikles Terrain. // Sağlık verilerini kimin görebileceği sorusu kaygan bir zemin.', 'sklizak teren'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the debate about? // Worum geht die Debatte? // Tartışma ne hakkında?', ['whether employers or insurers may see results of genetic tests // ob Arbeitgeber oder Versicherer Gentestergebnisse sehen dürfen // işverenlerin ya da sigortacıların genetik test sonuçlarını görüp göremeyeceği', 'the price of medicine // Medikamentenpreise // ilaç fiyatları', 'hospital food // Krankenhausessen // hastane yemeği'], 0, { i: LISTEN, a: 'Ovo je izmišljena radio-debata. Voditeljica: Danas govorimo o genetskom testiranju. Da li bi osiguravajuće kuće trebale imati pristup rezultatima? Doktorica Begić: Smatram da ne. Kad bi osiguranje znalo da imate veći rizik od neke bolesti, mogli biste platiti više – za nešto za šta niste krivi. To je diskriminacija. Gospodin Lončar: Razumijem, ali pogledajmo i drugu stranu. Ako pacijent zna svoj rizik, a osiguranje ne zna, sistem postaje nepravedan prema ostalima. Ipak, slažem se da je to sklizak teren i da zdravstveni podaci moraju biti strogo zaštićeni.' }),
      C('speaker_intention', 'What does Mr Lončar concede at the end? // Was räumt Herr Lončar am Ende ein? // Bay Lončar sonunda neyi kabul ediyor?', ['health data must be strictly protected // Gesundheitsdaten müssen streng geschützt werden // sağlık verileri sıkı korunmalı', 'insurers should see everything // Versicherer sollten alles sehen // sigortacılar her şeyi görmeli', 'genetic tests should be banned // Gentests sollten verboten werden // genetik testler yasaklanmalı'], 0, { a: 'Ipak, slažem se da je to sklizak teren i da zdravstveni podaci moraju biti strogo zaštićeni.' }),
      C('listen_select', 'Which word does Dr Begić use for the problem? // Welches Wort benutzt Dr. Begić? // Dr. Begić sorun için hangi kelimeyi kullanıyor?', ['discrimination // Diskriminierung // ayrımcılık', 'corruption // Korruption // yolsuzluk', 'bureaucracy // Bürokratie // bürokrasi'], 0, { a: 'To je diskriminacija.' }),
      I('listen_type', I2.listen, 'Kad bi osiguranje znalo da imate veći rizik, mogli biste platiti više.', { a: 'Kad bi osiguranje znalo da imate veći rizik, mogli biste platiti više.' }),
    ],
  },
  5: {
    i: 'Caring for elderly parents: siblings discuss a difficult decision. // Pflege der Eltern: Geschwister besprechen eine schwere Entscheidung. // Yaşlı anne babaya bakım: kardeşler zor bir kararı konuşuyor.',
    r: 'roditelji briga penzija osjecaj-krivice',
    v: [
      n('dom za starije osobe', 'm', 'domovi za starije osobe', 'care home for the elderly // das Seniorenheim // huzurevi'),
      n('njegovateljica', 'f', 'njegovateljice', 'carer (female) // die Pflegerin // bakıcı (kadın)', { n: 'Masculine: njegovatelj. // Männlich: njegovatelj. // Eril: njegovatelj.' }),
      n('njega', 'f', null, 'care|nursing // die Pflege // bakım', { id: 'njega-b2' }),
      v('biti na teretu', 'phrase', 'to be a burden // zur Last fallen // yük olmak'),
    ],
    d: dl('Briga o roditeljima // Pflege der Eltern // Anne babanın bakımı', 'Siblings Lejla (lives in BiH) and Adnan (works abroad) talk on a video call about their mother. Invented. // Geschwister im Videoanruf. Erfunden. // Kardeşler görüntülü konuşmada. Uydurma.', [
      ['Lejla', 'Adnane, mama je opet pala. Ne mogu više sama – radim, imam djecu, a ona treba njegu i noću.', 'Adnan, Mum has fallen again. I can’t manage alone any more – I work, I have kids, and she needs care at night too. // Adnan, Mama ist wieder gestürzt. Ich schaffe es allein nicht mehr – ich arbeite, habe Kinder, und sie braucht auch nachts Pflege. // Adnan, annem yine düştü. Artık tek başıma yapamıyorum – çalışıyorum, çocuklarım var, onun geceleri de bakıma ihtiyacı var.'],
      ['Adnan', 'Znam, i osjećam se krivim što nisam tu. Šta misliš o domu za starije osobe?', 'I know, and I feel guilty that I’m not there. What do you think about a care home? // Ich weiß, und ich fühle mich schuldig. Was hältst du von einem Seniorenheim? // Biliyorum ve orada olmadığım için suçlu hissediyorum. Huzurevi hakkında ne düşünüyorsun?'],
      ['Lejla', 'Ona ne želi ni čuti. Kaže: „Neću nikome biti na teretu, ali neću ni u dom.“', 'She won’t hear of it. She says: “I won’t be a burden to anyone, but I won’t go into a home either.” // Sie will nichts davon hören: „Ich will niemandem zur Last fallen, aber ins Heim gehe ich auch nicht.“ // Duymak bile istemiyor. “Kimseye yük olmam ama huzurevine de gitmem” diyor.'],
      ['Adnan', 'Onda možda njegovateljica koja bi dolazila nekoliko sati dnevno? Ja bih plaćao veći dio.', 'Then maybe a carer who comes a few hours a day? I’d pay most of it. // Dann vielleicht eine Pflegerin, die ein paar Stunden am Tag kommt? Ich würde den Großteil zahlen. // O zaman günde birkaç saat gelen bir bakıcı? Büyük kısmını ben öderim.'],
      ['Lejla', 'To bi pomoglo. Ali novac nije sve, Adnane. Njoj nedostaješ ti.', 'That would help. But money isn’t everything, Adnan. She misses you. // Das würde helfen. Aber Geld ist nicht alles. Sie vermisst dich. // Bu yardımcı olur. Ama para her şey değil Adnan. Seni özlüyor.'],
      ['Adnan', 'U pravu si. Dolazim za mjesec dana, pa ćemo zajedno s njom razgovarati – ipak je to njena odluka.', 'You’re right. I’m coming in a month, and we’ll talk to her together – after all, it’s her decision. // Du hast recht. Ich komme in einem Monat, dann reden wir gemeinsam mit ihr – es ist ja ihre Entscheidung. // Haklısın. Bir ay sonra geliyorum, onunla birlikte konuşuruz – sonuçta bu onun kararı.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Which solution do they consider as a compromise? // Welchen Kompromiss erwägen sie? // Hangi uzlaşmayı düşünüyorlar?', ['a carer coming a few hours a day // eine Pflegerin für einige Stunden täglich // günde birkaç saat gelen bakıcı', 'moving the mother abroad // die Mutter ins Ausland holen // anneyi yurt dışına taşımak', 'a care home immediately // sofort ein Heim // hemen huzurevi'], 0),
      C('dialogue_comprehension', 'Which ethical principle does Adnan stress at the end? // Welches Prinzip betont Adnan am Ende? // Adnan sonunda hangi ilkeyi vurguluyor?', ['the mother’s autonomy // die Autonomie der Mutter // annenin özerkliği', 'saving money // Geld sparen // para biriktirmek', 'duty of the daughter // Pflicht der Tochter // kızın görevi'], 0),
      R('roleplay', 'Your elderly neighbour lives alone and refuses help. Talk to her adult son: express concern, respect her autonomy, propose something concrete. // Sprich mit dem Sohn einer älteren Nachbarin. // Yaşlı komşunuzun oğluyla konuşun.', [
        ['Sin', 'Hvala što ste me nazvali. Mama kaže da je sve u redu.', 'Thank you for calling me. Mum says everything is fine. // Danke für den Anruf. Mama sagt, alles sei gut. // Aradığınız için teşekkürler. Annem her şeyin yolunda olduğunu söylüyor.'],
        ['Ti', '…', true],
        ['Sin', 'Ali ona neće nikoga u kuću. Šta da radim?', 'But she won’t let anyone into the house. What should I do? // Aber sie lässt niemanden ins Haus. Was soll ich tun? // Ama eve kimseyi almıyor. Ne yapayım?'],
        ['Ti', '…', true],
      ]),
    ],
  },
  6: {
    i: 'Moral obligation: trebalo bi, dužni smo, ne bi smjelo. // Moralische Verpflichtung. // Ahlaki yükümlülük.',
    r: 'red-je-da',
    v: [
      v('dužni smo', 'phrase', 'we are obliged // wir sind verpflichtet // yükümlüyüz'),
      v('ne bi smjelo', 'phrase', 'it shouldn’t be allowed|ought not // es dürfte nicht // olmamalı'),
    ],
    s: [
      s('Dužni smo brinuti o onima koji su brinuli o nama.', 'We are obliged to care for those who cared for us. // Wir sind verpflichtet, für die zu sorgen, die für uns gesorgt haben. // Bize bakanlara bakmakla yükümlüyüz.', 'Dužni smo'),
      s('Red je da se gostu ponudi kafa, čak i kad nemamo vremena.', 'It’s only proper to offer a guest coffee, even when we don’t have time. // Es gehört sich, einem Gast Kaffee anzubieten, auch wenn wir keine Zeit haben. // Vaktimiz olmasa bile misafire kahve ikram etmek gerekir.', 'Red je da'),
    ],
    g: gn('bs-g-conditional-past', 'Degrees of obligation: moramo / dužni smo (strong); trebalo bi / trebali bismo (moral recommendation); red je da (social norm); ne bi smjelo / ne bismo smjeli (moral prohibition); nije u redu da (disapproval). Past obligation not fulfilled → past conditional: Trebali smo joj ranije pomoći. Nije trebalo tako postupiti. Trebalo je … (impersonal, “one should have”). // Abstufungen: moramo / dužni smo – trebalo bi – red je da – ne bi smjelo; Vergangenheit: Trebali smo …, Trebalo je … // Dereceler: moramo / dužni smo – trebalo bi – red je da – ne bi smjelo; geçmiş: Trebali smo …, Trebalo je …',
      [['Trebalo je ranije razgovarati s njom, a ne odlučivati umjesto nje.', 'We should have talked to her earlier, not decided for her. // Man hätte früher mit ihr reden sollen, statt für sie zu entscheiden. // Onun yerine karar vermek yerine onunla daha önce konuşmak gerekirdi.']]),
    xa: 'o0 t1',
    x: [
      O('word_ordering', 'Order from strongest to weakest obligation. // Ordne von stark zu schwach. // En güçlüden en zayıfa sıralayın.', ['moramo', 'trebalo bi', 'bilo bi lijepo']),
      I('sentence_transformation', 'Past, unfulfilled: “Trebamo joj pomoći.” → Trebali smo … // Vergangen, unerfüllt: // Geçmiş, yerine getirilmemiş:', 'Trebali smo joj pomoći.'),
      Z('fill_blank', 'Ne bi ___ da djeca plaćaju za greške roditelja. :: smjelo,moralo,trebao', ['smjelo'], 'Children shouldn’t pay for their parents’ mistakes. // Kinder sollten nicht für Fehler der Eltern zahlen. // Çocuklar anne babalarının hatalarının bedelini ödememeli.'),
      C('correct_sentence_selection', 'Which sentence expresses a moral prohibition? // Welcher Satz drückt ein moralisches Verbot aus? // Hangi cümle ahlaki bir yasak ifade ediyor?', ['Ne bismo smjeli lagati bolesnima o njihovom stanju.', 'Možda bismo mogli otići.', 'Dobro bi bilo popiti kafu.'], 0),
    ],
  },
  7: {
    i: 'Culture: traditions of caring for the elderly. // Kultur: Traditionen der Altenpflege. // Kültür: yaşlılara bakım gelenekleri.',
    r: 'porodica komsiluk',
    v: [
      n('višegeneracijsko domaćinstvo', 'n', null, 'multigenerational household // der Mehrgenerationenhaushalt // çok kuşaklı hane'),
      n('starost', 'f', null, 'old age // das Alter // yaşlılık'),
      v('poštovanje prema starijima', 'phrase', 'respect for elders // Respekt vor Älteren // büyüklere saygı'),
    ],
    c: 'In Bosnia and Herzegovina, as in much of South-East Europe, caring for elderly parents has traditionally been seen as a family duty, and multigenerational households (grandparents, parents and children under one roof, or in the same house on different floors) are common, especially outside the big cities. Respect for elders shows in everyday habits: standing up when an older person enters, greeting them first, visiting regularly. At the same time, life is changing: many young people work in other cities or abroad, and more and more older people live alone. Care homes, home-care services and neighbourly help are becoming more important, and attitudes towards care homes vary – some see them as abandonment, others as a practical and dignified solution. (General description, no figures – to be checked by a reviewer.) // In BiH gilt die Pflege alter Eltern traditionell als Familienpflicht; Mehrgenerationenhaushalte sind verbreitet, besonders außerhalb der Großstädte. Respekt vor Älteren zeigt sich im Alltag. Zugleich arbeiten viele Junge in anderen Städten oder im Ausland, und immer mehr Ältere leben allein. Heime, häusliche Pflege und Nachbarschaftshilfe werden wichtiger; die Einstellung zu Heimen ist geteilt. (Allgemeine Beschreibung, ohne Zahlen – noch zu prüfen.) // BiH’de yaşlı anne babaya bakmak geleneksel olarak bir aile görevi sayılır; özellikle büyük şehirlerin dışında çok kuşaklı haneler yaygındır. Büyüklere saygı gündelik alışkanlıklarda görülür. Öte yandan birçok genç başka şehirlerde ya da yurt dışında çalışıyor ve giderek daha çok yaşlı yalnız yaşıyor. Huzurevleri, evde bakım hizmetleri ve komşu yardımı önem kazanıyor; huzurevlerine bakış ise farklı. (Genel tanım, rakam yok – gözden geçirilmelidir.)',
    s: [
      s('U višegeneracijskom domaćinstvu bake i djedovi često čuvaju unuke.', 'In a multigenerational household, grandparents often look after the grandchildren. // Im Mehrgenerationenhaushalt hüten Großeltern oft die Enkel. // Çok kuşaklı hanelerde büyükanne ve büyükbabalar sık sık torunlara bakar.', 'višegeneracijskom domaćinstvu'),
      s('Za neke je dom za starije izdaja, za druge dostojanstvena starost.', 'For some a care home is betrayal, for others a dignified old age. // Für die einen ist das Heim Verrat, für die anderen ein würdiges Alter. // Kimine göre huzurevi ihanet, kimine göre onurlu bir yaşlılık.', 'starost'),
    ],
    xa: 'r0 t1',
    x: [
      C('short_reading', 'Zašto sve više starijih osoba živi samo?', ['mnogi mladi rade u drugim gradovima ili u inostranstvu', 'starije osobe ne vole porodicu', 'zakon to zahtijeva'], 0, { p: 'Briga o roditeljima tradicionalno je porodična obaveza. Ipak, mnogi mladi rade u drugim gradovima ili u inostranstvu, pa sve više starijih osoba živi samo.' }),
      C('true_false', 'According to the note, everyone in BiH sees care homes as abandonment. // Laut Text sehen alle Heime als Verrat. // Nota göre BiH’de herkes huzurevini terk etme olarak görüyor.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      P('answer_spoken_question', { q: 'How is care for the elderly organised in your country? Compare with BiH in 5–6 sentences and give your opinion carefully. // Vergleiche die Altenpflege. // Yaşlı bakımını karşılaştırın.', m: 'Kod nas u Njemačkoj mnogi stariji ljudi žive sami ili u domovima za starije osobe. To se ne smatra sramotom, nego praktičnim rješenjem, posebno kad djeca žive daleko. S druge strane, i kod nas ima porodica koje brinu o roditeljima kod kuće, često uz pomoć njegovateljica. Čini mi se da je u Bosni porodica važnija, ali to je samo moj utisak. Mislim da nema jednog pravog rješenja – najvažnije je pitati same starije ljude šta žele.' }),
    ],
  },
  8: {
    i: 'Write about an ethical dilemma. // Schreib über ein ethisches Dilemma. // Etik bir ikilem hakkında yazın.',
    r: 'istina',
    v: [
      v('s etičkog stanovišta', 'phrase', 'from an ethical point of view // aus ethischer Sicht // etik açıdan', { reg: 'formal' }),
      v('manje zlo', 'phrase', 'the lesser evil // das kleinere Übel // ehven-i şer|daha az kötü'),
    ],
    s: [
      s('S etičkog stanovišta, ponekad biramo samo manje zlo.', 'From an ethical point of view, sometimes we only choose the lesser evil. // Aus ethischer Sicht wählen wir manchmal nur das kleinere Übel. // Etik açıdan bazen sadece daha az kötü olanı seçeriz.', 'manje zlo'),
    ],
    xa: 't0',
    x: [
      W('argument', 'Write a text (200–240 words) about an ethical dilemma: e.g. “Your best friend cheated in an exam that decides a scholarship you also applied for.” Describe the dilemma, test both options with hypothetical arguments (kad bi …), consider a counter-argument, use expressions of obligation, and give a reasoned conclusion. // Schreib über ein Dilemma (200–240 Wörter). // Bir ikilem hakkında yazın (200–240 kelime).', 200, 240,
        'Prijateljstvo ili poštenje? (izmišljena situacija)\n\nZamislimo sljedeću situaciju: moja najbolja prijateljica prepisivala je na ispitu koji odlučuje o stipendiji. Za istu stipendiju prijavila sam se i ja. Šta bih trebala uraditi?\n\nPrva mogućnost je šutjeti. Prijateljstvo je za mene velika vrijednost i ne bih željela da ona izgubi šansu. Osim toga, neko bi mogao reći da bi prijava izgledala kao da to radim iz koristi, jer i ja želim stipendiju.\n\nDruga mogućnost je reći profesoru. Kad bi svi šutjeli o prepisivanju, ispiti ne bi imali smisla, a nagrađivali bi se oni koji varaju. Ostali studenti, koji su pošteno učili, bili bi oštećeni. Mislim da smo dužni poštovati pravila koja važe za sve.\n\nIpak, ne mislim da treba odmah ići profesoru. Red je da prvo razgovaram s prijateljicom i kažem joj šta sam vidjela. Možda bi ona sama priznala – to bi bilo najpoštenije za sve.\n\nS etičkog stanovišta, nijedna odluka nije savršena, ali vjerujem da je otvoren razgovor manje zlo od šutnje. Da sam ja na njenom mjestu, voljela bih da mi neko kaže istinu u lice.',
        ck2('both', 'Hypothetical argument (kad bi …) and a counter-argument. // Hypothetisches Argument und Einwand. // Varsayımsal argüman ve karşı argüman.', 'conn2', 'len'), { rubric: ['task', 'structure', 'coherence', 'grammar'] }),
      C('appropriate_response', 'Which sentence best concludes an ethical argument? // Welcher Satz schließt am besten? // Hangi cümle en iyi sonuçlandırır?', ['Nijedna opcija nije savršena, ali iskrenost mi se čini manjim zlom.', 'Ne znam, svejedno mi je.', 'Svi koji misle drugačije su glupi.'], 0),
    ],
  },
  9: {
    i: 'Argue a position on an ethical question and respond to objections. // Eine Position vertreten und auf Einwände antworten. // Etik bir soruda görüş savunmak ve itirazlara yanıt vermek.',
    r: 'dozvolite-da-se-ne-slozim',
    v: [
      v('moj stav je jasan', 'phrase', 'my position is clear // meine Position ist klar // tutumum net'),
    ],
    s: [
      s('Dozvolite da se ne složim – sloboda jednog prestaje tamo gdje počinje sloboda drugog.', 'Allow me to disagree – one person’s freedom ends where another’s begins. // Erlauben Sie mir zu widersprechen – die Freiheit des einen endet, wo die des anderen beginnt. // İzninizle katılmıyorum – birinin özgürlüğü ötekininkinin başladığı yerde biter.', 'Dozvolite da se ne složim', { reg: 'formal' }),
    ],
    xa: 'r0 t0',
    x: [
      R('free_conversation', 'Debate: “Should organ donation be presumed (opt-out)?” State your position, use a hypothetical argument, respond politely to objections. // Debatte: Widerspruchslösung bei Organspende? // Tartışma: organ bağışında varsayılan rıza olmalı mı?', [
        ['Amina', 'Ja sam za pretpostavljeni pristanak – svaki dan ljudi umiru čekajući organ.', 'I’m for presumed consent – every day people die waiting for an organ. // Ich bin für die Widerspruchslösung – täglich sterben Menschen auf der Warteliste. // Varsayılan rızadan yanayım – her gün insanlar organ beklerken ölüyor.'],
        ['Ti', '…', true],
        ['Emir', 'Ali država ne bi smjela odlučivati o mom tijelu ako ja šutim.', 'But the state shouldn’t decide about my body if I stay silent. // Aber der Staat dürfte nicht über meinen Körper entscheiden, wenn ich schweige. // Ama ben sessiz kalırsam devlet bedenim hakkında karar vermemeli.'],
        ['Ti', '…', true],
        ['Amina', 'A šta bi bio kompromis po tvom mišljenju?', 'And what would be a compromise in your view? // Und was wäre deiner Meinung nach ein Kompromiss? // Sence uzlaşma ne olurdu?'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'Someone says: “To je tvoje mišljenje, ne činjenica.” A calm reply: // Jemand sagt: „Das ist deine Meinung, keine Tatsache.“ // Biri “Bu senin fikrin, gerçek değil” diyor.', ['Tačno, to je moj stav – a evo i argumenata na kojima se zasniva.', 'Ne, ja sam uvijek u pravu.', 'Onda neću ništa reći.'], 0),
    ],
  },
  10: {
    i: 'Review: ethics vocabulary, hypothetical arguments, obligation. // Wiederholung: Ethik, hypothetische Argumente, Verpflichtung. // Tekrar: etik, varsayımsal argümanlar, yükümlülük.',
    r: '*', xm: 6,
    s: [
      s('Kad bi svako mislio samo na sebe, ne bi bilo ni porodice ni društva.', 'If everyone thought only of themselves, there would be neither family nor society. // Wenn jeder nur an sich dächte, gäbe es weder Familie noch Gesellschaft. // Herkes sadece kendini düşünse ne aile ne toplum olurdu.', 'Kad bi svako'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Pravo osobe da sama odlučuje o sebi zove se ___.', ['autonomija', 'dužnost', 'dilema'], 0),
      I('sentence_transformation', 'Unfulfilled past obligation: “Trebamo ga pitati.” → … smo ga pitati. // Unerfüllt: // Yerine getirilmemiş:', 'Trebali smo ga pitati.'),
      C('antonym_selection', 'dostojanstvo ↔ ?', ['poniženje', 'poštovanje', 'ponos'], 0, { i: I2.ant }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Šutnja nije isto što i pristanak.', { a: 'Šutnja nije isto što i pristanak.' }),
      C('listen_select', 'What is the speaker’s conclusion? // Was ist das Fazit des Sprechers? // Konuşmacının sonucu ne?', ['each family should talk about it openly // jede Familie sollte offen darüber sprechen // her aile bunu açıkça konuşmalı', 'the state should decide // der Staat sollte entscheiden // devlet karar vermeli', 'it is not important // es ist unwichtig // önemli değil'], 0, { i: LISTEN, a: 'Ovo je izmišljen komentar. Ne mislim da postoji jedan ispravan odgovor. Ali mislim da je red da o tome otvoreno razgovaramo u porodici, dok još imamo vremena.' }),
    ],
  },
};
