// C1 c26 Porodično pravo – Family law: legal style, gender-sensitive language, legal conditionals. Cases and people are invented.
const { v, n, vb, s, dl, C, Z, I, O, M, K, W, P, R, gn, LISTEN, rd2, qt, qm, qi, qs, qv, I3, FIC, ck3, R4 } = require('./x');

module.exports = {
  1: {
    i: 'Family-law vocabulary: custody, maintenance, divorce, guardianship, social-work centre, protective measure. // Familienrechtlicher Wortschatz. // Aile hukuku kelimeleri.',
    r: 'roditeljsko-odsustvo advokat',
    v: [
      n('starateljstvo', 'n', null, 'guardianship // die Vormundschaft // vasilik'),
      n('roditeljsko staranje', 'n', null, 'parental care (custody) // die elterliche Sorge // velayet', { n: 'Also roditeljsko pravo (older usage). // Auch roditeljsko pravo. // roditeljsko pravo da denir.' }),
      n('izdržavanje', 'n', null, 'maintenance|support (financial) // der Unterhalt // nafaka|geçim desteği', { n: 'Colloquially alimentacija. // Umgangssprachlich alimentacija. // Halk dilinde alimentacija.' }),
      n('razvod braka', 'm', null, 'divorce // die Scheidung // boşanma'),
      n('vanbračna zajednica', 'f', 'vanbračne zajednice', 'cohabitation (non-marital union) // die nichteheliche Lebensgemeinschaft // evlilik dışı birliktelik'),
      n('centar za socijalni rad', 'm', 'centri za socijalni rad', 'social-work centre // das Sozialamt|Jugendamt // sosyal hizmet merkezi'),
      n('zaštitna mjera', 'f', 'zaštitne mjere', 'protective measure (e.g. restraining order) // die Schutzmaßnahme // koruma tedbiri'),
      n('hraniteljstvo', 'n', null, 'foster care // die Pflegeelternschaft // koruyucu ailelik'),
      n('usvojenje', 'n', null, 'adoption // die Adoption // evlat edinme'),
      v('najbolji interes djeteta', 'phrase', 'the best interests of the child // das Kindeswohl // çocuğun yüksek yararı'),
    ],
    s: [
      s('U svim odlukama o roditeljskom staranju sud mora voditi računa o najboljem interesu djeteta.', 'In all decisions on parental care the court must take into account the best interests of the child. // Bei allen Sorgerechtsentscheidungen ist das Kindeswohl maßgeblich. // Velayetle ilgili tüm kararlarda mahkeme çocuğun yüksek yararını gözetmelidir.', 'najboljem interesu djeteta'),
      s('Nakon razvoda braka otac je obavezan plaćati izdržavanje za dvoje djece.', 'After the divorce the father is obliged to pay maintenance for two children. // Nach der Scheidung muss der Vater Unterhalt zahlen. // Boşanmadan sonra baba iki çocuk için nafaka ödemekle yükümlü.', 'izdržavanje'),
    ],
    xa: 'o0 t1 d1',
    x: [
      M('definition_matching', [['izdržavanje', 'novčana obaveza za troškove života djeteta ili supružnika'], ['hraniteljstvo', 'smještaj djeteta u drugu porodicu radi brige'], ['usvojenje', 'trajno zasnivanje odnosa roditelja i djeteta'], ['zaštitna mjera', 'odluka kojom se žrtva štiti od nasilnika']], { i: I3.def }),
      K('word_categorization', [['marriage & partnership // Ehe & Partnerschaft // evlilik ve birliktelik', ['razvod braka', 'vanbračna zajednica', 'bračni ugovor']], ['children // Kinder // çocuklar', ['roditeljsko staranje', 'izdržavanje', 'usvojenje', 'hraniteljstvo']]]),
      C('vocabulary_in_context', 'Mišljenje o tome s kim će dijete živjeti sudu često daje ___.', ['centar za socijalni rad', 'zaštitna mjera', 'vanbračna zajednica'], 0),
      C('synonym_selection', 'izdržavanje (djeteta) ≈ ?', ['alimentacija', 'starateljstvo', 'usvojenje'], 0, { i: I3.syn }),
    ],
  },
  2: {
    i: 'Read an explanatory article about maternity and parental leave. // Lies einen Artikel über Mutterschafts- und Elternurlaub. // Doğum ve ebeveyn izni üzerine bir yazı okuyun.',
    v: [
      n('porodiljsko odsustvo', 'n', null, 'maternity leave // der Mutterschaftsurlaub // doğum izni', { n: 'Colloquially porodiljsko. // Umgangssprachlich porodiljsko. // Halk dilinde porodiljsko.' }),
      n('naknada plate', 'f', null, 'salary compensation // die Lohnersatzleistung // maaş ödeneği'),
    ],
    rd: rd2('Ko čuva bebu?', 'article',
      'Porodiljsko odsustvo je pravo zaposlene majke da nakon rođenja djeteta određeno vrijeme odsustvuje s posla, uz zadržavanje radnog mjesta i, u pravilu, uz neku vrstu naknade plate. U Bosni i Hercegovini trajanje odsustva, visina naknade i način isplate uređeni su propisima entiteta, a u Federaciji i kantona, pa se uslovi razlikuju zavisno od toga gdje roditelji žive. Upravo te razlike često se navode u javnim raspravama kao nepravedne.\n\nSve više se govori i o roditeljskom odsustvu – pravu koje može koristiti i otac. Zakoni u regiji to uglavnom omogućavaju, ali očevi ga u praksi rijetko koriste. Razlozi su različiti: niža naknada, strah od reakcije poslodavca, ali i duboko ukorijenjeno uvjerenje da je briga o maloj djeci „ženski posao“.\n\nU nekim evropskim zemljama uveden je dio odsustva koji je rezervisan za oca i koji propada ako ga on ne iskoristi. Zagovornici takvog modela ističu da on doprinosi ravnopravnosti na tržištu rada i jačoj vezi očeva s djecom. Kritičari smatraju da država ne bi trebala porodicama propisivati kako da se organizuju.\n\nRasprava, dakle, nije samo pravna, nego i kulturna. Pitanje „ko čuva bebu?“ zapravo je pitanje kakvo društvo želimo: ono u kojem je roditeljstvo zajednička odgovornost ili ono u kojem se ona podrazumijeva samo za jednog roditelja.',
      [['odsustvovati', 'to be absent (on leave) // abwesend sein // izinli olmak'], ['zadržavanje', 'retention // die Beibehaltung // korunma'], ['propasti', 'to lapse|be lost // verfallen // yanmak (hak)'], ['ravnopravnost', 'equality // die Gleichberechtigung // eşitlik'], ['podrazumijevati se', 'to be taken for granted // als selbstverständlich gelten // doğal sayılmak']],
      [
        qi('Šta je glavna tema teksta?', ['porodiljsko i roditeljsko odsustvo kao pravno i kulturno pitanje', 'kako se pravi kolica za bebe', 'porezi na plate'], 0),
        qs('Ko uređuje trajanje i naknadu porodiljskog u BiH prema tekstu?', ['entiteti, a u Federaciji i kantoni', 'samo država', 'poslodavci'], 0),
        qm('Zašto očevi rijetko koriste roditeljsko odsustvo?', ['zbog niže naknade, straha od poslodavca i tradicionalnih uvjerenja', 'jer je zabranjeno', 'jer ne vole djecu'], 0),
        qt('Tekst tvrdi da svi podržavaju model odsustva rezervisanog za oca.', 1),
        qv('„Dio odsustva propada“ znači da …', ['se gubi ako se ne iskoristi', 'se udvostručuje', 'prelazi na baku'], 0),
      ]),
    x: [
      M('match_headings', [['1. pasus', 'definicija i razlike u propisima'], ['2. pasus', 'roditeljsko odsustvo i očevi'], ['3. pasus', 'evropski model i argumenti'], ['4. pasus', 'šire društveno pitanje']], { i: I3.head }),
      C('mc_comprehension', 'What do critics of the reserved fathers’ quota argue? // Was sagen die Kritiker? // Eleştirmenler ne diyor?', ['the state should not prescribe how families organise themselves // der Staat soll nichts vorschreiben // devlet ailelere nasıl organize olacaklarını dayatmamalı', 'fathers earn too little // Väter verdienen zu wenig // babalar az kazanır', 'mothers don’t want leave // Mütter wollen nicht // anneler izin istemez'], 0),
    ],
  },
  3: {
    i: 'Gender-sensitive forms in legal and official texts: građani i građanke, podnosilac/podnositeljica zahtjeva. // Geschlechtergerechte Formen. // Cinsiyete duyarlı biçimler.',
    v: [
      v('rodno osjetljiv jezik', 'phrase', 'gender-sensitive language // geschlechtergerechte Sprache // cinsiyete duyarlı dil'),
      n('podnositeljica zahtjeva', 'f', 'podnositeljice zahtjeva', 'applicant (f.) // die Antragstellerin // başvuran (kadın)'),
      v('generički muški rod', 'phrase', 'generic masculine // das generische Maskulinum // genel eril biçim'),
    ],
    s: [
      s('Pozivaju se svi građani i građanke da učestvuju u javnoj raspravi.', 'All citizens (men and women) are invited to take part in the public consultation. // Alle Bürgerinnen und Bürger sind eingeladen … // Tüm kadın ve erkek vatandaşlar kamuoyu istişaresine katılmaya davet ediliyor.', 'građani i građanke'),
      s('Podnosilac odnosno podnositeljica zahtjeva dužan je priložiti izvod iz matične knjige.', 'The applicant (m./f.) must attach an extract from the civil register. // Der Antragsteller bzw. die Antragstellerin … // Başvuran (erkek/kadın) nüfus kaydı örneği eklemekle yükümlüdür.', 'podnositeljica zahtjeva'),
    ],
    g: gn('bs-g-gender-sensitive-language', 'Gender-sensitive language in official texts uses: paired forms (građani i građanke, učenici i učenice), slash or “odnosno” forms (podnosilac/podnositeljica, podnosilac odnosno podnositeljica zahtjeva), feminine titles (ministrica, sutkinja, advokatica, direktorica), and neutral wording (osoba koja podnosi zahtjev, zaposleni). Many legal texts include a clause that grammatical masculine forms apply to all genders. Agreement must follow the chosen form: Sutkinja je odlučila … . Practice varies between institutions; consistency within one document is essential. // Geschlechtergerechte Sprache: Paarformen, Schrägstrich/„odnosno“, feminine Titel (ministrica, sutkinja), neutrale Formulierungen; Generalklausel; Kongruenz beachten; im Dokument einheitlich. // Cinsiyete duyarlı dil: çift biçimler, eğik çizgi/“odnosno”, dişil unvanlar (ministrica, sutkinja), tarafsız ifadeler; genel madde; uyum; belge içinde tutarlılık.',
      [['Sutkinja je presudu donijela nakon saslušanja oba roditelja.', 'The judge (f.) delivered the judgment after hearing both parents. // Die Richterin fällte das Urteil … // Hâkime her iki ebeveyni dinledikten sonra kararını verdi.']]),
    xa: 'o1 t0',
    x: [
      M('word_matching', [['sudija', 'sutkinja'], ['advokat', 'advokatica'], ['ministar', 'ministrica'], ['podnosilac', 'podnositeljica']], { i: 'Match masculine and feminine forms. // Maskulin ↔ feminin. // Eril ↔ dişil.' }),
      I('sentence_transformation', 'Gender-sensitive: “Svi učenici trebaju donijeti saglasnost roditelja.” // Geschlechtergerecht. // Cinsiyete duyarlı.', 'Svi učenici i učenice trebaju donijeti saglasnost roditelja.|Sve učenice i učenici trebaju donijeti saglasnost roditelja.'),
      C('correct_sentence_selection', 'Which agreement is correct? // Welche Kongruenz stimmt? // Hangi uyum doğru?', ['Ministrica je potpisala odluku.', 'Ministrica je potpisao odluku.', 'Ministar je potpisala odluku.'], 0),
      Z('fill_blank', 'Zahtjev podnosi roditelj, ___ staratelj djeteta.', ['odnosno :: odnosno,ali,jer'], 'The application is submitted by the parent or the child’s guardian. // … bzw. der Vormund … // Başvuruyu ebeveyn ya da çocuğun vasisi yapar.'),
    ],
  },
  4: {
    i: 'Listen to an invented family lawyer explaining a custody procedure. // Hör eine erfundene Familienanwältin. // Uydurma bir aile avukatını dinleyin.',
    v: [
      n('sporazumni razvod', 'm', null, 'divorce by mutual consent // die einvernehmliche Scheidung // anlaşmalı boşanma'),
      n('postupak posredovanja', 'm', null, 'mediation procedure // das Vermittlungsverfahren // arabuluculuk süreci'),
    ],
    s: [
      s('Prije razvoda roditelji s djecom obično moraju proći postupak posredovanja.', 'Before divorce, parents with children usually have to go through a mediation procedure. // Vor der Scheidung ist meist eine Vermittlung vorgeschrieben. // Boşanmadan önce çocuklu ebeveynlerin genellikle arabuluculuk sürecinden geçmesi gerekir.', 'postupak posredovanja'),
    ],
    xa: 'd0',
    x: [
      C('extended_listening', 'What does the lawyer advise parents first? // Was rät die Anwältin zuerst? // Avukat önce ne öneriyor?', ['to try to agree, because a joint agreement is usually better for the child // sich einigen // anlaşmaya çalışmalarını, çünkü ortak anlaşma çocuk için genelde daha iyidir', 'to go to court immediately // sofort vor Gericht // hemen mahkemeye gitmelerini', 'to move abroad // ins Ausland // yurt dışına taşınmalarını'], 0, { i: LISTEN, a: 'Ovo je izmišljen razgovor s izmišljenom advokaticom; postupci se razlikuju po entitetima. – Kad mi dođu roditelji koji se razvode, prvo im kažem: ako ikako možete, dogovorite se. Sporazum o tome s kim će dijete živjeti, koliko često će viđati drugog roditelja i koliko iznosi izdržavanje, sud će najčešće prihvatiti ako je u najboljem interesu djeteta. Ako se ne dogovore, sud odlučuje, uz mišljenje centra za socijalni rad. Tada postupak traje duže, a dijete je pod većim stresom. – A ako jedan roditelj ne plaća izdržavanje? – Onda se može tražiti prinudno izvršenje, a u težim slučajevima to je i krivično djelo.' }),
      M('listen_match', [['sporazum roditelja', 'sud ga najčešće prihvata'], ['nema sporazuma', 'sud odlučuje uz mišljenje centra'], ['neplaćanje izdržavanja', 'prinudno izvršenje'], ['teži slučajevi', 'krivično djelo']], { i: LISTEN, a: 'Sporazum roditelja sud najčešće prihvata. Ako ga nema, sud odlučuje uz mišljenje centra za socijalni rad. Kod neplaćanja izdržavanja traži se prinudno izvršenje, a u težim slučajevima to je krivično djelo.' }),
      C('speaker_intention', 'Why does the lawyer begin with “ako ikako možete, dogovorite se”? // Warum dieser Anfang? // Neden böyle başlıyor?', ['to prioritise the child’s wellbeing over conflict // Kindeswohl vor Konflikt // çocuğun iyiliğini çatışmanın önüne koymak için', 'to earn more money // um mehr zu verdienen // daha çok kazanmak için', 'because courts are closed // Gerichte geschlossen // mahkemeler kapalı olduğu için'], 0, { a: 'Ako ikako možete, dogovorite se.' }),
      I('listen_type', I3.listen, 'Sud odlučuje uz mišljenje centra za socijalni rad.', { a: 'Sud odlučuje uz mišljenje centra za socijalni rad.' }),
    ],
  },
  5: {
    i: 'Legal conditionals: u slučaju da, ukoliko, ako … ne, pod uslovom da. // Rechtliche Bedingungssätze. // Hukuki koşul cümleleri.',
    r: 'u-slucaju-da pod-uslovom-da',
    v: [
      v('ukoliko nije drugačije određeno', 'phrase', 'unless otherwise specified // sofern nicht anders bestimmt // aksi belirtilmedikçe', { reg: 'formal' }),
    ],
    s: [
      s('U slučaju da roditelji ne postignu sporazum, o izdržavanju odlučuje sud.', 'In the event that the parents do not reach an agreement, the court decides on maintenance. // Für den Fall, dass die Eltern sich nicht einigen … // Ebeveynler anlaşmaya varamazsa nafakaya mahkeme karar verir.', 'U slučaju da'),
      s('Dijete može putovati s jednim roditeljem pod uslovom da drugi roditelj da pisanu saglasnost.', 'The child may travel with one parent provided that the other parent gives written consent. // … unter der Bedingung schriftlicher Zustimmung. // Çocuk, diğer ebeveynin yazılı onay vermesi şartıyla bir ebeveynle seyahat edebilir.', 'pod uslovom da'),
    ],
    g: gn('bs-g-legal-style', 'Legal conditions are expressed with: ako / ukoliko + present (general rule: Ukoliko roditelj ne plaća …), u slučaju da + present (contingency: U slučaju da se roditelji ne dogovore …), pod uslovom da (proviso), osim ako / izuzev ako (exception), ukoliko nije drugačije određeno (default clause). Consequences use the present tense with obligation or authority: sud odlučuje, roditelj je dužan, organ može. Avoid the colloquial kad bi … in legal texts. Nominal variants: u slučaju nepostizanja sporazuma (= u slučaju da se sporazum ne postigne). // Rechtliche Bedingungen: ako/ukoliko + Präsens, u slučaju da, pod uslovom da, osim ako, ukoliko nije drugačije određeno; Rechtsfolge im Präsens (sud odlučuje, dužan je). Nominal: u slučaju nepostizanja sporazuma. // Hukuki koşullar: ako/ukoliko + şimdiki zaman, u slučaju da, pod uslovom da, osim ako, ukoliko nije drugačije određeno; sonuç şimdiki zamanda (sud odlučuje, dužan je). İsim biçimi: u slučaju nepostizanja sporazuma.',
      [['U slučaju nepostizanja sporazuma, odluku donosi nadležni sud.', 'If no agreement is reached, the competent court decides. // Bei Nichteinigung entscheidet das zuständige Gericht. // Anlaşma sağlanamaması durumunda kararı yetkili mahkeme verir.']]),
    xa: 'o0 t1',
    x: [
      I('sentence_transformation', 'Nominal: “U slučaju da roditelj ne plati izdržavanje …” → U slučaju ___ … // Nominal. // İsim biçimi.', 'U slučaju neplaćanja izdržavanja …|U slučaju neplaćanja izdržavanja'),
      Z('multiple_blanks', '___ nije drugačije određeno, dijete živi s majkom, ___ uslovom da je to u njegovom interesu.', ['Ukoliko :: Ukoliko,Ukoliko da,Kad bi', 'pod :: pod,na,u'], 'Unless otherwise determined, the child lives with the mother, provided that this is in its interest. // Sofern nicht anders bestimmt … // Aksi belirlenmedikçe çocuk annesiyle yaşar, bunun onun yararına olması şartıyla.'),
      C('correct_sentence_selection', 'Which fits a legal text? // Was passt in einen Rechtstext? // Hukuk metnine hangisi uyar?', ['Ukoliko roditelj ne izvršava obavezu, sud može izreći mjeru.', 'Kad bi roditelj ne plaćao, sud bi možda nešto uradio.', 'Ako tata ne plati, ide na sud, ono.'], 0),
      K('word_categorization', [['condition // Bedingung // koşul', ['ako', 'ukoliko', 'u slučaju da']], ['proviso // Vorbehalt // şart', ['pod uslovom da', 'uz uslov da']], ['exception // Ausnahme // istisna', ['osim ako', 'izuzev ako']]]),
    ],
  },
  6: {
    i: 'Mediating a family dispute about holidays and visits (invented). // Vermittlung in einem Familienstreit (erfunden). // Bir aile anlaşmazlığında arabuluculuk.',
    v: [
      n('medijatorica', 'f', 'medijatorice', 'mediator (f.) // die Mediatorin // arabulucu (kadın)', { n: 'm. medijator; also posrednik. // m. medijator. // Erkek: medijator.' }),
      v('naizmjenično', 'adverb', 'alternately|in turns // abwechselnd // dönüşümlü olarak'),
    ],
    d: dl('Medijacija // Mediation // Arabuluculuk', 'Separated parents Nermin and Ana with a mediator; names invented. // Getrennte Eltern mit Mediatorin. // Ayrılmış ebeveynler ve arabulucu.', [
      ['Medijatorica', 'Danas razgovaramo o praznicima i ljetnom raspustu. Molim vas da govorite o tome šta je dobro za Selmu, a ne o prošlosti.', 'Today we’re talking about holidays and the summer break. Please talk about what’s good for Selma, not about the past. // Heute geht es um Ferien … bitte darüber, was gut für Selma ist. // Bugün bayramlar ve yaz tatili hakkında konuşuyoruz. Lütfen geçmişi değil, Selma için neyin iyi olduğunu konuşun.'],
      ['Nermin', 'Ja bih htio da Selma Bajram uvijek provodi kod moje porodice. To nam je važno.', 'I would like Selma to always spend Bajram with my family. It’s important to us. // Ich möchte, dass Selma Bajram immer bei meiner Familie verbringt. // Selma’nın Bayramı hep benim ailemle geçirmesini isterim. Bizim için önemli.'],
      ['Ana', 'A meni je važno da bude sa mnom za Božić i Novu godinu. Ne želim da bira između nas.', 'And it’s important to me that she’s with me for Christmas and New Year. I don’t want her to choose between us. // Mir ist Weihnachten und Neujahr wichtig … // Benim için de Noel’de ve yılbaşında benimle olması önemli. Aramızda seçim yapmasını istemiyorum.'],
      ['Medijatorica', 'Čujem da je oboma važno da Selma zadrži obje tradicije. To je zapravo zajednički cilj. Šta biste rekli da praznike provodi naizmjenično ili da se dani podijele?', 'I hear that it’s important to both of you that Selma keeps both traditions. That’s actually a shared goal. What would you say to her spending holidays alternately or splitting the days? // Ihnen beiden ist wichtig, dass Selma beide Traditionen behält … abwechselnd? // Her ikinizin de Selma’nın iki geleneği korumasını önemsediğini duyuyorum. Bu aslında ortak bir hedef …'],
      ['Nermin', 'Može prvi dan Bajrama kod nas, a drugi kod Ane, ako i za Božić bude isto.', 'The first day of Bajram with us and the second with Ana is OK, if it’s the same for Christmas. // Erster Tag bei uns, zweiter bei Ana … // Bayramın ilk günü bizde, ikinci günü Ana’da olabilir, Noel için de aynısı olursa.'],
      ['Ana', 'Pristajem. I neka Selma kaže šta ona misli – ima dvanaest godina.', 'I agree. And let Selma say what she thinks – she’s twelve. // Einverstanden. Und Selma soll mitreden – sie ist zwölf. // Kabul ediyorum. Selma da ne düşündüğünü söylesin – on iki yaşında.'],
    ]),
    x: [
      C('dialogue_comprehension', 'What shared goal does the mediator identify? // Welches gemeinsame Ziel? // Arabulucu hangi ortak hedefi belirliyor?', ['that Selma keeps both traditions // dass Selma beide Traditionen behält // Selma’nın iki geleneği de korması', 'that Selma lives abroad // im Ausland // yurt dışında yaşaması', 'that the parents reunite // Versöhnung // ebeveynlerin barışması'], 0),
      C('speaker_intention', 'What technique does the mediator use with “Čujem da je oboma važno …”? // Welche Technik? // Hangi teknik?', ['reframing positions as a common interest // Positionen als gemeinsames Interesse umdeuten // pozisyonları ortak çıkar olarak yeniden çerçeveleme', 'taking one side // Partei ergreifen // taraf tutma', 'ending the session // beenden // oturumu bitirme'], 0),
      R('roleplay', 'You are a mediator. Two siblings argue over who looks after their elderly mother. Reframe their positions, find a shared interest and suggest a trial arrangement. // Du bist Mediator. // Arabulucu sizsiniz.', [
        ['Brat', 'Ja radim cijeli dan, ne mogu svaki dan kod mame.', 'I work all day, I can’t go to Mum every day. // Ich arbeite den ganzen Tag. // Bütün gün çalışıyorum, her gün anneme gidemem.'],
        ['Sestra', 'A ja mogu? I ja imam djecu i posao!', 'And I can? I have children and a job too! // Und ich? Ich habe auch Kinder und Arbeit! // Ben gidebilir miyim sanki? Benim de çocuklarım ve işim var!'],
        ['Ti', '…', true],
        ['Brat', 'Mogao bih vikendom, i plaćati dio za njegovateljicu.', 'I could do weekends and pay part of a carer. // Ich könnte am Wochenende … // Hafta sonları gelebilirim ve bakıcının bir kısmını ödeyebilirim.'],
        ['Ti', '…', true],
      ]),
    ],
  },
  7: {
    i: 'Culture: the family in change. // Kultur: Familie im Wandel. // Kültür: değişen aile.',
    v: [
      n('višegeneracijska porodica', 'f', null, 'multigenerational family // die Mehrgenerationenfamilie // çok kuşaklı aile'),
      n('samohrani roditelj', 'm', 'samohrani roditelji', 'single parent // der/die Alleinerziehende // tek ebeveyn', { n: 'f. samohrana majka. // f. samohrana majka. // Kadın: samohrana majka.' }),
    ],
    c: 'Family life in Bosnia and Herzegovina has changed considerably over recent decades. Traditionally, many households were multigenerational, and grandparents often still play a major role in childcare. At the same time, people tend to marry and have children later, more young adults emigrate, and the number of single-parent and smaller households has grown. Emigration and the war years have separated many families geographically, so that relationships are maintained across borders through visits and digital communication. Mixed marriages between members of different communities, common in urban areas before the 1990s, are a recurring topic of public discussion. Family law is regulated at entity level (and in Brčko District), and social-work centres play a central role in child protection. (General trends; to be checked by a reviewer; no statistics given.) // Das Familienleben in BiH hat sich stark verändert: früher oft Mehrgenerationenhaushalte, Großeltern bis heute wichtig für die Kinderbetreuung; heute spätere Heirat und Elternschaft, mehr Auswanderung junger Erwachsener, mehr Alleinerziehende und kleinere Haushalte. Auswanderung und Krieg trennten viele Familien geografisch. Mischehen, vor den 1990ern in Städten häufig, sind ein wiederkehrendes Thema. Familienrecht ist auf Entitätsebene (und im Distrikt Brčko) geregelt; Sozialzentren spielen im Kinderschutz eine zentrale Rolle. (Zu prüfen; keine Statistik.) // Bosna-Hersek’te aile hayatı son on yıllarda büyük ölçüde değişti: geleneksel olarak birçok hane çok kuşaklıydı ve büyükanne-büyükbabalar çocuk bakımında hâlâ büyük rol oynuyor. Aynı zamanda insanlar daha geç evlenip çocuk sahibi oluyor, daha fazla genç göç ediyor, tek ebeveynli ve küçük haneler arttı. Göç ve savaş yılları birçok aileyi coğrafi olarak ayırdı. 1990’lardan önce şehirlerde yaygın olan karma evlilikler tekrar eden bir tartışma konusudur. Aile hukuku entite düzeyinde (ve Brčko Bölgesi’nde) düzenlenir; sosyal hizmet merkezleri çocuk korumada merkezi rol oynar. (Kontrol edilmelidir; istatistik verilmedi.)',
    s: [
      s('Bake i djedovi i danas često čuvaju unuke dok su roditelji na poslu.', 'Grandmothers and grandfathers still often look after grandchildren while the parents are at work. // Großeltern betreuen oft die Enkel. // Büyükanne ve büyükbabalar bugün de ebeveynler işteyken torunlara sıkça bakıyor.', 'čuvaju unuke'),
    ],
    xa: 't0 r0',
    x: [
      C('main_idea', 'Which trend is NOT mentioned? // Welcher Trend wird NICHT genannt? // Hangi eğilimden söz edilmiyor?', ['a sharp rise in birth rates // stark steigende Geburtenrate // doğum oranında keskin artış', 'later marriage // spätere Heirat // geç evlilik', 'more emigration // mehr Auswanderung // daha fazla göç'], 0),
      C('specific_information', 'At which level is family law regulated? // Auf welcher Ebene? // Aile hukuku hangi düzeyde düzenlenir?', ['entity level and Brčko District // Entitäten und Brčko // entite düzeyi ve Brčko', 'municipal level only // nur Gemeinden // yalnızca belediye', 'EU level // EU // AB düzeyi'], 0),
      W('open_question', 'How has the family changed in your country in the last 30 years? Use gender-sensitive language (80–110 words). // Wie hat sich die Familie verändert? // Ülkenizde aile nasıl değişti?', 80, 110, 'U Austriji se porodica u posljednjih trideset godina znatno promijenila. Sve je više vanbračnih zajednica, a i samohranih majki i očeva. Očevi češće koriste roditeljsko odsustvo nego ranije, iako i dalje mnogo rjeđe od majki. Čini mi se da su bake i djedovi manje uključeni u svakodnevnu brigu o djeci nego u Bosni, jer često žive daleko. S druge strane, država nudi više vrtića, pa roditelji i roditeljice lakše usklađuju posao i porodicu.', ck3('nuance', 'len'), { rubric: ['task', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  8: {
    i: 'Write an argumentative essay (280–330 words): should part of parental leave be reserved for fathers? // Argumentativer Essay. // Tartışmacı deneme.',
    v: [
      v('ravnopravna podjela', 'phrase', 'equal division // die gleichberechtigte Aufteilung // eşit paylaşım'),
      v('ne može se zanemariti', 'phrase', 'cannot be ignored // ist nicht zu vernachlässigen // göz ardı edilemez', { reg: 'formal' }),
    ],
    s: [
      s('Ne može se zanemariti činjenica da ravnopravna podjela brige utiče i na karijere žena.', 'The fact cannot be ignored that an equal division of care also affects women’s careers. // Es ist nicht zu vernachlässigen … // Bakımın eşit paylaşımının kadınların kariyerlerini de etkilediği gerçeği göz ardı edilemez.', 'Ne može se zanemariti'),
    ],
    xa: 't0',
    x: [
      W('essay', 'Write an argumentative essay (280–330 words): “Treba li dio roditeljskog odsustva biti rezervisan samo za očeve?” Present both sides fairly, use legal conditionals (u slučaju da, pod uslovom da) and gender-sensitive forms, and reach a qualified conclusion. No invented statistics presented as real. // Essay (280–330 Wörter). // Deneme (280–330 kelime).', 280, 330,
        'Treba li dio roditeljskog odsustva biti rezervisan samo za očeve?\n\nU mnogim zemljama roditeljsko odsustvo formalno mogu koristiti i majke i očevi, ali u praksi ga uglavnom koriste majke. Zbog toga se sve češće predlaže model po kojem bi određen dio odsustva bio rezervisan za oca i propao bi u slučaju da ga on ne iskoristi.\n\nZagovornici takvog rješenja ističu nekoliko argumenata. Prvo, očevi bi time dobili jasan signal da se od njih očekuje briga o djeci, a ne samo „pomoć“. Drugo, ravnopravnija podjela odsustva mogla bi smanjiti razlike u karijerama i platama između žena i muškaraca, jer poslodavci ne bi samo kod zaposlenica „računali“ s odsustvom. Treće, istraživanja u nekim zemljama upućuju na to da očevi koji su bili na odsustvu i kasnije više učestvuju u odgoju.\n\nKritičari, s druge strane, upozoravaju da država ne bi trebala porodicama nametati kako da organizuju život. Neke porodice imaju razloge zbog kojih je praktičnije da kod kuće ostane majka – na primjer, dojenje ili razlike u prihodima. Ukoliko je naknada niska, mnoge porodice jednostavno ne bi mogle priuštiti da otac bude kod kuće, pa bi dio odsustva propao, a dijete ne bi ništa dobilo.\n\nOba argumenta imaju težinu. Čini mi se da bi rezervisani dio odsustva imao smisla pod uslovom da je naknada dovoljno visoka i da je predviđena određena fleksibilnost, na primjer mogućnost korištenja u dijelovima. U tom slučaju, očevi bi dobili stvarnu šansu, a porodice ne bi bile kažnjene.\n\nZaključno, smatram da rezervisani dio odsustva sam po sebi neće promijeniti društvo, ali može biti važan korak ka tome da roditeljstvo postane zaista zajednička odgovornost majki i očeva.',
        ck3('bal', 'counter', 'nuance', 'len'), { rubric: ['task', 'structure', 'coherence', 'vocabulary', 'grammar'] }),
    ],
  },
  9: {
    i: 'Debate: “Should children aged 12+ have a say in custody decisions?” // Debatte über Mitspracherecht von Kindern. // Münazara.',
    v: [
      v('pravo djeteta da bude saslušano', 'phrase', 'the child’s right to be heard // das Recht des Kindes auf Anhörung // çocuğun dinlenilme hakkı'),
      v('replika na izlaganje', 'phrase', 'rebuttal (reply to a speech) // die Erwiderung // karşılık'),
    ],
    s: [
      s('Pravo djeteta da bude saslušano ne znači da dijete samo donosi odluku.', 'The child’s right to be heard does not mean that the child makes the decision alone. // Anhörung heißt nicht Entscheidung. // Çocuğun dinlenilme hakkı kararı tek başına vermesi demek değildir.', 'Pravo djeteta da bude saslušano'),
    ],
    xa: 'r0',
    x: [
      R('interactive_conversation', 'Debate: argue FOR the motion “Djeca od 12 godina trebaju imati odlučujući glas u odlukama o staranju.” Then rebut your opponent. // Argumentiere dafür und erwidere. // Önerge lehine savunun ve karşılık verin.', [
        ['Moderator', 'Imate dvije minute za uvodno izlaganje.', 'You have two minutes for your opening statement. // Zwei Minuten Eröffnung. // Açılış konuşması için iki dakikanız var.'],
        ['Ti', '…', true],
        ['Protivnica', 'Dvanaestogodišnjak ne može procijeniti dugoročne posljedice, a roditelj ga može izmanipulisati.', 'A twelve-year-old cannot assess long-term consequences, and a parent can manipulate them. // Ein Zwölfjähriger kann Folgen nicht abschätzen … // On iki yaşındaki biri uzun vadeli sonuçları değerlendiremez ve bir ebeveyn onu manipüle edebilir.'],
        ['Ti', '…', true],
      ]),
      C('appropriate_response', 'A balanced closing remark: // Ausgewogener Schluss? // Dengeli kapanış?', ['Možda je rješenje da se mišljenje djeteta obavezno sasluša i ozbiljno uzme u obzir, ali da konačnu odluku donese sud.', 'Djeca uvijek znaju najbolje.', 'Djecu ne treba ništa pitati.'], 0),
    ],
  },
  10: {
    i: 'Review: family-law vocabulary, gender-sensitive forms, legal conditionals. // Wiederholung. // Tekrar.',
    r: '*', xm: 6,
    s: [
      s('U slučaju da se roditelji ne dogovore, sud odlučuje uz mišljenje centra za socijalni rad.', 'If the parents do not agree, the court decides with the opinion of the social-work centre. // Falls die Eltern sich nicht einigen … // Ebeveynler anlaşamazsa mahkeme sosyal hizmet merkezinin görüşüyle karar verir.', 'U slučaju da'),
    ],
    xa: 'o0 d0',
    x: [
      C('vocabulary_in_context', 'Smještaj djeteta u drugu porodicu radi brige zove se ___.', ['hraniteljstvo', 'usvojenje', 'starateljstvo'], 0),
      C('correct_sentence_selection', 'Which form is gender-sensitive and correct? // Was ist geschlechtergerecht und korrekt? // Hangisi cinsiyete duyarlı ve doğru?', ['Advokatica je podnijela žalbu.', 'Advokat je podnijela žalbu.', 'Advokatica je podnio žalbu.'], 0),
      Z('fill_blank', 'Dijete može promijeniti školu ___ uslovom da se oba roditelja slože.', ['pod :: pod,na,za'], 'The child may change school provided both parents agree. // … unter der Bedingung … // … şartıyla …'),
      I('translate_sentence', 'Translate: “the best interests of the child” // Übersetze. // Çevirin.', 'najbolji interes djeteta'),
      C('reverse_translation', '“divorce by mutual consent”', ['sporazumni razvod', 'razvod braka tužbom', 'vanbračna zajednica'], 0),
    ],
  },
};
