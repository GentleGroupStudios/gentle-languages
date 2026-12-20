// B2 c01 Stilovi komunikacije – Communication styles
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, TF, WHICH, LISTEN, RESP, rd2, qt, qm, qi, qs, qv, I2, FIC, ck2 } = require('./x');

module.exports = {
  1: {
    i: 'Formal and informal vocabulary: the same idea in two registers. // Formeller und informeller Wortschatz: dieselbe Idee in zwei Registern. // Resmî ve gündelik kelimeler: aynı fikir iki farklı üslupta.',
    r: 'obratiti-se',
    v: [
      n('obraćanje', 'n', 'obraćanja', 'address|way of addressing someone // die Anrede // hitap'),
      n('ophođenje', 'n', null, 'manners|conduct towards others // der Umgang // davranış|muamele'),
      v('službeni', 'adjective', 'official|formal // dienstlich|offiziell // resmî', { f: { f: 'službena', n: 'službeno' } }),
      v('razgovorni', 'adjective', 'colloquial|conversational // umgangssprachlich // konuşma diline ait', { f: { f: 'razgovorna', n: 'razgovorno' } }),
      n('uljudnost', 'f', null, 'politeness|courtesy // die Höflichkeit // nezaket', { n: 'More formal than pristojnost. // Formeller als pristojnost. // pristojnost’tan daha resmî.' }),
      vb('uputiti', 'uputim,upute,uputio', 'to direct|to send (a request, a question) // richten (eine Bitte, Frage)|verweisen // yöneltmek|iletmek'),
      v('neprimjeren', 'adjective', 'inappropriate // unangemessen // uygunsuz', { f: { f: 'neprimjerena', n: 'neprimjereno' } }),
      v('ležeran', 'adjective', 'casual|relaxed // locker|lässig // rahat|teklifsiz', { f: { f: 'ležerna', n: 'ležerno' } }),
      vb('osloviti', 'oslovim,oslove,oslovio', 'to address (by name or title) // anreden // (adıyla, unvanıyla) hitap etmek'),
    ],
    s: [
      s('Kako da oslovim profesoricu u mejlu – s „poštovana“ ili samo imenom?', 'How should I address the professor in the email – with “dear” or just by name? // Wie soll ich die Professorin in der Mail anreden – mit „sehr geehrte“ oder nur mit dem Namen? // Profesöre e-postada nasıl hitap edeyim – “sayın” diye mi, yoksa sadece adıyla mı?', 'oslovim'),
      s('Na sastanku je takav ležeran ton bio neprimjeren.', 'Such a casual tone was inappropriate in the meeting. // In der Besprechung war so ein lockerer Ton unangemessen. // Toplantıda böyle rahat bir ton uygunsuzdu.', 'neprimjeren'),
      s('Molbu treba uputiti direktno službi za studente.', 'The request should be sent directly to the student office. // Der Antrag sollte direkt an das Studierendenbüro gerichtet werden. // Dilekçe doğrudan öğrenci işlerine iletilmelidir.', 'uputiti'),
    ],
    xa: 'o1 t2',
    x: [
      M('word_matching', [['obraćanje', 'address // die Anrede // hitap'], ['uljudnost', 'politeness // die Höflichkeit // nezaket'], ['neprimjeren', 'inappropriate // unangemessen // uygunsuz'], ['ležeran', 'casual // locker // rahat']]),
      K('word_categorization', [['službeno // formell // resmî', ['Poštovani', 'S poštovanjem', 'Molim Vas', 'Unaprijed zahvaljujem']], ['razgovorno // umgangssprachlich // gündelik', ['Ćao', 'Šta ima?', 'Ajd’ vidimo se', 'Fala ti']]]),
      C('synonym_selection', 'uljudnost', ['pristojnost', 'iskrenost', 'hrabrost'], 0, { i: I2.syn }),
      C('antonym_selection', 'službeni ton', ['ležeran ton', 'ozbiljan ton', 'hladan ton'], 0, { i: I2.ant }),
      C('vocabulary_in_context', 'Ako ne znate kome se ___, počnite pismo s „Poštovani“.', ['obraćate', 'obraćanje', 'oslovljavate se'], 0),
    ],
  },
  2: {
    i: 'Discourse markers: dakle, ustvari, naime, uglavnom, zapravo. // Diskursmarker: dakle, ustvari, naime, uglavnom, zapravo. // Söylem belirleyicileri: dakle, ustvari, naime, uglavnom, zapravo.',
    r: 'naime',
    v: [
      v('uglavnom', 'adverb', 'anyway|in short (spoken); mostly // jedenfalls|kurz und gut; meistens // neyse|kısacası; çoğunlukla'),
      v('elem', 'adverb', 'well then|so (colloquial, picks up the story) // also|nun (umgangssprachlich) // velhasıl|neyse', { reg: 'colloquial', n: 'From Turkish “elhasıl/elem”; heard in Bosnia, especially among older speakers. // Aus dem Türkischen; v. a. bei Älteren. // Türkçeden; özellikle yaşlılarda duyulur.' }),
      v('štaviše', 'adverb', 'moreover|what is more // mehr noch|sogar // üstelik|hatta'),
    ],
    s: [
      s('Nisam došao na predavanje. Naime, autobus se pokvario kod Ilidže.', 'I didn’t come to the lecture. The thing is, the bus broke down near Ilidža. // Ich bin nicht zur Vorlesung gekommen. Der Bus ist nämlich bei Ilidža liegen geblieben. // Derse gelmedim. Şöyle ki, otobüs Ilidža yakınında bozuldu.', 'Naime'),
      s('Ustvari, nije stvar u novcu, nego u vremenu.', 'Actually, it’s not about the money, but about time. // Eigentlich geht es nicht ums Geld, sondern um die Zeit. // Aslında mesele para değil, zaman.', 'Ustvari'),
      s('Uglavnom, na kraju smo ipak stigli na vrijeme.', 'Anyway, in the end we did arrive on time. // Jedenfalls sind wir am Ende doch pünktlich angekommen. // Neyse, sonunda yine de zamanında vardık.', 'Uglavnom'),
    ],
    g: gn('bs-g-discourse-markers', 'Discourse markers organise a text or a conversation: dakle (so, therefore – conclusion), naime (namely, you see – explanation after a statement, never at the start of a conversation), ustvari/zapravo (actually – correction), uglavnom (spoken: anyway, to cut a long story short), štaviše (moreover – stronger point), međutim (however), ipak (still, nevertheless). Naime always follows the statement it explains. // Diskursmarker ordnen Text und Gespräch: dakle (also – Schluss), naime (nämlich – Erklärung nach einer Aussage), ustvari/zapravo (eigentlich – Korrektur), uglavnom (jedenfalls), štaviše (mehr noch), međutim (jedoch), ipak (dennoch). // Söylem belirleyicileri metni ve konuşmayı düzenler: dakle (yani – sonuç), naime (şöyle ki – bir ifadeden sonra açıklama), ustvari/zapravo (aslında – düzeltme), uglavnom (neyse), štaviše (üstelik), međutim (ancak), ipak (yine de).',
      [['Kasnim deset minuta. Naime, zaglavio sam u gužvi kod Marijin Dvora.', 'I’m ten minutes late. You see, I got stuck in traffic near Marijin Dvor. // Ich komme zehn Minuten zu spät. Ich stecke nämlich bei Marijin Dvor im Stau. // On dakika gecikiyorum. Şöyle ki, Marijin Dvor yakınında trafiğe takıldım.']]),
    x: [
      Z('fill_blank', 'Sve je spremno za put. ___, možemo krenuti.', ['Dakle :: Dakle,Naime,Štaviše'], 'Everything is ready for the trip. So we can set off. // Alles ist für die Reise bereit. Also können wir losfahren. // Yolculuk için her şey hazır. Yani yola çıkabiliriz.', { i: I2.gap }),
      Z('multiple_blanks', 'Projekat kasni. ___, dvoje kolega je bilo bolesno. ___, rok nije propao – ___, mogli bismo završiti i ranije.', ['Naime :: Naime,Dakle,Štaviše', 'Ipak :: Ipak,Naime,Uglavnom', 'štaviše :: štaviše,naime,elem'], 'The project is late. You see, two colleagues were ill. Still, the deadline isn’t lost – in fact, we could even finish earlier. // Das Projekt verspätet sich. Zwei Kollegen waren nämlich krank. Trotzdem ist die Frist nicht verloren – mehr noch, wir könnten sogar früher fertig werden. // Proje gecikiyor. Şöyle ki, iki iş arkadaşı hastaydı. Yine de süre kaçmadı – hatta daha erken bile bitirebiliriz.'),
      C('correct_sentence_selection', WHICH, ['Nisam mogao doći. Naime, bio sam na putu.', 'Naime, zdravo, kako si?', 'Bio sam na putu, naime zato nisam mogao doći naime.'], 0, { x: 'Naime explains a statement that came before. // Naime erklärt eine vorangehende Aussage. // Naime, önceki bir ifadeyi açıklar.' }),
      M('definition_matching', [['dakle', 'conclusion // Schlussfolgerung // sonuç'], ['naime', 'explanation // Erklärung // açıklama'], ['ustvari', 'correction // Korrektur // düzeltme'], ['štaviše', 'stronger point // Steigerung // daha güçlü bir nokta']], { i: I2.def }),
    ],
  },
  3: {
    i: 'Read an essay on politeness in different cultures. // Lies einen Essay über Höflichkeit in verschiedenen Kulturen. // Kültürler arası nezaket üzerine bir deneme okuyun.',
    r: 'bonton nesporazum',
    v: [
      v('neposredan', 'adjective', 'direct|straightforward // direkt|unmittelbar // doğrudan|dolaysız', { f: { f: 'neposredna', n: 'neposredno' } }),
      vb('ublažiti', 'ublažim,ublaže,ublažio', 'to soften|to mitigate // abmildern|abschwächen // yumuşatmak|hafifletmek'),
    ],
    rd: rd2('Koliko direktno smijemo govoriti?', 'essay',
      'Kad Nijemac kaže „ne“, obično misli upravo to – „ne“. Kad Bosanac kaže „vidjet ćemo“, to može značiti da, ne ili „nisam još odlučio“. Ni jedno ni drugo nije pogrešno: radi se o različitim pravilima bontona koja učimo od djetinjstva, najčešće a da ih nismo ni svjesni.\n\nLingvisti često razlikuju neposrednu i posrednu komunikaciju. U neposrednoj komunikaciji važno je da poruka bude jasna, čak i ako zvuči malo grubo. U posrednoj je važnije sačuvati odnos: odbijanje se ublaži šalom, pitanjem ili pričom, a slušalac treba sam „pročitati između redova“. Naravno, nijedna kultura nije samo jedno ili samo drugo; razlike postoje i među porodicama, generacijama i gradovima.\n\nU Bosni i Hercegovini mnogi ljudi u svakodnevnom životu biraju posredniji put. Ponudu kahve teško je odbiti jednim kratkim „ne, hvala“ – domaćin će vjerovatno ponuditi još jednom. Istovremeno, u razgovoru među prijateljima vlada iznenađujuće direktan humor, pa stranci ponekad ne znaju da li se neko ljuti ili se šali.\n\nNesporazumi nastaju kad jedna strana tumači tuđe ponašanje po vlastitim pravilima. Direktnost tada izgleda kao nepristojnost, a uljudno okolišanje kao neiskrenost. Zato je za dobru komunikaciju korisnije pitati „Šta je ovdje uobičajeno?“ nego „Ko je u pravu?“.',
      [['upravo', 'exactly|precisely // genau // tam olarak'], ['a da ih nismo ni svjesni', 'without even being aware of them // ohne uns dessen bewusst zu sein // farkında bile olmadan'], ['čitati između redova', 'to read between the lines // zwischen den Zeilen lesen // satır aralarını okumak'], ['okolišanje', 'beating around the bush // das Herumreden // lafı dolandırma'], ['tumačiti', 'to interpret // deuten|auslegen // yorumlamak']],
      [
        qi('Šta je glavna poruka teksta?', ['Pravila uljudnosti razlikuju se, pa ih treba razumjeti, a ne osuđivati.', 'Direktna komunikacija je uvijek bolja.', 'Bosanci nikad ne govore otvoreno.'], 0),
        qs('Šta prema tekstu može značiti „vidjet ćemo“?', ['da, ne ili još neodlučeno', 'samo „ne“', 'samo „da“'], 0),
        qt('Autor tvrdi da je svaka kultura ili potpuno direktna ili potpuno posredna.', 1),
        qm('Zašto stranci ponekad ne razumiju šalu među prijateljima?', ['Humor među prijateljima je iznenađujuće direktan.', 'Prijatelji govore dijalektom.', 'Šale su uvijek o politici.'], 0),
        qv('U tekstu „uljudno okolišanje“ znači …', ['izbjegavanje direktnog odgovora iz pristojnosti', 'šetnju oko kuće', 'glasnu raspravu'], 0),
      ]),
    x: [
      C('scenario_decision', 'Domaćin vam nudi drugu kahvu, a vi je ne želite. Šta je najprirodnije?', ['„Hvala, baš sam se lijepo napio, možda drugi put.“', '„Ne.“', 'Šutjeti i ne odgovoriti.'], 0),
      O('sentence_ordering', 'Put the arguments of the text in order. // Ordne die Argumente des Textes. // Metindeki görüşleri sıralayın.', 'Isti izrazi u različitim kulturama znače različite stvari. || Postoje neposredna i posredna komunikacija. || U BiH se u svakodnevici često bira posredniji put. || Nesporazumi nastaju kad tuđe ponašanje sudimo po svojim pravilima.'),
    ],
  },
  4: {
    i: 'Listen to two phone calls about the same problem – one formal, one informal. Both are invented examples. // Hör zwei Telefonate über dasselbe Problem – eins formell, eins informell. Beide sind erfunden. // Aynı sorunla ilgili iki telefon görüşmesi dinleyin – biri resmî, biri gündelik. İkisi de uydurmadır.',
    v: [
      vb('prespojiti', 'prespojim,prespoje,prespojio', 'to put through (on the phone) // durchstellen|verbinden // (telefonda) bağlamak'),
      v('na čekanju', 'phrase', 'on hold // in der Warteschleife // beklemede'),
      vb('ispričati se', 'ispričam se,ispričaju se,ispričao se', 'to apologise // sich entschuldigen // özür dilemek', { n: 'Also izviniti se (more common in everyday speech). // Auch izviniti se. // izviniti se de kullanılır.' }),
    ],
    s: [
      s('Možete li me, molim Vas, prespojiti na odjel za reklamacije?', 'Could you please put me through to the complaints department? // Könnten Sie mich bitte mit der Reklamationsabteilung verbinden? // Beni lütfen şikâyet birimine bağlayabilir misiniz?', 'prespojiti'),
      s('Bio sam na čekanju skoro dvadeset minuta.', 'I was on hold for almost twenty minutes. // Ich war fast zwanzig Minuten in der Warteschleife. // Neredeyse yirmi dakika beklemede kaldım.', 'na čekanju', { alt: ['Bila sam na čekanju skoro dvadeset minuta.'] }),
    ],
    xa: 'd1',
    x: [
      C('extended_listening', 'Why does Mr Kovačević call? // Warum ruft Herr Kovačević an? // Bay Kovačević neden arıyor?', ['The internet hasn’t worked for three days. // Das Internet geht seit drei Tagen nicht. // İnternet üç gündür çalışmıyor.', 'He wants a new contract. // Er möchte einen neuen Vertrag. // Yeni bir sözleşme istiyor.', 'His bill is too high. // Seine Rechnung ist zu hoch. // Faturası çok yüksek.'], 0, { i: LISTEN, a: 'Dobar dan, ovdje Kovačević, Ulica Maršala Tita, broj korisnika je kod mene u ugovoru. Javljam se jer internet ne radi već tri dana. Ispričavam se što zovem treći put, ali bio sam na čekanju skoro dvadeset minuta. Možete li me, molim Vas, prespojiti na nekoga ko može poslati tehničara? Unaprijed zahvaljujem. (Izmišljen razgovor.)' }),
      C('speaker_intention', 'In the second call Tarik says to his friend: “Brate, ajd’ mi pogledaj taj ruter, ništa ne kontam.” What does he want? // Was will Tarik? // Tarik ne istiyor?', ['informal help from a friend // informelle Hilfe von einem Freund // arkadaşından gayriresmî yardım', 'to file a complaint // eine Beschwerde einreichen // şikâyette bulunmak', 'to sell the router // den Router verkaufen // modemi satmak'], 0, { a: 'Brate, ajd’ mi pogledaj taj ruter, ništa ne kontam. Tri dana nema neta, a ja sutra imam online ispit. Častim te kahvom, obećavam!' }),
      K('word_categorization', [['first call (formal) // erstes Telefonat (formell) // ilk görüşme (resmî)', ['Ispričavam se', 'Unaprijed zahvaljujem', 'Možete li me prespojiti']], ['second call (informal) // zweites Telefonat (informell) // ikinci görüşme (gündelik)', ['Brate', 'ništa ne kontam', 'Častim te kahvom']]], { a: 'Ispričavam se. Unaprijed zahvaljujem. Možete li me prespojiti? – Brate, ništa ne kontam. Častim te kahvom!' }),
      C('identify_spoken_word', 'Which word do you hear? // Welches Wort hörst du? // Hangi kelimeyi duyuyorsunuz?', ['prespojiti', 'prepisati', 'presjeći'], 0, { a: 'prespojiti' }),
    ],
  },
  5: {
    i: 'Softening a refusal: Lejla politely turns down an invitation from a colleague. // Eine Absage abmildern: Lejla lehnt eine Einladung höflich ab. // Reddi yumuşatmak: Lejla bir iş arkadaşının davetini kibarca geri çeviriyor.',
    r: 'odbiti nazalost',
    v: [
      v('ne bih baš', 'phrase', 'I wouldn’t really … (softened refusal) // ich würde eher nicht … // pek … istemem', { ex: ['Ne bih baš večeras, umorna sam.', 'I’d rather not tonight, I’m tired. // Heute Abend lieber nicht, ich bin müde. // Bu akşam pek istemem, yorgunum.'] }),
      v('drugom prilikom', 'phrase', 'another time|on another occasion // ein andermal // başka bir zaman'),
    ],
    d: dl('Ne bih baš večeras // Heute Abend eher nicht // Bu akşam pek değil', 'Office in Mostar, Friday afternoon. Selma invites Lejla to an after-work get-together. // Büro in Mostar, Freitagnachmittag. Selma lädt Lejla zu einem Feierabendtreffen ein. // Mostar’da bir ofis, cuma öğleden sonra. Selma, Lejla’yı iş sonrası buluşmaya davet ediyor.', [
      ['Selma', 'Lejla, idemo večeras svi na pizzu poslije posla. Hoćeš s nama?', 'Lejla, we’re all going for pizza after work tonight. Do you want to come? // Lejla, wir gehen heute Abend alle nach der Arbeit Pizza essen. Kommst du mit? // Lejla, bu akşam iş çıkışı hep birlikte pizzaya gidiyoruz. Bizimle gelir misin?'],
      ['Lejla', 'Joj, baš lijepo od vas što me zovete. Ne bih baš večeras, iskreno – ova sedmica me potpuno iscrpila.', 'Oh, that’s really nice of you to ask me. I’d rather not tonight, honestly – this week has completely worn me out. // Oh, total lieb, dass ihr mich fragt. Heute Abend eher nicht, ehrlich gesagt – diese Woche hat mich völlig erschöpft. // Ay, beni çağırmanız çok tatlı. Bu akşam pek istemem açıkçası – bu hafta beni tamamen tüketti.'],
      ['Selma', 'Ma hajde, samo sat vremena. Neće biti dugo.', 'Oh come on, just an hour. It won’t be long. // Ach komm, nur eine Stunde. Es wird nicht lange. // Hadi ama, sadece bir saat. Uzun sürmez.'],
      ['Lejla', 'Znam, znam… Nažalost, obećala sam mami da ću joj pomoći oko selidbe sutra u sedam ujutro.', 'I know, I know… Unfortunately, I promised my mum I’d help her with the move tomorrow at seven in the morning. // Ich weiß, ich weiß … Leider habe ich Mama versprochen, ihr morgen um sieben Uhr früh beim Umzug zu helfen. // Biliyorum, biliyorum… Maalesef anneme yarın sabah yedide taşınmasına yardım edeceğime söz verdim.'],
      ['Selma', 'Uh, u sedam? Onda razumijem. A sljedeći petak?', 'Ouch, at seven? Then I understand. What about next Friday? // Oh, um sieben? Dann verstehe ich das. Und nächsten Freitag? // Of, yedide mi? O zaman anlıyorum. Peki gelecek cuma?'],
      ['Lejla', 'E, to može! Drugom prilikom sam sigurno tu. Samo mi javite gdje idete.', 'Now that works! Next time I’m definitely in. Just let me know where you’re going. // Das geht! Ein andermal bin ich sicher dabei. Sagt mir nur Bescheid, wohin ihr geht. // İşte o olur! Bir dahaki sefere kesin varım. Sadece nereye gideceğinizi haber verin.'],
      ['Selma', 'Dogovoreno. I sretno sa selidbom – nemoj nositi frižider sama!', 'Deal. And good luck with the move – don’t carry the fridge on your own! // Abgemacht. Und viel Glück beim Umzug – trag den Kühlschrank nicht allein! // Anlaştık. Taşınmada da kolay gelsin – buzdolabını tek başına taşıma!'],
    ]),
    x: [
      C('dialogue_comprehension', 'How does Lejla soften her refusal? // Wie mildert Lejla ihre Absage ab? // Lejla reddini nasıl yumuşatıyor?', ['She thanks Selma, gives a reason and suggests another time. // Sie dankt, nennt einen Grund und schlägt einen anderen Termin vor. // Teşekkür ediyor, bir gerekçe veriyor ve başka bir zaman öneriyor.', 'She says no without explanation. // Sie sagt ohne Erklärung nein. // Açıklama yapmadan hayır diyor.', 'She accepts and comes for an hour. // Sie sagt zu und kommt für eine Stunde. // Kabul edip bir saatliğine geliyor.'], 0),
      C('appropriate_response', RESP('Hoćeš li doći na rođendan u subotu?'), ['Baš mi je žao, ali ne bih stigla – imam smjenu do kasno. Častim te kahvom sljedeće sedmice!', 'Neću.', 'Zašto me to pitaš?'], 0),
      C('dialogue_completion', I2.dcomp.split(' // ')[0] + ': „Ma hajde, samo sat vremena.“ – „___“ // ' + I2.dcomp.split(' // ')[1] + ' // ' + I2.dcomp.split(' // ')[2], ['Znam, ali nažalost stvarno ne mogu. Drugom prilikom!', 'Ne.', 'Sat vremena je šezdeset minuta.'], 0),
      R('roleplay', 'A colleague invites you to go hiking on Sunday. Refuse politely, give a reason and propose an alternative. // Ein Kollege lädt dich zum Wandern am Sonntag ein. Lehne höflich ab, nenne einen Grund und schlag eine Alternative vor. // Bir iş arkadaşınız sizi pazar günü yürüyüşe davet ediyor. Kibarca reddedin, gerekçe verin ve alternatif önerin.', [
        ['Haris', 'U nedjelju idemo na Trebević. Ideš s nama?', 'We’re going up Trebević on Sunday. Are you coming? // Am Sonntag gehen wir auf den Trebević. Kommst du mit? // Pazar günü Trebević’e çıkıyoruz. Bizimle geliyor musun?'],
        ['Ti', '…', { o: ['Hvala ti što si me pozvao! Ne bih baš ovu nedjelju, imam goste. Može li sljedeći put?', 'Ne idem.', 'Trebević je planina.'], c: 0 }],
        ['Haris', 'Može, nema problema. Za dvije sedmice idemo na Bjelašnicu.', 'Sure, no problem. In two weeks we’re going to Bjelašnica. // Klar, kein Problem. In zwei Wochen gehen wir auf die Bjelašnica. // Olur, sorun değil. İki hafta sonra Bjelašnica’ya gidiyoruz.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  6: {
    i: 'Hedging with the conditional: rekao bih, mislila bih, čini mi se. // Abschwächen mit dem Konditional: rekao bih, čini mi se. // Şart kipiyle yumuşatma: rekao bih, čini mi se.',
    r: 'koliko-ja-znam',
    v: [
      v('rekao bih', 'phrase', 'I would say // ich würde sagen // derim ki', { n: 'Woman: rekla bih. // Frau: rekla bih. // Kadın: rekla bih.' }),
      v('čini mi se', 'phrase', 'it seems to me // mir scheint|es kommt mir vor // bana öyle geliyor ki'),
      v('donekle', 'adverb', 'to some extent|somewhat // einigermaßen|bis zu einem gewissen Grad // bir dereceye kadar'),
    ],
    s: [
      s('Rekao bih da prijedlog ima smisla, ali da je rok prekratak.', 'I would say the proposal makes sense, but that the deadline is too short. // Ich würde sagen, der Vorschlag ist sinnvoll, aber die Frist ist zu kurz. // Önerinin mantıklı olduğunu, ama sürenin çok kısa olduğunu söylerdim.', 'Rekao bih', { alt: ['Rekla bih da prijedlog ima smisla, ali da je rok prekratak.'] }),
      s('Čini mi se da se nismo najbolje razumjeli.', 'It seems to me that we didn’t quite understand each other. // Mir scheint, wir haben uns nicht ganz verstanden. // Bana öyle geliyor ki birbirimizi pek iyi anlamadık.', 'Čini mi se'),
      s('S tim se donekle slažem, ali ne u potpunosti.', 'I agree with that to some extent, but not completely. // Dem stimme ich einigermaßen zu, aber nicht ganz. // Buna bir dereceye kadar katılıyorum ama tamamen değil.', 'donekle'),
    ],
    g: gn('bs-g-register-styles', 'Hedging makes statements less absolute and more polite. Typical means: the conditional of verbs of saying and thinking (rekao/rekla bih, mislio bih, predložio bih), impersonal phrases (čini mi se, izgleda da, moglo bi se reći), modal adverbs (možda, vjerovatno, donekle) and questions instead of statements (Da li bi bilo moguće …?). In formal Bosnian such hedges are expected; bare statements (To je pogrešno.) may sound rude. // Abschwächung macht Aussagen weniger absolut: Konditional von Sagen/Denken (rekao bih, predložio bih), unpersönliche Wendungen (čini mi se, izgleda da), Modaladverbien (možda, donekle), Fragen statt Behauptungen. Im formellen Stil erwartet. // Yumuşatma, ifadeleri daha az kesin ve daha kibar yapar: söyleme/düşünme fiillerinin şart kipi (rekao bih, predložio bih), kişisiz kalıplar (čini mi se, izgleda da), kiplik zarfları (možda, donekle), iddia yerine soru. Resmî üslupta beklenir.',
      [['Predložila bih da sastanak pomjerimo za utorak.', 'I would suggest we move the meeting to Tuesday. // Ich würde vorschlagen, die Besprechung auf Dienstag zu verschieben. // Toplantıyı salıya almamızı önerirdim.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Soften the statement with a conditional: “To je loša ideja.” → // Schwäche mit Konditional ab: // Şart kipiyle yumuşatın:', 'Rekao bih da to nije najbolja ideja.|Rekla bih da to nije najbolja ideja.|Rekao bih da to nije baš dobra ideja.|Rekla bih da to nije baš dobra ideja.|Mislim da to možda nije najbolja ideja.'),
      C('correct_sentence_selection', 'Which sentence is the most diplomatic? // Welcher Satz ist am diplomatischsten? // Hangi cümle en diplomatik?', ['Čini mi se da u izvještaju ima nekoliko grešaka.', 'Izvještaj je pun grešaka.', 'Ko je ovo pisao?'], 0),
      Z('fill_blank', '___ bih da sačekamo s odlukom do ponedjeljka.', ['Predložio|Predložila'], 'I would suggest we wait with the decision until Monday. // Ich würde vorschlagen, mit der Entscheidung bis Montag zu warten. // Kararı pazartesiye kadar bekletmemizi önerirdim.'),
      Z('verb_conjugation', 'Lejla: „___ bih da je to dobar plan.“ (reći)', ['Rekla'], 'Lejla: “I would say that’s a good plan.” // Lejla: „Ich würde sagen, das ist ein guter Plan.“ // Lejla: “Bunun iyi bir plan olduğunu söylerdim.”', { x: 'Lejla is a woman: rekla bih. // Lejla ist eine Frau: rekla bih. // Lejla kadın: rekla bih.' }),
    ],
  },
  7: {
    i: 'Sarajevo colloquial speech: raja, šta ima, ajd’, haman. // Sarajevoer Umgangssprache: raja, šta ima, ajd’, haman. // Saraybosna ağzı: raja, šta ima, ajd’, haman.',
    v: [
      v('haman', 'adverb', 'almost|nearly (colloquial) // fast|beinahe (umgangssprachlich) // neredeyse (gündelik)', { reg: 'colloquial' }),
      n('jaran', 'm', 'jarani', 'mate|buddy (colloquial) // der Kumpel (umgangssprachlich) // kanka|ahbap', { reg: 'colloquial', n: 'From Turkish “yaran”. // Aus dem Türkischen. // Türkçe “yaran”dan.' }),
      vb('kontati', 'kontam,kontaju,kontao', 'to get it|to understand (slang) // kapieren (Slang) // çakmak|anlamak (argo)', { reg: 'colloquial' }),
      v('šta ima', 'phrase', 'what’s up // was gibt’s // n’aber', { id: 'sta-ima-b2', reg: 'colloquial' }),
    ],
    c: 'Sarajevo speech has a recognisable melody and a vocabulary of its own. “Raja” (originally from Ottoman Turkish, meaning the common people) means “the crowd, my people, friends”: Đe si, rajo! Many colloquial words come from Turkish (jaran, haman, merak, ćejf), others from German (šalter, fajrunt) or youth slang (kontati, frka). Typical are short greetings like “Šta ima?” and “Ajd’ zdravo”, the shortened “đe” for “gdje” and dropping vowels (“ajd’”, “bi l’”). In formal situations – at an office, in an email, with older strangers – these forms are avoided. Using a few of them with friends, however, shows that you “feel” the language and is usually welcomed with a smile. // Die Sarajevoer Rede hat eine erkennbare Melodie und eigenen Wortschatz. „Raja“ (ursprünglich osmanisch-türkisch: das einfache Volk) bedeutet „die Leute, meine Clique, Freunde“: Đe si, rajo! Viele Wörter stammen aus dem Türkischen (jaran, haman, merak, ćejf), andere aus dem Deutschen (šalter, fajrunt) oder dem Jugendslang (kontati, frka). Typisch: „Šta ima?“, „Ajd’ zdravo“, „đe“ statt „gdje“ und verschluckte Vokale. In formellen Situationen vermeidet man diese Formen; unter Freunden zeigen sie, dass man die Sprache „fühlt“. // Saraybosna ağzının tanınabilir bir ezgisi ve kendine özgü kelimeleri vardır. “Raja” (aslen Osmanlıca “reaya”, halk) “ahali, benim tayfam, arkadaşlar” demektir: Đe si, rajo! Birçok kelime Türkçeden (jaran, haman, merak, ćejf), bazıları Almancadan (šalter, fajrunt) ya da gençlik argosundan (kontati, frka) gelir. “Šta ima?”, “Ajd’ zdravo”, “gdje” yerine “đe” ve yutulan sesliler tipiktir. Resmî ortamlarda bu biçimlerden kaçınılır; arkadaşlar arasında ise dili “hissettiğinizi” gösterir.',
    s: [
      s('Đe si, jarane, šta ima?', 'Hey buddy, what’s up? // Hey Kumpel, was gibt’s? // N’aber kanka, ne var ne yok?', 'jarane', { reg: 'colloquial' }),
      s('Haman sam zaboravio da danas imamo ispit.', 'I almost forgot that we have an exam today. // Ich hätte fast vergessen, dass wir heute Prüfung haben. // Bugün sınavımız olduğunu neredeyse unutuyordum.', 'Haman', { reg: 'colloquial', alt: ['Haman sam zaboravila da danas imamo ispit.'] }),
    ],
    xa: 'r0 t1',
    x: [
      M('word_matching', [['jaran', 'prijatelj'], ['haman', 'skoro'], ['kontati', 'razumjeti'], ['đe', 'gdje']], { i: 'Match the colloquial word with its standard equivalent. // Ordne das Umgangswort dem Standardwort zu. // Gündelik kelimeyi standart karşılığıyla eşleştirin.' }),
      C('scenario_decision', 'You write an email to the faculty administration. Which opening is appropriate? // Du schreibst an die Fakultätsverwaltung. Welche Anrede passt? // Fakülte idaresine e-posta yazıyorsunuz. Hangi hitap uygun?', ['Poštovani,', 'Đe ste, rajo,', 'Šta ima, jarane,'], 0),
      I('sentence_transformation', 'Rewrite in standard Bosnian: “Đe si, ništa ne kontam ovaj zadatak.” → // In Standardbosnisch: // Standart Boşnakçayla yazın:', 'Gdje si, ništa ne razumijem ovaj zadatak.|Gdje si? Ništa ne razumijem ovaj zadatak.|Gdje si, uopće ne razumijem ovaj zadatak.'),
    ],
  },
  8: {
    i: 'Rewrite an informal message in formal style. // Schreib eine informelle Nachricht in formellem Stil um. // Gündelik bir mesajı resmî üslupla yeniden yazın.',
    v: [
      n('preformulacija', 'f', 'preformulacije', 'rewording|reformulation // die Umformulierung // yeniden ifade etme'),
      vb('preformulisati', 'preformulišem,preformulišu,preformulisao', 'to rephrase|to reword // umformulieren // yeniden ifade etmek'),
      n('dopis', 'm', 'dopisi', 'official letter|memo // das Schreiben (amtlich) // resmî yazı'),
    ],
    s: [
      s('Molim Vas da mi dostavite potvrdu najkasnije do petka.', 'Please send me the certificate by Friday at the latest. // Bitte schicken Sie mir die Bescheinigung spätestens bis Freitag. // Lütfen belgeyi bana en geç cuma gününe kadar iletin.', 'dostavite'),
    ],
    xa: 't0',
    x: [
      W('text_correction', 'Rewrite this message to the head of department in a formal register (80–110 words). Keep all the information. // Schreib diese Nachricht an die Abteilungsleiterin formell um (80–110 Wörter). Alle Informationen behalten. // Bu mesajı bölüm başkanına resmî üslupla yeniden yazın (80–110 kelime). Tüm bilgileri koruyun.', 80, 110,
        'Poštovana gospođo Hodžić,\n\nobraćam Vam se u vezi s rokom za predaju projekta. Naime, zbog bolesti nisam bio u mogućnosti završiti analizu do dogovorenog datuma. Molio bih Vas da mi, ukoliko je moguće, odobrite produženje roka za tri dana, odnosno do petka. Ljekarsko uvjerenje mogu dostaviti odmah.\n\nIspričavam se zbog neugodnosti i unaprijed zahvaljujem na razumijevanju.\n\nS poštovanjem,\nEmir Begić',
        ck2('formal', 'greet', 'vi', 'I replaced slang (frka, haman, kontati) with standard words. // Ich habe Slang durch Standardwörter ersetzt. // Argoyu standart kelimelerle değiştirdim.', 'task'),
        { rubric: ['formality', 'grammar', 'vocabulary', 'task'], src: 'Ćao šefice, frka je – haman sam završio projekat ali bio sam bolestan pa ne stižem do roka. Može li tri dana više, znači do petka? Doktorsko imam, poslat ću odmah. Sorry za ovo, fala puno!\nEmir' }),
      K('word_categorization', [['formal // formell // resmî', ['obraćam Vam se', 'ukoliko je moguće', 'u vezi s', 'zahvaljujem na razumijevanju']], ['informal // informell // gündelik', ['frka je', 'fala puno', 'sorry za ovo', 'ne stižem']]]),
      I('write_word', 'Formal equivalent of “doktorsko” (doctor’s note), two words: ljekarsko … // Formelle Entsprechung von „doktorsko“ (Attest): ljekarsko … // “doktorsko”nun resmî karşılığı: ljekarsko …', 'ljekarsko uvjerenje'),
    ],
  },
  9: {
    i: 'Adapting your register: who am I talking to? // Den Stil anpassen: Mit wem spreche ich? // Üslubu uyarlamak: kime hitap ediyorum?',
    v: [
      v('kome se obraćam', 'phrase', 'who I am talking to // an wen ich mich wende // kime hitap ettiğim'),
      vb('prilagoditi', 'prilagodim,prilagode,prilagodio', 'to adapt|to adjust // anpassen // uyarlamak'),
    ],
    s: [
      s('Svoj način govora prilagođavam tome kome se obraćam.', 'I adapt my way of speaking to who I’m talking to. // Ich passe meine Sprechweise an, je nachdem, an wen ich mich wende. // Konuşma tarzımı kime hitap ettiğime göre uyarlıyorum.', 'kome se obraćam'),
    ],
    xa: 'r0',
    x: [
      P('spoken_dialogue', { q: 'You missed an appointment. Apologise twice: (1) to your professor, (2) to your best friend. Use different registers. // Du hast einen Termin verpasst. Entschuldige dich zweimal: (1) bei der Professorin, (2) beim besten Freund. // Bir randevuyu kaçırdınız. İki kez özür dileyin: (1) profesöre, (2) en iyi arkadaşınıza.', m: '(1) Poštovana profesorice, iskreno se izvinjavam što jučer nisam došla na konsultacije. Naime, imala sam hitan porodični problem. Da li bi bilo moguće dogovoriti novi termin? (2) Jarane, sorry, skroz sam zaboravila na nas jučer. Frka s porodicom. Častim te kahvom, ajd’ sutra?' }),
      P('presentation', { q: 'Explain in 1–2 minutes how people in your country address strangers, colleagues and friends, and compare it with Bosnian (Vi/ti, titles, first names). // Erkläre in 1–2 Minuten, wie man in deinem Land Fremde, Kollegen und Freunde anredet, und vergleiche mit dem Bosnischen. // 1–2 dakikada ülkenizde yabancılara, iş arkadaşlarına ve arkadaşlara nasıl hitap edildiğini anlatın ve Boşnakçayla karşılaştırın.', m: 'U Turskoj se starijima i nepoznatim ljudima obraćamo sa „siz“, slično bosanskom „Vi“. Kolege često oslovljavamo imenom uz „bej“ ili „hanım“, što zvuči uljudno, ali ne previše službeno. Rekla bih da je u Bosni prelazak na „ti“ brži: već nakon jedne kahve ljudi često kažu „ajmo na ti“. S druge strane, prema profesorima i u administraciji i ovdje se strogo drži „Vi“. Najveća razlika, čini mi se, je u tome što se u Bosni češće koristi vokativ, na primjer „gospodine Kovačeviću“.' }, { rubric: ['task', 'coherence', 'vocabulary', 'formality'] }),
      C('appropriate_response', RESP('Ajmo na ti, može?'), ['Može, s veseljem!', 'Poštovani, slažem se.', 'Ne razumijem pitanje.'], 0),
    ],
  },
  10: {
    i: 'Review: registers, discourse markers, hedging, colloquial Sarajevo speech. // Wiederholung: Register, Diskursmarker, Abschwächung, Sarajevoer Umgangssprache. // Tekrar: üsluplar, söylem belirleyicileri, yumuşatma, Saraybosna ağzı.',
    r: '*', xm: 6,
    s: [
      s('Dakle, ako sam Vas dobro razumio, rok se ipak može produžiti?', 'So, if I understood you correctly, the deadline can be extended after all? // Wenn ich Sie richtig verstanden habe, kann die Frist also doch verlängert werden? // Yani sizi doğru anladıysam süre yine de uzatılabilir mi?', 'Dakle', { alt: ['Dakle, ako sam Vas dobro razumjela, rok se ipak može produžiti?'] }),
    ],
    xa: 'o0 d0',
    x: [
      Z('fill_blank', 'Nisam stigao na sastanak. ___, voz je kasnio sat vremena.', ['Naime :: Naime,Dakle,Štaviše'], 'I didn’t make it to the meeting. You see, the train was an hour late. // Ich habe es nicht zur Besprechung geschafft. Der Zug hatte nämlich eine Stunde Verspätung. // Toplantıya yetişemedim. Şöyle ki, tren bir saat gecikti.', { i: I2.gap }),
      I('grammar_correction', 'Correct the register (email to a ministry): “Ćao, šaljem vam papire, fala!” // Korrigiere das Register (Mail an ein Ministerium): // Üslubu düzeltin (bakanlığa e-posta):', 'Poštovani, u prilogu Vam šaljem dokumente. Hvala.|Poštovani, u prilogu Vam dostavljam dokumente. Unaprijed zahvaljujem.|Poštovani, u prilogu Vam šaljem dokumente. Unaprijed zahvaljujem.'),
      C('listen_select', 'What does Amra want? // Was möchte Amra? // Amra ne istiyor?', ['to move the meeting // die Besprechung verschieben // toplantıyı ertelemek', 'to cancel the project // das Projekt absagen // projeyi iptal etmek', 'a pay rise // eine Gehaltserhöhung // zam'], 0, { i: LISTEN, a: 'Dobar dan, kolege. Rekla bih da nam je četvrtak ipak prerano za sastanak – naime, podaci još nisu stigli. Predložila bih da ga pomjerimo za ponedjeljak, ako se svi slažete.' }),
      C('synonym_selection', 'ustvari', ['zapravo', 'naime', 'štaviše'], 0, { i: I2.syn }),
      R('free_conversation', 'A new colleague from Sarajevo asks you how formal people are in your country and at your workplace. Talk for 3–4 turns. // Eine neue Kollegin aus Sarajevo fragt, wie formell man in deinem Land ist. // Saraybosnalı yeni bir iş arkadaşı ülkenizde ve iş yerinizde insanların ne kadar resmî olduğunu soruyor.', [
        ['Amra', 'Reci mi, kod vas na poslu – svi su na „ti“ ili se ipak persirate?', 'Tell me, at your work – is everyone on first-name terms, or do you use the formal “you”? // Sag mal, bei euch auf der Arbeit – duzen sich alle, oder siezt ihr euch? // Söylesene, sizin iş yerinde herkes “sen” mi diyor, yoksa “siz” mi kullanıyorsunuz?'],
        ['Ti', '…', true],
        ['Amra', 'Zanimljivo. A kako oslovljavate šefa?', 'Interesting. And how do you address your boss? // Interessant. Und wie redet ihr den Chef an? // İlginç. Peki patronunuza nasıl hitap ediyorsunuz?'],
        ['Ti', '…', true],
      ]),
    ],
  },
};
