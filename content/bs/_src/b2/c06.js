// B2 c06 Medijski prostor – The media landscape
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, WHICH, LISTEN, RESP, rd2, qt, qm, qi, qs, qv, I2, FIC, SUMM, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Journalism: sources, censorship, disinformation, credibility. // Journalismus: Quellen, Zensur, Desinformation, Glaubwürdigkeit. // Gazetecilik: kaynaklar, sansür, dezenformasyon, güvenilirlik.',
    r: 'urednik naslov medijska-pismenost objektivan',
    v: [
      n('sloboda medija', 'f', null, 'media freedom // die Medienfreiheit // medya özgürlüğü'),
      n('cenzura', 'f', null, 'censorship // die Zensur // sansür'),
      n('autocenzura', 'f', null, 'self-censorship // die Selbstzensur // öz sansür'),
      n('dezinformacija', 'f', 'dezinformacije', 'disinformation // die Desinformation // dezenformasyon'),
      v('lažne vijesti', 'phrase', 'fake news // Falschmeldungen|Fake News // sahte haberler'),
      v('vjerodostojan', 'adjective', 'credible|trustworthy // glaubwürdig // güvenilir|inandırıcı', { f: { f: 'vjerodostojna', n: 'vjerodostojno' } }),
      n('izvor informacija', 'm', 'izvori informacija', 'source (of information) // die Quelle // haber kaynağı'),
      vb('izvještavati', 'izvještavam,izvještavaju,izvještavao', 'to report (on) // berichten // haber vermek|bildirmek'),
      n('gledanost', 'f', null, 'ratings|viewing figures // die Einschaltquote // izlenme oranı|reyting'),
      n('oglašivač', 'm', 'oglašivači', 'advertiser // der Werbekunde|der Inserent // reklam veren'),
    ],
    s: [
      s('Novinar mora zaštititi izvor informacija, čak i pred sudom.', 'A journalist must protect the source, even in court. // Ein Journalist muss die Quelle schützen, sogar vor Gericht. // Gazeteci, mahkemede bile haber kaynağını korumalıdır.', 'izvor informacija'),
      s('Autocenzura je ponekad opasnija od cenzure, jer se ne vidi.', 'Self-censorship is sometimes more dangerous than censorship, because it can’t be seen. // Selbstzensur ist manchmal gefährlicher als Zensur, weil man sie nicht sieht. // Öz sansür bazen sansürden daha tehlikelidir, çünkü görünmez.', 'Autocenzura'),
      s('Mediji koji zavise od oglašivača teško izvještavaju kritički o njima.', 'Media that depend on advertisers find it hard to report critically on them. // Medien, die von Werbekunden abhängen, berichten schwer kritisch über sie. // Reklam verenlere bağımlı medya onlar hakkında eleştirel haber yapmakta zorlanır.', 'oglašivača'),
    ],
    xa: 'o1 t0',
    x: [
      M('word_matching', [['cenzura', 'censorship // Zensur // sansür'], ['dezinformacija', 'disinformation // Desinformation // dezenformasyon'], ['gledanost', 'ratings // Einschaltquote // izlenme oranı'], ['oglašivač', 'advertiser // Werbekunde // reklam veren']]),
      C('synonym_selection', 'vjerodostojan', ['pouzdan', 'pristrasan', 'senzacionalan'], 0, { i: I2.syn }),
      K('word_categorization', [['threats to good journalism // Gefahren für guten Journalismus // iyi gazeteciliğe tehditler', ['cenzura', 'autocenzura', 'lažne vijesti', 'pritisak oglašivača']], ['good practice // gute Praxis // iyi uygulama', ['provjera izvora', 'zaštita izvora', 'odvajanje vijesti od komentara', 'ispravka greške']]]),
    ],
  },
  2: {
    i: 'Read an editorial about a local newspaper. The paper and the author are invented. // Lies einen Leitartikel über eine Lokalzeitung. Zeitung und Autorin sind erfunden. // Yerel bir gazete hakkında bir başyazı okuyun. Gazete ve yazar uydurmadır.',
    v: [
      n('uvodnik', 'm', 'uvodnici', 'editorial // der Leitartikel // başyazı'),
      n('tiraž', 'm', 'tiraži', 'circulation (of a newspaper) // die Auflage // tiraj'),
      n('klikbejt', 'm', null, 'clickbait // der Clickbait|der Klickköder // tık tuzağı', { reg: 'informal' }),
    ],
    rd: rd2('Zašto još štampamo novine', 'essay',
      `${FIC} „Glas Doline“ i njegova urednica su izmišljeni.\n\nPrije dvadeset godina „Glas Doline“ izlazio je svake sedmice u tiražu od nekoliko hiljada primjeraka. Danas štampamo mnogo manje, a čitalaca na internetu imamo više nego ikad. Logično pitanje, koje nam čitaoci često postavljaju, glasi: zašto uopće još štampamo novine?\n\nOdgovor nije nostalgija. Odgovor je povjerenje. Na portalu, gdje se vijest takmiči s hiljadu drugih, lako je podleći iskušenju klikbejta: naslov obeća skandal, tekst ponudi malo. Mi smo se tome, priznajemo, ponekad i sami prepustili. Štampano izdanje nas, međutim, disciplinuje. Ono što jednom odštampamo ne možemo tiho izbrisati; ako pogriješimo, ispravku moramo objaviti crno na bijelo, na istom mjestu.\n\nLokalne novine imaju i drugu ulogu. Niko drugi neće pratiti sjednicu općinskog vijeća do ponoći, niti pitati zašto most kod škole već treću godinu nije popravljen. Velike medijske kuće za to nemaju ni ljudi ni interesa. Kad lokalni mediji nestanu, ne nestaje samo jedna firma – nestaju oči i uši zajednice.\n\nZato i dalje štampamo. Ne zato što je papir bolji od ekrana, nego zato što vjerujemo da sporost, provjera i odgovornost još nešto vrijede.\n\nUrednica`,
      [['podleći iskušenju', 'to give in to temptation // der Versuchung erliegen // ayartmaya yenik düşmek'], ['prepustiti se', 'to give oneself over to // sich hingeben|nachgeben // kendini kaptırmak'], ['crno na bijelo', 'in black and white // schwarz auf weiß // kara üzerine beyaz|yazılı olarak'], ['sjednica', 'session|meeting (of a council) // die Sitzung // oturum'], ['odgovornost', 'responsibility|accountability // die Verantwortung // sorumluluk']],
      [
        qi('Šta je glavni argument urednice za štampano izdanje?', ['Štampa disciplinuje medij i čuva povjerenje čitalaca.', 'Papir je jeftiniji od interneta.', 'Mladi više vole novine od portala.'], 0),
        qs('Šta se, prema tekstu, događa kad novine pogriješe?', ['Moraju objaviti ispravku na istom mjestu.', 'Tekst se tiho izbriše.', 'Urednica daje ostavku.'], 0),
        qm('Zašto su lokalni mediji važni?', ['Prate teme za koje velike medijske kuće nemaju interesa.', 'Imaju najveću gledanost.', 'Plaćaju najveće poreze.'], 0),
        qt('Urednica tvrdi da njene novine nikad nisu koristile klikbejt.', 1, 'She admits they sometimes did. // Sie gibt zu, dass sie es manchmal taten. // Bazen kullandıklarını kabul ediyor.'),
        qv('„Oči i uši zajednice“ znači da lokalni mediji …', ['prate i prenose šta se događa u zajednici', 'liječe građane', 'snimaju filmove'], 0),
      ]),
    x: [
      C('contextual_vocabulary', '„Podleći iskušenju klikbejta“ – šta to znači?', ['koristiti senzacionalne naslove radi klikova', 'odbiti pisati na internetu', 'kupiti novi portal'], 0),
      W('summarization', SUMM + ' (60–80 words / Wörter / kelime)', 60, 80, 'U uvodniku izmišljenih lokalnih novina urednica objašnjava zašto i dalje štampaju papirno izdanje, iako imaju više čitalaca na internetu. Glavni razlog je povjerenje: odštampani tekst se ne može tiho izbrisati, pa redakcija mora biti pažljivija i javno ispravljati greške. Osim toga, lokalni mediji prate teme koje velike kuće zanemaruju. Kad oni nestanu, zajednica gubi „oči i uši“.', ck2('Main idea and two reasons. // Hauptidee und zwei Gründe. // Ana fikir ve iki gerekçe.', 'len'), { rubric: ['task', 'coherence', 'grammar'] }),
    ],
  },
  3: {
    i: 'Emphasis through word order: Njega sam vidio, a ne nju. // Hervorhebung durch Wortstellung. // Söz dizimiyle vurgu.',
    r: 'bas',
    v: [
      v('upravo', 'adverb', 'precisely|exactly (emphasis); just now // genau|gerade // tam olarak; az önce', { id: 'upravo-b2' }),
      v('čak', 'particle', 'even // sogar // hatta|bile', { id: 'cak-b2' }),
    ],
    s: [
      s('Njega sam vidio na snimku, a ne njegovog brata.', 'It was him I saw in the footage, not his brother. // Ihn habe ich auf der Aufnahme gesehen, nicht seinen Bruder. // Kayıtta gördüğüm oydu, kardeşi değil.', 'Njega'),
      s('Upravo o tome novine nisu ništa pisale.', 'That is exactly what the newspapers wrote nothing about. // Genau darüber haben die Zeitungen nichts geschrieben. // Gazeteler tam da bu konuda hiçbir şey yazmadı.', 'Upravo'),
      s('Baš danas, kad imamo gosta u studiju, nestala je struja.', 'Today of all days, when we have a guest in the studio, the power went out. // Ausgerechnet heute, wo wir einen Gast im Studio haben, fiel der Strom aus. // Tam da bugün, stüdyoda konuğumuz varken elektrik kesildi.', 'Baš danas'),
    ],
    g: gn('bs-g-word-order-emphasis', 'Bosnian word order is flexible: the most important (new or contrasted) information usually comes at the end of the sentence, or – for strong contrast – at the very beginning. Full (stressed) pronouns replace clitics when you contrast: Vidio sam ga (neutral) → Njega sam vidio, a ne nju. Particles add emphasis: upravo, baš (exactly, of all things), čak (even), i (too, also), tek (only, not until). Clitics (sam, ga, se, je …) still stand in second position: Njega SAM vidio. // Die Wortstellung ist frei: Neue/kontrastierte Information steht meist am Ende oder – bei starkem Kontrast – ganz vorn. Für Kontrast betonte Pronomen statt Klitika: Njega sam vidio, a ne nju. Partikeln: upravo, baš, čak, i, tek. Klitika bleiben an zweiter Stelle. // Söz dizimi esnektir: yeni ya da karşıtlanan bilgi genellikle sonda ya da – güçlü karşıtlıkta – en başta durur. Karşıtlık için klitik yerine vurgulu zamir: Njega sam vidio, a ne nju. Vurgu edatları: upravo, baš, čak, i, tek. Klitikler yine ikinci sırada.',
      [['Tek sutra ćemo znati rezultate izbora.', 'We won’t know the election results until tomorrow. // Erst morgen werden wir die Wahlergebnisse kennen. // Seçim sonuçlarını ancak yarın öğreneceğiz.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Stress the contrast: “Vidjela sam je, a ne njega.” → begin with the full pronoun // Kontrast betonen: mit betontem Pronomen beginnen // Karşıtlığı vurgulayın: vurgulu zamirle başlayın', 'Nju sam vidjela, a ne njega.'),
      C('correct_sentence_selection', 'Which sentence stresses “TODAY of all days”? // Welcher Satz betont „ausgerechnet heute“? // Hangi cümle “tam da bugün”ü vurguluyor?', ['Baš danas se pokvario kompjuter.', 'Kompjuter se pokvario danas.', 'Danas je kompjuter.'], 0),
      O('word_ordering', 'Order to stress “even the editor”: // Ordne so, dass „sogar die Redakteurin“ betont wird: // “editör bile”yi vurgulayacak şekilde sıralayın:', 'Čak se i urednica složila s nama.'),
      C('correct_sentence_selection', 'Where must the clitic “sam” go? // Wo muss das Klitikon „sam“ stehen? // “sam” klitiği nereye gelmeli?', ['Njega sam pitao, a ne tebe.', 'Njega pitao sam, a ne tebe.', 'Sam njega pitao, a ne tebe.'], 0),
    ],
  },
  4: {
    i: 'Listen to a radio interview with a media researcher. The researcher is invented. // Hör ein Radiointerview mit einer Medienforscherin. Sie ist erfunden. // Bir medya araştırmacısıyla radyo röportajı dinleyin. Araştırmacı uydurmadır.',
    r: 'dijeliti',
    v: [
      n('provjera činjenica', 'f', null, 'fact-checking // der Faktencheck // doğruluk kontrolü'),
    ],
    s: [
      s('Prije nego što podijelite vijest, provjerite ko ju je objavio.', 'Before you share a news item, check who published it. // Bevor Sie eine Nachricht teilen, prüfen Sie, wer sie veröffentlicht hat. // Bir haberi paylaşmadan önce onu kimin yayımladığını kontrol edin.', 'podijelite'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What does the researcher recommend first? // Was empfiehlt die Forscherin zuerst? // Araştırmacı ilk olarak ne öneriyor?', ['to stop for a moment before sharing // vor dem Teilen kurz innehalten // paylaşmadan önce bir an durmak', 'to stop reading news // keine Nachrichten mehr lesen // haber okumayı bırakmak', 'to trust only television // nur dem Fernsehen vertrauen // sadece televizyona güvenmek'], 0, { i: LISTEN, a: 'Voditelj: U studiju je doktorica Nermina Kadić, istraživačica medija – izmišljena gošća naše emisije. Doktorice, kako da prepoznamo lažnu vijest? – Gošća: Prvo pravilo je jednostavno: stanite. Lažne vijesti su napravljene da izazovu bijes ili strah, a ljudi u bijesu dijele bez razmišljanja. Drugo, pogledajte ko je objavio vijest i da li je imenovan autor. Treće, provjerite da li o tome pišu i drugi, ozbiljni mediji. Ako baš niko drugi ne piše o „skandalu“, budite oprezni. – Voditelj: A fotografije? – Gošća: Fotografija može biti stvarna, a kontekst lažan. Stara slika iz druge zemlje često se objavljuje kao da je jučerašnja.' }),
      O('sentence_ordering', 'Put the researcher’s tips in order. // Ordne die Tipps der Forscherin. // Araştırmacının önerilerini sıralayın.', 'Stanite prije nego što podijelite. || Provjerite ko je objavio vijest. || Provjerite pišu li o tome i drugi mediji. || Pazite na stare fotografije u novom kontekstu.', { a: 'Prvo, stanite. Drugo, pogledajte ko je objavio vijest. Treće, provjerite pišu li o tome i drugi mediji. I pazite na fotografije: stara slika često se objavljuje kao nova.' }),
      C('speaker_intention', 'Why does the researcher mention anger and fear? // Warum erwähnt die Forscherin Wut und Angst? // Araştırmacı neden öfke ve korkudan söz ediyor?', ['People share without thinking when they are emotional. // Emotionale Menschen teilen ohne nachzudenken. // İnsanlar duygusalken düşünmeden paylaşır.', 'She is angry herself. // Sie ist selbst wütend. // Kendisi öfkeli.', 'Fear is good for ratings. // Angst ist gut für die Quote. // Korku reyting için iyidir.'], 0, { a: 'Lažne vijesti su napravljene da izazovu bijes ili strah, a ljudi u bijesu dijele bez razmišljanja.' }),
    ],
  },
  5: {
    i: 'Checking a source: two young journalists discuss a viral post. // Eine Quelle prüfen: zwei junge Journalisten besprechen einen viralen Post. // Bir kaynağı doğrulamak: iki genç gazeteci viral bir paylaşımı tartışıyor.',
    r: 'potvrditi',
    v: [
      n('anonimni izvor', 'm', 'anonimni izvori', 'anonymous source // die anonyme Quelle // anonim kaynak'),
      n('snimak ekrana', 'm', 'snimci ekrana', 'screenshot // der Screenshot // ekran görüntüsü'),
    ],
    d: dl('Provjera činjenica // Faktencheck // Doğruluk kontrolü', 'A newsroom in Banja Luka. Selma and Tarik work for an online portal. // Eine Redaktion in Banja Luka. Selma und Tarik arbeiten für ein Online-Portal. // Banja Luka’da bir haber merkezi. Selma ve Tarik bir internet portalında çalışıyor.', [
      ['Tarik', 'Vidi ovo! Snimak ekrana kruži od jutros: navodno se zatvara gradska bolnica. Imamo li to?', 'Look at this! A screenshot has been going round since this morning: the city hospital is supposedly closing. Do we have it? // Schau mal! Seit heute Morgen kursiert ein Screenshot: Angeblich schließt das Stadtkrankenhaus. Haben wir das? // Şuna bak! Sabahtan beri bir ekran görüntüsü dolaşıyor: güya şehir hastanesi kapanıyormuş. Bizde var mı?'],
      ['Selma', 'Nemamo, i nećemo ga imati dok ga ne potvrdimo. Ko je to prvi objavio?', 'We don’t, and we won’t until we’ve confirmed it. Who published it first? // Haben wir nicht, und wir bringen es nicht, bevor wir es bestätigt haben. Wer hat es zuerst veröffentlicht? // Yok, doğrulamadan da olmayacak. İlk kim yayımladı?'],
      ['Tarik', 'Neki profil bez imena. Kaže da ima anonimni izvor u upravi.', 'Some profile without a name. It says it has an anonymous source in the management. // Irgendein Profil ohne Namen. Es behauptet, eine anonyme Quelle in der Leitung zu haben. // İsimsiz bir profil. Yönetimde anonim bir kaynağı olduğunu söylüyor.'],
      ['Selma', 'Anonimni izvor nekoga drugoga nije izvor. Zovi bolnicu i Ministarstvo zdravstva. Ja ću pogledati kad je snimak prvi put objavljen.', 'Someone else’s anonymous source is not a source. Call the hospital and the Ministry of Health. I’ll check when the screenshot was first posted. // Die anonyme Quelle eines anderen ist keine Quelle. Ruf das Krankenhaus und das Gesundheitsministerium an. Ich schaue, wann der Screenshot zuerst gepostet wurde. // Başkasının anonim kaynağı kaynak değildir. Hastaneyi ve Sağlık Bakanlığı’nı ara. Ben ekran görüntüsünün ilk ne zaman paylaşıldığına bakacağım.'],
      ['Tarik', 'Ali drugi portali su to već objavili! Ako čekamo, izgubit ćemo klikove.', 'But other portals have already published it! If we wait, we’ll lose clicks. // Aber andere Portale haben es schon gebracht! Wenn wir warten, verlieren wir Klicks. // Ama diğer portallar çoktan yayımladı! Beklersek tıklama kaybederiz.'],
      ['Selma', 'Radije ću izgubiti klikove nego povjerenje. Evo – ovaj snimak je star dvije godine i odnosi se na zatvaranje jednog odjela, ne cijele bolnice.', 'I’d rather lose clicks than trust. Here – this screenshot is two years old and refers to the closure of one ward, not the whole hospital. // Lieber verliere ich Klicks als Vertrauen. Hier – der Screenshot ist zwei Jahre alt und betrifft die Schließung einer Station, nicht des ganzen Krankenhauses. // Güven kaybetmektense tıklama kaybetmeyi tercih ederim. İşte – bu ekran görüntüsü iki yıllık ve tüm hastanenin değil, bir servisin kapanmasıyla ilgili.'],
      ['Tarik', 'Ozbiljno? Onda pišemo o tome kako se širi lažna vijest. To je prava priča.', 'Seriously? Then we’ll write about how the fake news is spreading. That’s the real story. // Im Ernst? Dann schreiben wir darüber, wie sich die Falschmeldung verbreitet. Das ist die eigentliche Geschichte. // Ciddi misin? O zaman sahte haberin nasıl yayıldığını yazalım. Asıl haber bu.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What did Selma find out? // Was hat Selma herausgefunden? // Selma ne buldu?', ['The screenshot is old and refers to one ward only. // Der Screenshot ist alt und betrifft nur eine Station. // Ekran görüntüsü eski ve sadece bir servisle ilgili.', 'The hospital is really closing. // Das Krankenhaus schließt wirklich. // Hastane gerçekten kapanıyor.', 'The ministry confirmed the news. // Das Ministerium hat es bestätigt. // Bakanlık haberi doğruladı.'], 0),
      C('speaker_intention', '“Radije ću izgubiti klikove nego povjerenje.” Selma … // Selma … // Selma …', ['puts credibility above speed // stellt Glaubwürdigkeit über Schnelligkeit // güvenilirliği hızın önüne koyuyor', 'wants more clicks // will mehr Klicks // daha çok tıklama istiyor', 'refuses to work // weigert sich zu arbeiten // çalışmayı reddediyor'], 0),
      I('sentence_transformation', 'Report: Tarik: „Drugi portali su to već objavili.“ → Tarik je rekao … // Indirekte Rede: // Dolaylı anlatım:', 'Tarik je rekao da su drugi portali to već objavili.'),
      C('appropriate_response', RESP('Imam ekskluzivnu vijest, ali izvor ne želi da se zna njegovo ime.'), ['Dobro, ali moramo je potvrditi iz još jednog nezavisnog izvora.', 'Super, objavi odmah!', 'Onda izmisli ime.'], 0),
    ],
  },
  6: {
    i: 'Headline style: short, nominal, present tense. // Schlagzeilenstil: kurz, nominal, Präsens. // Manşet üslubu: kısa, isim ağırlıklı, şimdiki zaman.',
    v: [
      n('podnaslov', 'm', 'podnaslovi', 'subheading|standfirst // die Unterzeile|der Untertitel // alt başlık'),
      n('senzacionalizam', 'm', null, 'sensationalism // der Sensationalismus|die Effekthascherei // sansasyonculuk'),
    ],
    s: [
      s('Naslov je bio senzacionalan, a podnaslov je sve opovrgnuo.', 'The headline was sensational, and the subheading contradicted everything. // Die Schlagzeile war reißerisch, und die Unterzeile widerlegte alles. // Manşet sansasyoneldi, alt başlık ise her şeyi yalanladı.', 'podnaslov'),
    ],
    g: gn('bs-g-nominal-style', 'Headlines are short and often verbless or nominal: Pad cijena goriva; Novi zakon o medijima usvojen; Vlada protiv, opozicija za. When there is a verb, the present tense describes past events (Ministar podnosi ostavku = the minister has resigned) and the perfect participle alone may stand for the passive (Uhapšen osumnjičeni). Quotations with a colon are common: Direktorica: „Bolnica se ne zatvara“. // Schlagzeilen: kurz, oft ohne Verb (Pad cijena goriva); Präsens für Vergangenes (Ministar podnosi ostavku); Partizip allein als Passiv (Uhapšen osumnjičeni); Zitate mit Doppelpunkt. // Manşetler: kısa, çoğu zaman fiilsiz (Pad cijena goriva); geçmiş olaylar için şimdiki zaman (Ministar podnosi ostavku); tek başına ortaç edilgen olarak (Uhapšen osumnjičeni); iki nokta üst üsteyle alıntılar.',
      [['Direktorica: „Bolnica se ne zatvara“', 'Director: “The hospital is not closing” // Direktorin: „Das Krankenhaus schließt nicht“ // Müdür: “Hastane kapanmıyor”']]),
    xa: 't0',
    x: [
      M('word_matching', [['Pad cijena goriva', 'Cijene goriva su pale.'], ['Usvojen novi zakon', 'Novi zakon je usvojen.'], ['Ministrica podnosi ostavku', 'Ministrica je podnijela ostavku.'], ['Most ponovo otvoren', 'Most je ponovo otvoren.']], { i: 'Match the headline with its meaning. // Ordne Schlagzeile und Bedeutung zu. // Manşeti anlamıyla eşleştirin.' }),
      I('sentence_transformation', 'Make a headline: “Cijene stanova u Sarajevu su porasle.” → // Mach eine Schlagzeile: // Manşet yapın:', 'Rast cijena stanova u Sarajevu|Porast cijena stanova u Sarajevu|Stanovi u Sarajevu sve skuplji'),
      C('main_idea', 'Which headline is the most neutral? // Welche Schlagzeile ist am neutralsten? // Hangi manşet en tarafsız?', ['Gradsko vijeće odgodilo odluku o novom parkingu', 'ŠOK! Vijećnici opet izdali građane!', 'Nevjerovatno šta su vijećnici uradili sinoć'], 0),
    ],
  },
  7: {
    i: 'Oslobođenje: a newspaper that kept appearing during the war. // Oslobođenje: eine Zeitung, die im Krieg weiter erschien. // Oslobođenje: savaşta yayımlanmaya devam eden bir gazete.',
    r: 'redakcija',
    v: [
      n('dnevni list', 'm', 'dnevni listovi', 'daily newspaper // die Tageszeitung // günlük gazete'),
    ],
    c: 'Oslobođenje (“Liberation”) is one of the oldest daily newspapers in Bosnia and Herzegovina; it was founded during the Second World War, in 1943. During the siege of Sarajevo (1992–1995) its building was destroyed, but the editorial team, which included journalists of different ethnic backgrounds, continued to produce the paper, working in a shelter and printing with very limited paper and electricity. The paper became a symbol of resistance and of independent journalism, and in 1993 it received the European Parliament’s Sakharov Prize for Freedom of Thought, together with the Belgrade paper Borba. The ruins of the old building in the Nedžarići area remained a visible reminder for years. (Facts to be checked by a reviewer.) // Oslobođenje („Befreiung“) ist eine der ältesten Tageszeitungen in BiH, gegründet 1943 im Zweiten Weltkrieg. Während der Belagerung Sarajevos (1992–1995) wurde das Gebäude zerstört, doch die multiethnische Redaktion produzierte die Zeitung weiter, in einem Schutzraum, mit sehr wenig Papier und Strom. Die Zeitung wurde zum Symbol des Widerstands und des unabhängigen Journalismus und erhielt 1993 – zusammen mit der Belgrader Borba – den Sacharow-Preis des Europäischen Parlaments. (Fakten noch zu prüfen.) // Oslobođenje (“Kurtuluş”) Bosna-Hersek’in en eski günlük gazetelerinden biridir; İkinci Dünya Savaşı sırasında, 1943’te kuruldu. Saraybosna kuşatması sırasında (1992–1995) binası yıkıldı ama farklı etnik kökenlerden gazetecilerin oluşturduğu ekip gazeteyi bir sığınakta, çok sınırlı kâğıt ve elektrikle çıkarmaya devam etti. Gazete direnişin ve bağımsız gazeteciliğin simgesi oldu ve 1993’te Belgrad gazetesi Borba ile birlikte Avrupa Parlamentosu’nun Saharov Düşünce Özgürlüğü Ödülü’nü aldı. (Bilgiler gözden geçirilmelidir.)',
    s: [
      s('Redakcija je radila u skloništu, ali list je izlazio gotovo svaki dan.', 'The editorial team worked in a shelter, but the paper came out almost every day. // Die Redaktion arbeitete in einem Schutzraum, aber die Zeitung erschien fast jeden Tag. // Yazı işleri bir sığınakta çalıştı ama gazete neredeyse her gün çıktı.', 'Redakcija'),
    ],
    xa: 'r0 t0',
    x: [
      C('short_reading', 'Zašto je Oslobođenje postalo simbol?', ['Izlazilo je i tokom opsade, uprkos razorenoj zgradi.', 'Imalo je najveći tiraž u Evropi.', 'Bilo je prve novine na internetu.'], 0, { p: 'Iako je zgrada Oslobođenja tokom opsade Sarajeva bila razorena, redakcija je nastavila raditi u skloništu, pa je list izlazio gotovo svakodnevno. Zbog toga je postao simbol otpora i nezavisnog novinarstva.' }),
      C('true_false', 'The newspaper was founded after the war of the 1990s. // Die Zeitung wurde nach dem Krieg der 1990er gegründet. // Gazete 1990’lardaki savaştan sonra kuruldu.', ['true // richtig // doğru', 'false // falsch // yanlış'], 1),
    ],
  },
  8: {
    i: 'Write a news article (inverted pyramid). // Schreib einen Nachrichtenartikel (umgekehrte Pyramide). // Bir haber yazısı yazın (ters piramit).',
    v: [
      n('obrnuta piramida', 'f', null, 'inverted pyramid (news structure) // die umgekehrte Pyramide // ters piramit'),
    ],
    s: [
      s('U prvoj rečenici vijesti treba odgovoriti na pitanja ko, šta, gdje i kada.', 'The first sentence of a news item should answer the questions who, what, where and when. // Der erste Satz einer Meldung sollte die Fragen wer, was, wo und wann beantworten. // Bir haberin ilk cümlesi kim, ne, nerede ve ne zaman sorularını cevaplamalıdır.', 'ko, šta, gdje i kada'),
    ],
    xa: 't0',
    x: [
      W('description', 'Write a news article (130–170 words) about an invented local event (say that it is invented): headline, lead sentence (who, what, where, when), details, one quotation in reported speech, background. Neutral tone. // Schreib einen Nachrichtenartikel (130–170 Wörter) über ein erfundenes lokales Ereignis: Schlagzeile, Lead, Details, ein Zitat in indirekter Rede, Hintergrund. // Uydurma yerel bir olay hakkında haber yazısı yazın (130–170 kelime): manşet, giriş cümlesi, ayrıntılar, dolaylı anlatımla bir alıntı, arka plan.', 130, 170,
        'Učenici iz Travnika osvojili prvo mjesto na takmičenju iz robotike (izmišljena vijest)\n\nTročlana ekipa Gimnazije u Travniku osvojila je u subotu prvo mjesto na regionalnom takmičenju iz robotike, održanom u Banjoj Luci.\n\nUčenici su predstavili robota koji sortira plastični otpad prema vrsti materijala. Žiri je, kako je navedeno u saopćenju organizatora, posebno istakao jednostavnost i nisku cijenu rješenja. Na takmičenju je učestvovalo dvadeset ekipa iz cijele Bosne i Hercegovine.\n\nMentorica ekipe, profesorica informatike, izjavila je da su učenici na projektu radili šest mjeseci, uglavnom poslije nastave i vikendom. Dodala je da škola nema poseban budžet za robotiku, pa su dijelove djelimično finansirali lokalni poduzetnici.\n\nPobjednička ekipa će na jesen predstavljati BiH na međunarodnom takmičenju.',
        ck2('Headline and lead answer who/what/where/when. // Schlagzeile und Lead beantworten wer/was/wo/wann. // Manşet ve giriş kim/ne/nerede/ne zaman sorularını cevaplıyor.', 'Most important information first. // Wichtigstes zuerst. // En önemli bilgi önce.', 'Neutral tone, no personal opinion. // Neutraler Ton. // Tarafsız ton.', 'facts', 'len'), { rubric: ['task', 'structure', 'formality', 'grammar'] }),
      O('sentence_ordering', 'Order the parts of a news article (inverted pyramid). // Ordne die Teile (umgekehrte Pyramide). // Bölümleri sıralayın (ters piramit).', 'Naslov || Uvodna rečenica: ko, šta, gdje, kada || Detalji i izjave || Pozadina i kontekst'),
    ],
  },
  9: {
    i: 'Analyse a headline: what does it suggest, what does it hide? // Eine Schlagzeile analysieren. // Bir manşeti analiz edin.',
    v: [
      vb('sugerisati', 'sugerišem,sugerišu,sugerisao', 'to suggest|to imply // suggerieren|nahelegen // ima etmek|telkin etmek'),
    ],
    s: [
      s('Naslov sugeriše da je kriv cijeli grad, a tekst govori o jednom čovjeku.', 'The headline implies that the whole town is to blame, while the article is about one man. // Die Schlagzeile suggeriert, die ganze Stadt sei schuld, der Text handelt aber von einem Mann. // Manşet bütün şehrin suçlu olduğunu ima ediyor, oysa yazı tek bir adam hakkında.', 'sugeriše'),
    ],
    xa: 'r0',
    x: [
      P('presentation', { q: 'Analyse this invented headline for 1–2 minutes: “STRANCI KUPUJU NAŠE PLANINE!” What does it suggest? Which words are emotional? How would you rewrite it neutrally? // Analysiere diese erfundene Schlagzeile 1–2 Minuten lang. // Bu uydurma manşeti 1–2 dakika analiz edin.', m: 'Ovaj naslov je napisan velikim slovima i završava uskličnikom, što odmah izaziva emocije. Riječ „stranci“ je vrlo opća – ne kaže se ko su ti ljudi, ni koliko ih je. Zamjenica „naše“ sugeriše da nam neko nešto otima, iako se vjerovatno radi o kupovini nekoliko parcela, legalno i uz ugovor. Glagol „kupuju“ u prezentu daje utisak da se to događa stalno i masovno. Neutralan naslov bi bio, na primjer: „Strani investitori kupili zemljište na Vlašiću za izgradnju hotela“. Tek tada čitalac može sam procijeniti da li je to dobro ili loše.' }, { rubric: ['task', 'structure', 'vocabulary', 'coherence'] }),
      C('appropriate_response', RESP('Sve novine lažu, ništa ne čitam.'), ['Razumijem nepovjerenje, ali rekao bih da nisu svi mediji isti – vrijedi uporediti nekoliko izvora.', 'Tačno, sve je laž.', 'Ti si glup.'], 0),
    ],
  },
  10: {
    i: 'Review: media vocabulary, emphatic word order, headlines. // Wiederholung: Medienwortschatz, Hervorhebung, Schlagzeilen. // Tekrar: medya kelimeleri, vurgulu söz dizimi, manşetler.',
    r: '*', xm: 6,
    s: [
      s('Baš o toj temi vjerodostojni mediji izvještavaju vrlo oprezno.', 'It is precisely on that topic that credible media report very cautiously. // Gerade über dieses Thema berichten glaubwürdige Medien sehr vorsichtig. // Güvenilir medya tam da bu konuda çok dikkatli haber yapıyor.', 'vjerodostojni'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Kad se novinar sam ograničava iz straha, to se zove ___.', ['autocenzura', 'gledanost', 'tiraž'], 0),
      I('sentence_transformation', 'Headline style: “Most u Mostaru je ponovo otvoren za saobraćaj.” → // Schlagzeilenstil: // Manşet üslubu:', 'Most u Mostaru ponovo otvoren za saobraćaj|Most ponovo otvoren za saobraćaj|Most u Mostaru ponovo otvoren'),
      C('correct_sentence_selection', 'Which sentence contrasts “HER, not him”? // Welcher Satz kontrastiert „SIE, nicht ihn“? // Hangi cümle “onu (kadın), onu (erkek) değil” karşıtlığını kuruyor?', ['Nju su intervjuisali, a ne njega.', 'Intervjuisali su je, a ne njega ga.', 'Su nju intervjuisali.'], 0),
      C('listen_select', 'What is the radio host correcting? // Was korrigiert der Moderator? // Sunucu neyi düzeltiyor?', ['an earlier wrong report // eine frühere Falschmeldung // daha önceki yanlış bir haber', 'the weather forecast // die Wettervorhersage // hava durumu', 'a guest’s name // den Namen eines Gastes // bir konuğun adını'], 0, { i: LISTEN, a: 'Ispravka: u jutarnjim vijestima pogrešno smo objavili da se gradska bolnica zatvara. Radi se o privremenom zatvaranju jednog odjela zbog renoviranja. Izvinjavamo se slušaocima.' }),
      R('free_conversation', 'Discuss with a friend: Where do you get your news, and how do you know it is reliable? // Sprich mit einem Freund: Woher bekommst du Nachrichten, und woher weißt du, dass sie verlässlich sind? // Bir arkadaşınızla konuşun: haberleri nereden alıyorsunuz ve güvenilir olduklarını nereden biliyorsunuz?', [
        ['Haris', 'Ja sve vijesti čitam samo na društvenim mrežama. Brže je.', 'I read all my news only on social media. It’s faster. // Ich lese alle Nachrichten nur in den sozialen Netzwerken. Das geht schneller. // Bütün haberleri sadece sosyal medyada okuyorum. Daha hızlı.'],
        ['Ti', '…', true],
        ['Haris', 'A kako ti znaš da nešto nije lažna vijest?', 'And how do you know something isn’t fake news? // Und woher weißt du, dass etwas keine Falschmeldung ist? // Peki bir şeyin sahte haber olmadığını nasıl anlıyorsun?'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
