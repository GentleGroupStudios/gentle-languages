// B2 c30 Humor – Humour (all jokes, columns and comedians are invented or traditional)
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Humour words: joke, punchline, sarcasm, parody, black humour. // Humorwörter: Witz, Pointe, Sarkasmus, Parodie, schwarzer Humor. // Mizah kelimeleri: fıkra, espri, iğneleme, parodi, kara mizah.',
    r: 'sala ironija duhovit smijesan smijati-se',
    v: [
      n('vic', 'm', 'vicevi', 'joke (story) // der Witz // fıkra'),
      n('poenta', 'f', 'poente', 'punchline|point // die Pointe // espri noktası|asıl nokta'),
      n('sarkazam', 'm', null, 'sarcasm // der Sarkasmus // iğneleme|sarkazm'),
      n('satira', 'f', 'satire', 'satire // die Satire // hiciv'),
      n('parodija', 'f', 'parodije', 'parody // die Parodie // parodi'),
      n('crni humor', 'm', null, 'black humour // der schwarze Humor // kara mizah'),
      n('samoironija', 'f', null, 'self-irony // die Selbstironie // kendiyle dalga geçme'),
      n('fora', 'f', 'fore', 'gag|trick|the funny bit (colloquial) // der Gag|Trick (ugs.) // espri|numara (gündelik)', { reg: 'colloquial' }),
      vb('zezati se', 'zezam se,zezaju se,zezao se', 'to joke around|to kid (colloquial) // herumalbern|veräppeln (ugs.) // şakalaşmak (gündelik)', { reg: 'colloquial' }),
    ],
    s: [
      s('Vic je dobar samo ako poentu ne objašnjavaš.', 'A joke is only good if you don’t explain the punchline. // Ein Witz ist nur gut, wenn man die Pointe nicht erklärt. // Fıkra ancak esprisini açıklamazsan iyidir.', 'poentu'),
      s('Samoironija je, kažu, najzdraviji oblik humora.', 'Self-irony is, they say, the healthiest form of humour. // Selbstironie ist angeblich die gesündeste Form des Humors. // Kendiyle dalga geçmenin, derler, mizahın en sağlıklı biçimi.', 'Samoironija'),
      s('Ne ljuti se, samo se zezam!', 'Don’t be angry, I’m only kidding! // Sei nicht böse, ich mach nur Spaß! // Kızma, sadece şaka yapıyorum!', 'zezam', { reg: 'colloquial' }),
    ],
    xa: 'o0 t1 d2',
    x: [
      M('definition_matching', [['poenta', 'smiješni ili ključni završetak vica'], ['parodija', 'smiješno oponašanje nekog djela ili osobe'], ['samoironija', 'kad se šališ na svoj račun'], ['sarkazam', 'gorka, podrugljiva ironija']], { i: I2.def }),
      K('word_categorization', [['gentle // sanft // yumuşak', ['samoironija', 'šala', 'fora']], ['sharp // scharf // sert', ['sarkazam', 'satira', 'crni humor']]]),
      C('vocabulary_in_context', 'Smijao se svima, a najviše sebi – imao je dara za ___.', ['samoironiju', 'sarkazam', 'parodiju'], 0),
      C('appropriate_response', 'Which word is colloquial? // Welches Wort ist umgangssprachlich? // Hangi kelime gündelik dil?', ['fora', 'satira', 'parodija'], 0),
    ],
  },
  2: {
    i: 'Culture: jokes about Mujo and Haso. // Kultur: Witze über Mujo und Haso. // Kültür: Mujo ile Haso fıkraları.',
    r: 'stereotip',
    v: [
      n('vicevi o Muji i Hasi', 'm', null, 'Mujo and Haso jokes // Mujo-und-Haso-Witze // Mujo ile Haso fıkraları', { n: 'Plural. // Plural. // Çoğul.' }),
      v('na svoj račun', 'phrase', 'at one’s own expense // auf eigene Kosten (Witz) // kendi hesabına (şaka)'),
      v('domišljat', 'adjective', 'resourceful|quick-witted // findig // becerikli|zeki', { f: { f: 'domišljata', n: 'domišljato' } }),
    ],
    c: 'Mujo and Haso are the best-known characters of Bosnian jokes; often they are joined by Fata (usually Mujo’s wife) and Suljo. The jokes are told all over the former Yugoslavia and beyond, and many of them are self-ironic: Bosnians laugh at Bosnians. Mujo and Haso can be naive, lazy or clumsy, but just as often they are surprisingly clever and win with an unexpected answer. Some jokes play with stereotypes, and some old ones would be considered offensive today; many people say a joke works best when it is told by insiders and with affection. Jokes are a living oral tradition – they change with time, and new ones appear about mobile phones, emigration or bureaucracy. (General description – to be checked by a reviewer.) // Mujo und Haso sind die bekanntesten Figuren bosnischer Witze; oft dabei sind Fata (meist Mujos Frau) und Suljo. Die Witze werden im ganzen ehemaligen Jugoslawien erzählt und sind oft selbstironisch. Mujo und Haso sind mal naiv oder ungeschickt, mal überraschend schlau. Manche Witze spielen mit Stereotypen, einige alte gelten heute als verletzend. Witze sind lebendige mündliche Tradition. (Noch zu prüfen.) // Mujo ile Haso Boşnak fıkralarının en bilinen karakterleridir; çoğu zaman yanlarında Fata (genellikle Mujo’nun karısı) ve Suljo da olur. Fıkralar tüm eski Yugoslavya’da ve ötesinde anlatılır, birçoğu kendiyle dalga geçer. Mujo ile Haso kimi zaman saf ya da sakar, kimi zaman şaşırtıcı derecede zekidir. Bazı fıkralar klişelerle oynar, bazı eski fıkralar bugün kırıcı sayılır. Fıkralar yaşayan bir sözlü gelenektir. (Gözden geçirilmelidir.)',
    s: [
      s('U mnogim vicevima Mujo izgleda naivno, ali na kraju je on najdomišljatiji.', 'In many jokes Mujo seems naive, but in the end he is the most resourceful. // In vielen Witzen wirkt Mujo naiv, ist am Ende aber der Findigste. // Birçok fıkrada Mujo saf görünür ama sonunda en becerikli odur.', 'najdomišljatiji'),
      s('Bosanci se u tim vicevima najčešće šale na svoj račun.', 'In these jokes Bosnians mostly joke at their own expense. // In diesen Witzen machen sich Bosnier meist über sich selbst lustig. // Bu fıkralarda Boşnaklar çoğunlukla kendileriyle dalga geçer.', 'na svoj račun'),
    ],
    rd: rd2('Mujo i mobitel', 'story',
      'Ovo je kratka šala u tradiciji viceva o Muji i Hasi, napisana za ovaj kurs.\n\nMujo kupio novi mobitel, najskuplji u gradu. Hvali se Hasi:\n– Vidi, Haso, ovaj mobitel sve zna! Prevodi na dvadeset jezika, mjeri korake, prati vrijeme u Tokiju…\n– A može li zvati? – pita Haso.\n– Može, kako ne bi mogao.\n– E onda zovi Fatu i reci joj da ćeš doći kasno.\nMujo malo razmisli, pa spremi mobitel u džep:\n– Pa nije baš toliko pametan.',
      [['hvaliti se', 'to boast // prahlen // övünmek'], ['spremiti', 'to put away // wegstecken // kaldırmak|koymak'], ['najskuplji', 'most expensive // teuerste // en pahalı']],
      [
        qi('Gdje je poenta vica?', ['Mujo se boji Fate više nego što vjeruje u mobitel', 'mobitel ne radi', 'Haso ne zna šta je mobitel'], 0),
        qt('Mujo na kraju zove Fatu.', 1),
        qm('Čime se Mujo hvali?', ['novim, skupim mobitelom', 'novim autom', 'novim poslom'], 0),
      ]),
    xa: 'r0 t1',
    x: [
      C('true_false', 'According to the note, Mujo and Haso are always stupid. // Laut Text sind Mujo und Haso immer dumm. // Nota göre Mujo ile Haso her zaman aptal.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
      M('word_matching', [['Mujo', 'glavni junak viceva'], ['Fata', 'najčešće Mujina žena'], ['poenta', 'smiješan kraj'], ['samoironija', 'šala na svoj račun']]),
    ],
  },
  3: {
    i: 'Read an invented satirical column about bureaucracy. // Lies eine erfundene satirische Kolumne über Bürokratie. // Bürokrasi hakkında uydurma hicivli bir köşe yazısı okuyun.',
    r: 'kolumna kolumnista salter-b1',
    v: [
      n('ovjera', 'f', 'ovjere', 'certification|stamp of authentication // die Beglaubigung // onay|tasdik'),
      v('preko veze', 'phrase', 'through connections // über Beziehungen|Vitamin B // torpille|tanıdık aracılığıyla', { reg: 'colloquial' }),
      v('satiričan', 'adjective', 'satirical // satirisch // hicivli', { f: { f: 'satirična', n: 'satirično' } }),
    ],
    rd: rd2('Uputstvo za dobijanje potvrde da postojite', 'essay',
      'Ovo je izmišljena satirična kolumna. Sve institucije i propisi u njoj su izmišljeni.\n\nDragi građani, ako ste ikada pomislili da postojite, vrijeme je da to i dokažete. Za to Vam je potrebna Potvrda o postojanju, koja se izdaje radnim danima od 9 do 9 i 15, na šalteru broj 7, koji se nalazi na trećem spratu zgrade bez lifta.\n\nUz zahtjev morate priložiti: ovjerenu kopiju lične karte, ovjerenu kopiju ovjere, izvod iz matične knjige rođenih (ne stariji od šest mjeseci, iako ste Vi, nažalost, stariji), te dokaz da ste platili taksu za dokaz o plaćenoj taksi.\n\nAko na šalteru nema nikoga, to ne znači da šalter ne radi – službenica je samo na pauzi, koja traje od 9 do 9 i 15. Ako dođete drugi dan, ponesite nove kopije, jer su stare u međuvremenu zastarjele.\n\nNeki tvrde da se potvrda može dobiti i brže, „preko veze“. To, naravno, nije istina. Veza se, naime, mora prvo ovjeriti.\n\nNa kraju, kada dobijete potvrdu, čuvajte je dobro. Bez nje, ozbiljno, ne postojite.',
      [['priložiti', 'to attach (documents) // beilegen // eklemek'], ['izvod iz matične knjige rođenih', 'birth certificate extract // die Geburtsurkunde // doğum kaydı örneği'], ['taksa', 'administrative fee // die Gebühr // harç'], ['zastarjeti', 'to become outdated // veralten // geçerliliğini yitirmek'], ['službenica', 'clerk (female) // die Sachbearbeiterin // memure']],
      [
        qi('Šta kritikuje ova kolumna?', ['pretjeranu birokratiju', 'nove tehnologije', 'loše vrijeme'], 0),
        qs('Koliko dugo, prema kolumni, radi šalter?', ['petnaest minuta', 'cijeli dan', 'dva sata'], 0),
        qm('Šta je apsurdno u spisku dokumenata?', ['traži se ovjerena kopija ovjere', 'traži se fotografija', 'traži se pasoš'], 0),
        qt('Kolumna opisuje stvarne propise.', 1),
        qv('Rečenica „Veza se mora prvo ovjeriti“ je …', ['ironična šala o korupciji i birokratiji', 'službeno pravilo', 'savjet advokata'], 0),
      ]),
    x: [
      C('main_idea', 'Which technique does the author mainly use? // Welche Technik nutzt der Autor? // Yazar esas olarak hangi tekniği kullanıyor?', ['exaggeration to the point of absurdity // Übertreibung bis zum Absurden // saçmalık noktasına varan abartı', 'statistics // Statistiken // istatistik', 'interviews // Interviews // röportajlar'], 0),
      O('sentence_ordering', 'Order the steps as in the column. // Ordne wie in der Kolumne. // Köşe yazısındaki sıraya koyun.', 'Dokažite da postojite. || Priložite ovjerene kopije. || Sačekajte da se službenica vrati s pauze. || Dođite ponovo s novim kopijama. || Čuvajte potvrdu.'),
    ],
  },
  4: {
    i: 'Idioms: pala sjekira u med, mlatiti praznu slamu, ni luk jeo ni luk mirisao. // Redewendungen. // Deyimler.',
    v: [
      v('pala sjekira u med', 'phrase', 'to strike lucky|land on one’s feet // Schwein haben // şansı yaver gitmek', { reg: 'informal' }),
      v('mlatiti praznu slamu', 'phrase', 'to talk without substance // leeres Stroh dreschen // boş laf etmek', { reg: 'informal' }),
      v('ni luk jeo ni luk mirisao', 'phrase', 'to play innocent // so tun, als wäre nichts gewesen // hiçbir şeyden haberi yokmuş gibi yapmak', { reg: 'informal' }),
      v('baciti koplje u trnje', 'phrase', 'to give up // die Flinte ins Korn werfen // pes etmek', { reg: 'informal' }),
      v('ići niz dlaku', 'phrase', 'to flatter|go along with someone // nach dem Mund reden // birinin suyuna gitmek', { reg: 'informal' }),
    ],
    s: [
      s('Dobio je stan u centru za sitne pare – pala mu sjekira u med.', 'He got a flat in the centre for peanuts – he really landed on his feet. // Er bekam eine Wohnung im Zentrum für ein Butterbrot – Schwein gehabt. // Merkezde bir daireyi üç kuruşa aldı – şansı yaver gitti.', 'pala mu sjekira u med', { reg: 'informal' }),
      s('Sastanak je trajao tri sata, a mlatili smo praznu slamu.', 'The meeting lasted three hours and we just talked hot air. // Die Sitzung dauerte drei Stunden, und wir droschen leeres Stroh. // Toplantı üç saat sürdü ve boş laf ettik.', 'mlatili smo praznu slamu', { reg: 'informal' }),
      s('Razbio je vazu, a sad sjedi kao da ni luk jeo ni luk mirisao.', 'He broke the vase, and now he sits there as if butter wouldn’t melt in his mouth. // Er hat die Vase zerbrochen und tut jetzt, als wäre nichts gewesen. // Vazoyu kırdı, şimdi de hiçbir şeyden haberi yokmuş gibi oturuyor.', 'ni luk jeo ni luk mirisao', { reg: 'informal' }),
    ],
    g: gn('bs-g-idioms-intro', 'Idioms are fixed: you can change the tense and person (Pala mu je / pala joj je sjekira u med), but not the nouns (*pala sjekira u šećer). Many come from rural life (slama, luk, med, trnje). Use them in informal speech; in formal texts replace them (baciti koplje u trnje → odustati). When translating, look for an equivalent idiom, not a word-for-word translation: pala mu sjekira u med ≈ he struck lucky / er hat Schwein gehabt. // Redewendungen sind fest: Zeit und Person ändern, Substantive nicht. Informell verwenden; beim Übersetzen Entsprechung suchen. // Deyimler kalıplaşmıştır: zaman ve kişi değişir, isimler değişmez. Gündelik dilde kullanın; çevirirken karşılık arayın.',
      [['Nemoj baciti koplje u trnje nakon prvog neuspjeha.', 'Don’t give up after the first failure. // Wirf nach dem ersten Misserfolg nicht die Flinte ins Korn. // İlk başarısızlıktan sonra pes etme.']]),
    xa: 'o0 t1 d2',
    x: [
      M('word_matching', [['pala sjekira u med', 'imati veliku sreću'], ['mlatiti praznu slamu', 'pričati bez smisla'], ['baciti koplje u trnje', 'odustati'], ['ni luk jeo ni luk mirisao', 'praviti se nevin']]),
      I('sentence_transformation', 'Formal: “Nakon dvije godine bacio je koplje u trnje.” → Nakon dvije godine … // Formell: // Resmî:', 'Nakon dvije godine odustao je.|Nakon dvije godine je odustao.'),
      C('correct_sentence_selection', 'Which version of the idiom is correct? // Welche Version ist korrekt? // Deyimin hangi biçimi doğru?', ['Pala joj je sjekira u med.', 'Pala joj je sjekira u šećer.', 'Pala joj je sjekira u mlijeko.'], 0),
      C('vocabulary_in_context', 'Političari su opet satima ___ – niko nije rekao ništa konkretno.', ['mlatili praznu slamu', 'pala sjekira u med', 'bacili koplje u trnje'], 0),
    ],
  },
  5: {
    i: 'Listen to an excerpt from an invented stand-up routine. // Hör einen Ausschnitt aus einem erfundenen Stand-up. // Uydurma bir stand-up gösterisinden bir parça dinleyin.',
    r: 'publika aplauz',
    v: [
      n('komičar', 'm', 'komičari', 'comedian // der Komiker // komedyen', { n: 'Feminine: komičarka. // Weiblich: komičarka. // Dişil: komičarka.' }),
      n('stand-up', 'm', null, 'stand-up comedy // die Stand-up-Comedy // stand-up'),
      v('pasti na glavu', 'phrase', 'to fall flat (joke) // nicht zünden // tutmamak (espri)', { reg: 'colloquial' }),
    ],
    s: [
      s('Komičarka je pričala o svojoj porodici, a publika je plakala od smijeha.', 'The comedian talked about her family, and the audience cried with laughter. // Die Komikerin erzählte von ihrer Familie, das Publikum weinte vor Lachen. // Komedyen ailesini anlattı, seyirciler gülmekten ağladı.', 'Komičarka'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What is the comedian joking about? // Worüber macht die Komikerin Witze? // Komedyen ne hakkında espri yapıyor?', ['her mother’s endless questions about marriage // die endlosen Fragen ihrer Mutter zur Heirat // annesinin bitmeyen evlilik soruları', 'politicians // Politiker // politikacılar', 'the weather // das Wetter // hava durumu'], 0, { i: LISTEN, a: 'Ovo je izmišljen stand-up nastup. Imam trideset godina i doktorat iz fizike. Moja mama je ponosna, naravno. Kad me predstavlja komšinicama, kaže: „Ovo je moja kćerka, doktorica nauka… još nije udata.“ Kao da je doktorat samo nešto čime ubijam vrijeme dok ne nađem muža. Prošle sedmice sam joj rekla da sam dobila posao u CERN-u. Pitala me: „A ima li tamo neki fin momak?“ Ja kažem: „Mama, tamo traže čestice.“ Ona kaže: „Pa dobro, nek bude i Čestić, samo da je naš.“' }),
      C('speaker_intention', 'What makes the last line funny? // Was macht die letzte Zeile witzig? // Son cümleyi komik yapan ne?', ['a pun: the mother hears “čestice” (particles) as a surname // ein Wortspiel: die Mutter hört „čestice“ als Nachnamen // kelime oyunu: anne “čestice”yi (parçacıklar) soyadı sanıyor', 'the mother speaks English // die Mutter spricht Englisch // anne İngilizce konuşuyor', 'the daughter loses her job // die Tochter verliert den Job // kız işini kaybediyor'], 0, { a: 'Ja kažem: „Mama, tamo traže čestice.“ Ona kaže: „Pa dobro, nek bude i Čestić, samo da je naš.“' }),
      C('speaker_intention', 'What is the tone of the routine? // Welcher Ton? // Gösterinin tonu ne?', ['affectionate self-irony // liebevolle Selbstironie // sevecen kendiyle dalga geçme', 'aggressive anger // aggressive Wut // saldırgan öfke', 'sadness // Traurigkeit // hüzün'], 0, { a: 'Moja mama je ponosna, naravno.' }),
      I('listen_type', I2.listen, 'Ovo je moja kćerka, doktorica nauka, još nije udata.', { a: 'Ovo je moja kćerka, doktorica nauka, još nije udata.' }),
    ],
  },
  6: {
    i: 'Getting the joke: when humour gets lost between languages. // Den Witz verstehen. // Fıkrayı anlamak.',
    r: 'kontati uvrijediti',
    v: [
      v('kontaš?', 'phrase', 'get it? (colloquial) // kapierst du? // anladın mı? (gündelik)', { reg: 'colloquial' }),
      v('ne kontam foru', 'phrase', 'I don’t get the joke // ich kapier den Witz nicht // espriyi anlamadım', { reg: 'colloquial' }),
      v('izgubiti se u prevodu', 'phrase', 'to get lost in translation // in der Übersetzung verloren gehen // çeviride kaybolmak'),
    ],
    d: dl('Kontaš? // Kapierst du? // Anladın mı?', 'Elvir tells Hannah, a German colleague, a joke. // Elvir erzählt Hannah einen Witz. // Elvir, Alman iş arkadaşı Hannah’ya bir fıkra anlatıyor.', [
      ['Elvir', 'Pitaju Muju: „Mujo, šta je to: ima glavu, a nema mozga?“ Kaže Mujo: „Šibica.“ – „A šta ima mozak, a nema glave?“ – „Haso!“', '“Mujo, what has a head but no brain?” – “A match.” – “And what has a brain but no head?” – “Haso!” // „Was hat einen Kopf, aber kein Gehirn?“ – „Ein Streichholz.“ – „Und was hat ein Gehirn, aber keinen Kopf?“ – „Haso!“ // “Kafası var ama beyni yok, nedir?” – “Kibrit.” – “Beyni var ama kafası yok?” – “Haso!”'],
      ['Hannah', 'Hm… Izvini, ne kontam foru. Haso nema glave?', 'Hm… Sorry, I don’t get the joke. Haso has no head? // Hm… Sorry, ich kapier’s nicht. Haso hat keinen Kopf? // Hım… Pardon, espriyi anlamadım. Haso’nun kafası yok mu?'],
      ['Elvir', 'Pa „nema glave“ znači i da nije razuman, da radi bez razmišljanja. Mujo se, kao, šali s Hasom.', 'Well, “has no head” also means he isn’t sensible, he acts without thinking. Mujo is kind of teasing Haso. // „Keinen Kopf haben“ heißt auch unvernünftig sein. Mujo zieht Haso auf. // “Kafası yok” aynı zamanda mantıksız, düşünmeden hareket eden demek. Mujo, Haso’ya takılıyor.'],
      ['Hannah', 'Aha! Kod nas bi se reklo „kopflos“. Ali kad moraš objasniti vic, onda je već izgubljen.', 'Aha! We’d say “kopflos”. But when you have to explain a joke, it’s already lost. // Aha! Bei uns sagt man „kopflos“. Aber wenn man einen Witz erklären muss, ist er schon verloren. // Haa! Bizde “kopflos” denir. Ama bir fıkrayı açıklamak zorunda kalırsan zaten kaybolmuştur.'],
      ['Elvir', 'Tačno. Igra riječi se uvijek izgubi u prevodu. Ajde ti meni ispričaj neki njemački vic.', 'Exactly. Wordplay always gets lost in translation. Come on, you tell me a German joke. // Genau. Wortspiele gehen beim Übersetzen immer verloren. Erzähl du mir einen deutschen Witz. // Aynen. Kelime oyunu çeviride hep kaybolur. Hadi sen bana bir Alman fıkrası anlat.'],
      ['Hannah', 'Dobro, ali upozoravam – njemački humor ima lošu reputaciju. Što je, naravno, samo stereotip.', 'OK, but I warn you – German humour has a bad reputation. Which is, of course, just a stereotype. // Gut, aber Achtung – deutscher Humor hat einen schlechten Ruf. Was natürlich nur ein Stereotyp ist. // Peki, ama uyarıyorum – Alman mizahının ünü kötüdür. Ki bu tabii sadece bir klişe.'],
    ]),
    x: [
      C('dialogue_comprehension', 'Why didn’t Hannah get the joke at first? // Warum verstand Hannah den Witz zuerst nicht? // Hannah fıkrayı neden önce anlamadı?', ['she didn’t know the figurative meaning of “nema glave” // sie kannte die übertragene Bedeutung nicht // “nema glave”nin mecaz anlamını bilmiyordu', 'Elvir spoke too fast // Elvir sprach zu schnell // Elvir çok hızlı konuştu', 'she doesn’t like jokes // sie mag keine Witze // fıkra sevmiyor'], 0),
      C('dialogue_comprehension', 'How does Hannah use self-irony? // Wie nutzt Hannah Selbstironie? // Hannah kendiyle nasıl dalga geçiyor?', ['she jokes about the reputation of German humour // sie scherzt über den Ruf des deutschen Humors // Alman mizahının ünü hakkında şaka yapıyor', 'she criticises Elvir // sie kritisiert Elvir // Elvir’i eleştiriyor', 'she refuses to tell a joke // sie verweigert einen Witz // fıkra anlatmayı reddediyor'], 0),
      C('appropriate_response', 'You don’t understand a joke at a party. A natural reaction: // Du verstehst einen Witz nicht. // Bir partide bir fıkrayı anlamadınız.', ['Izvini, ne kontam foru – objasni mi poslije.', 'To nije smiješno.', 'Vaš vic je neprimjeren.'], 0),
    ],
  },
  7: {
    i: 'Wordplay and double meaning. // Wortspiel und Doppeldeutigkeit. // Kelime oyunu ve çift anlam.',
    v: [
      n('igra riječi', 'f', 'igre riječi', 'pun|wordplay // das Wortspiel // kelime oyunu'),
      v('dvosmislen', 'adjective', 'ambiguous|double-meaning // doppeldeutig // çift anlamlı', { f: { f: 'dvosmislena', n: 'dvosmisleno' } }),
      n('preneseno značenje', 'n', null, 'figurative meaning // die übertragene Bedeutung // mecaz anlam'),
      v('doslovno značenje', 'phrase', 'literal meaning // die wörtliche Bedeutung // gerçek anlam'),
    ],
    s: [
      s('Naslov je namjerno dvosmislen: „Vlada pala na ispitu“.', 'The headline is deliberately ambiguous: “Government falls at the exam”. // Die Schlagzeile ist absichtlich doppeldeutig. // Başlık bilerek çift anlamlı: “Hükümet sınavda düştü/çaktı”.', 'dvosmislen'),
      s('Vic radi samo ako slušalac odjednom shvati i doslovno i preneseno značenje.', 'The joke only works if the listener suddenly grasps both the literal and the figurative meaning. // Der Witz funktioniert nur, wenn der Hörer beide Bedeutungen plötzlich erfasst. // Fıkra ancak dinleyen birden hem gerçek hem mecaz anlamı kavrarsa işe yarar.', 'preneseno značenje'),
    ],
    g: gn('bs-g-wordplay', 'Bosnian wordplay often uses: (1) idioms taken literally (nema glave – a match vs. a thoughtless person); (2) homonyms and polysemy (pasti: fall / fail an exam / a government falls; grad: city / hail); (3) similar-sounding words and names (čestice – Čestić); (4) register clash (bureaucratic language for trivial things). To explain a joke in Bosnian: Igra riječi je u tome što … ima dva značenja: doslovno … i preneseno … // Wortspiele: Redewendungen wörtlich, Homonyme (pasti, grad), ähnlich klingende Wörter, Registerbruch. Erklären: Igra riječi je u tome što … // Kelime oyunları: deyimlerin gerçek anlamı, sesteş kelimeler (pasti, grad), benzer sesler, üslup çatışması. Açıklama: Igra riječi je u tome što …',
      [['Igra riječi je u tome što „pasti“ znači i „srušiti se“ i „ne položiti“.', 'The pun is that “pasti” means both “to fall down” and “to fail (an exam)”. // Das Wortspiel: „pasti“ heißt „hinfallen“ und „durchfallen“. // Kelime oyunu şu: “pasti” hem “düşmek” hem “sınavdan kalmak” demek.']]),
    xa: 'o0 t1',
    x: [
      C('mc_comprehension', 'Which word is the pun in: “Student je pao – i sa stolice i na ispitu.”? // Welches Wort ist das Wortspiel? // Kelime oyunu hangi kelimede?', ['pao', 'student', 'stolice'], 0),
      C('mc_comprehension', 'Ode Mujo u vodu – i plan mu ode u vodu. Igra riječi je u tome što „otići u vodu“ znači …', ['i doslovno ući u vodu i propasti', 'samo plivati', 'samo putovati na more'], 0),
      K('word_categorization', [['literal // wörtlich // gerçek', ['Pao je sa stolice.', 'Pada grad.']], ['figurative // übertragen // mecaz', ['Pao je na ispitu.', 'Pala je vlada.']]]),
      C('true_false', 'Wordplay usually translates easily into other languages. // Wortspiele lassen sich leicht übersetzen. // Kelime oyunları kolayca çevrilir.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  8: {
    i: 'Write a short satire. // Schreib eine kurze Satire. // Kısa bir hiciv yazın.',
    v: [
      v('ozbiljno govoreći', 'phrase', 'seriously speaking // im Ernst // ciddi konuşursak'),
      v('nije za ozbiljno', 'phrase', 'not to be taken seriously // nicht ernst gemeint // ciddiye alınmamalı'),
    ],
    s: [
      s('Tekst nije za ozbiljno, ali problem o kojem govori jeste.', 'The text isn’t meant seriously, but the problem it deals with is. // Der Text ist nicht ernst gemeint, das Problem aber schon. // Metin ciddiye alınmamalı ama anlattığı sorun ciddi.', 'nije za ozbiljno'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write a short satirical text (150–200 words) about an everyday annoyance (queues, constant notifications, meetings that could have been an e-mail, parking …). Use exaggeration, irony, one idiom and one play on words. Mark it as satire. Target situations, not groups of people. // Schreib eine kurze Satire (150–200 Wörter). // Kısa bir hiciv yazın (150–200 kelime).', 150, 200,
        'Satira: Sastanak koji je mogao biti mejl\n\nDragi kolege, pozivamo Vas na sastanak o tome kada ćemo održati sastanak o planiranju sastanaka. Sastanak počinje u devet, ali, kao i uvijek, počet ćemo u devet i dvadeset, kada se svi okupe i nađu punjač.\n\nNa dnevnom redu su tri tačke: prvo, pozdrav; drugo, objašnjenje zašto prezentacija ne radi; treće, zaključak da ćemo se ponovo sastati. Molimo Vas da ne postavljate pitanja, jer bi to moglo dovesti do odgovora, a odgovori do novih sastanaka.\n\nOzbiljno govoreći, sastanci su korisni – ponekad. Nakon dva sata mlaćenja prazne slame, osjećamo da smo puno radili, iako nismo uradili ništa. To je, kažu, najefikasniji način da se umorimo bez ikakvog rezultata.\n\nZato predlažemo revolucionarnu ideju: mejl. Pročitate ga za minutu, a slobodno vrijeme iskoristite za – novi sastanak.\n\nOvaj tekst nije za ozbiljno. Sastanak o njemu, nažalost, jeste.',
        ck2('Exaggeration and irony; one idiom; one pun. // Übertreibung, Ironie, Redewendung, Wortspiel. // Abartı, ironi, deyim, kelime oyunu.', 'Marked as satire; targets a situation, not people. // Als Satire markiert; zielt auf Situationen, nicht Menschen. // Hiciv olarak işaretli; kişileri değil durumu hedefliyor.', 'len'), { rubric: ['task', 'vocabulary', 'coherence', 'grammar'] }),
      C('appropriate_response', 'Which target is most appropriate for satire in this course? // Welches Ziel passt für Satire? // Bu kursta hiciv için en uygun hedef hangisi?', ['beskrajni redovi na šalterima', 'ljudi iz jednog grada', 'osobe s invaliditetom'], 0),
    ],
  },
  9: {
    i: 'Tell a joke: timing, pause, punchline. // Einen Witz erzählen. // Bir fıkra anlatmak.',
    v: [
      v('znaš onaj vic', 'phrase', 'do you know the one about // kennst du den // şu fıkrayı biliyor musun'),
      v('upropastiti vic', 'phrase', 'to ruin a joke // einen Witz versauen // fıkrayı mahvetmek'),
    ],
    s: [
      s('Znaš onaj vic kad Mujo prvi put ide avionom?', 'Do you know the one where Mujo flies for the first time? // Kennst du den, wo Mujo zum ersten Mal fliegt? // Mujo’nun ilk kez uçağa bindiği fıkrayı biliyor musun?', 'Znaš onaj vic'),
    ],
    xa: 'r0 t0',
    x: [
      P('presentation', { q: 'Tell a short joke in Bosnian (a traditional one, one from your own culture, or the one from lesson 2) in 1 minute. Use the present or perfect for the story, a pause before the punchline, and, if necessary, explain afterwards what the wordplay is. Avoid jokes that target groups of people. // Erzähle einen kurzen Witz (1 Minute). // Kısa bir fıkra anlatın (1 dakika).', m: 'Znaš onaj vic kad Mujo prvi put ide na more? Dođe Mujo na plažu, gleda u more pola sata i ne mrda. Pita ga Haso: „Šta je bilo, Mujo, što ne ulaziš?“ A Mujo kaže: „Čekam da prođe ova velika voda, pa ću onda.“ Eto – Mujo misli da je more samo poplava koja će proći. Možda nije najbolji vic na svijetu, ali moj djed ga je pričao svako ljeto.' }, { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
      C('appropriate_response', 'Your joke fell flat. A good-humoured reaction: // Dein Witz zündet nicht. // Fıkranız tutmadı.', ['Dobro, ovaj je pao na glavu – idemo dalje!', 'Vi nemate smisla za humor.', 'Neću više ništa pričati.'], 0),
    ],
  },
  10: {
    i: 'Review: humour vocabulary, idioms, wordplay. // Wiederholung: Humor, Redewendungen, Wortspiele. // Tekrar: mizah, deyimler, kelime oyunları.',
    r: '*', xm: 6,
    s: [
      s('Najbolji humor je onaj koji nikoga ne ponižava.', 'The best humour is the kind that humiliates nobody. // Der beste Humor erniedrigt niemanden. // En iyi mizah kimseyi aşağılamayandır.', 'humor'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Smiješni završetak vica zove se ___.', ['poenta', 'satira', 'fora'], 0),
      M('word_matching', [['baciti koplje u trnje', 'odustati'], ['pala sjekira u med', 'imati sreće'], ['mlatiti praznu slamu', 'pričati bez smisla'], ['kontaš?', 'razumiješ?']]),
      C('synonym_selection', 'zezati se = ?', ['šaliti se', 'ljutiti se', 'žaliti se'], 0, { i: I2.syn }),
      I('dictation', 'Write what you hear. // Schreib, was du hörst. // Duyduğunuzu yazın.', 'Kad moraš objasniti vic, onda je već izgubljen.', { a: 'Kad moraš objasniti vic, onda je već izgubljen.' }),
      C('listen_select', 'What is the event? // Was für eine Veranstaltung? // Etkinlik ne?', ['an open-mic comedy night // ein offener Comedy-Abend // açık mikrofon komedi gecesi', 'a poetry reading // eine Lesung // şiir okuması', 'a concert // ein Konzert // konser'], 0, { i: LISTEN, a: 'Ovo je izmišljena najava. U petak u osam: veče stand-up komedije s otvorenim mikrofonom. Prijavite se ako imate pet minuta materijala – i hrabrosti.' }),
    ],
  },
};
