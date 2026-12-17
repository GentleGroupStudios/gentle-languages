const { C, Z, I, O, M, K } = require('../h');

module.exports = [
{
  id: 'de-g-relative-clauses', cat: 'clauses',
  title: 'Relative clauses // İlgi cümleleri (sıfat cümleleri) // Relativne rečenice',
  exp: {
    en: `A **relative clause** describes a noun: *die Wohnung, **die** ich gesehen **habe*** — the flat (that) I saw.

1. The relative pronoun takes **gender and number** from the noun it refers to …
2. … but its **case** from its role **inside** the relative clause.
3. The conjugated verb goes to the **end**, and there is always a **comma**.

| | m | f | n | pl |
|---|---|---|---|---|
| Nom. | der | die | das | die |
| Akk. | den | die | das | die |
| Dat. | dem | der | dem | **denen** |
| Gen. | dessen | deren | dessen | deren |

- *Der Vermieter, **der** sehr nett ist, …* (he is nice → Nom.)
- *Der Vermieter, **den** ich angerufen habe, …* (I called him → Akk.)
- *Der Vermieter, **dem** ich geschrieben habe, …* (I wrote to him → Dat.)

**Prepositions** come first: *die Stadt, **in der** ich wohne* — never at the end as in English (*the city I live in*). And unlike English, the pronoun can **never be left out**.`,
    tr: `**İlgi cümlesi** bir ismi niteler. Türkçede bunu **-an / -dığı** sıfat-fiilleriyle yaparız ve niteleyen kısım isimden **önce** gelir: *gördüğüm daire*. Almancada ise yan cümle ismin **arkasından** gelir: *die Wohnung, **die** ich gesehen **habe***.

1. İlgi zamiri **cinsiyet ve sayıyı** nitelediği isimden alır …
2. … ama **hâlini** yan cümle **içindeki** görevinden alır.
3. Çekimli fiil **sona** gider; önünde her zaman **virgül** vardır.

| | m | f | n | pl |
|---|---|---|---|---|
| Nom. | der | die | das | die |
| Akk. | den | die | das | die |
| Dat. | dem | der | dem | **denen** |
| Gen. | dessen | deren | dessen | deren |

- *Der Vermieter, **der** sehr nett ist, …* — çok nazik **olan** ev sahibi (Nom.)
- *Der Vermieter, **den** ich angerufen habe, …* — **aradığım** ev sahibi (Akk.)
- *Der Vermieter, **dem** ich geschrieben habe, …* — **yazdığım** ev sahibi (Dat.)

Türkçedeki *-an* çoğu zaman Nominativ'e, *-dığı* ise Akkusativ/Dativ'e karşılık gelir. **Edat** zamirin önüne gelir: *die Stadt, **in der** ich wohne* — **içinde yaşadığım** şehir.`,
    bs: `**Relativna rečenica** opisuje imenicu, kao u bosanskom s **koji, koja, koje**: *die Wohnung, **die** ich gesehen **habe*** — stan **koji** sam vidio.

Princip je isti kao u bosanskom:
1. Relativna zamjenica uzima **rod i broj** od imenice …
2. … a **padež** od svoje uloge **u relativnoj rečenici** (*čovjek **kojem** sam pisao* — dativ).
3. Razlika: konjugirani glagol ide **na kraj**, a zarez je obavezan.

| | m | f | n | pl |
|---|---|---|---|---|
| Nom. | der | die | das | die |
| Akk. | den | die | das | die |
| Dat. | dem | der | dem | **denen** |
| Gen. | dessen | deren | dessen | deren |

- *Der Vermieter, **der** sehr nett ist, …* — stanodavac **koji** je jako ljubazan
- *Der Vermieter, **den** ich angerufen habe, …* — stanodavac **kojeg** sam nazvao
- *Der Vermieter, **dem** ich geschrieben habe, …* — stanodavac **kojem** sam pisao

Pažnja: njemački nema poseban oblik za "što" kao opći veznik — *čovjek što sam ga vidio* nije moguće; uvijek *der/den/dem…*. **Prijedlog** dolazi ispred: *die Stadt, **in der** ich wohne* — grad **u kojem** živim.`,
  },
  rules: [
    ['Gender from the noun, case from the clause // Cinsiyet isimden, hâl yan cümleden // Rod od imenice, padež iz rečenice',
     'Ask: what role does the pronoun play in its own clause? // Sorun: zamir kendi cümlesinde hangi görevde? // Pitajte: koju ulogu zamjenica ima u svojoj rečenici?',
     [['Das ist die Kollegin, die mir geholfen hat.', 'That\'s the colleague who helped me. // Bu bana yardım eden meslektaşım. // To je koleginica koja mi je pomogla.'],
      ['Das ist die Kollegin, der ich geholfen habe.', 'That\'s the colleague I helped. // Bu benim yardım ettiğim meslektaşım. // To je koleginica kojoj sam pomogao.']]],
    ['Dative plural: denen // Dativ çoğul: denen // Dativ množine: denen',
     'Die Nachbarn, denen ich die Schlüssel gegeben habe … // Die Nachbarn, denen ich die Schlüssel gegeben habe … // Die Nachbarn, denen ich die Schlüssel gegeben habe …',
     [['Die Leute, mit denen ich arbeite, sind sehr nett.', 'The people I work with are very nice. // Birlikte çalıştığım insanlar çok iyi. // Ljudi s kojima radim su jako fini.']]],
    ['Preposition + relative pronoun // Edat + ilgi zamiri // Prijedlog + relativna zamjenica',
     'The preposition decides the case: die Firma, für die ich arbeite; der Freund, mit dem ich wohne. // Hâli edat belirler: die Firma, für die ich arbeite; der Freund, mit dem ich wohne. // Padež određuje prijedlog: die Firma, für die ich arbeite; der Freund, mit dem ich wohne.',
     [['Das ist die App, mit der ich Deutsch lerne.', 'That\'s the app I learn German with. // Almanca öğrendiğim uygulama bu. // To je aplikacija s kojom učim njemački.']]],
  ],
  mist: [
    ['Die Wohnung, die ich habe gesehen, ist hell.', 'Die Wohnung, die ich gesehen habe, ist hell.', 'The conjugated verb goes to the end. // Çekimli fiil sona gider. // Konjugirani glagol ide na kraj.'],
    ['Der Mann, die ich kenne, …', 'Der Mann, den ich kenne, …', 'Masculine noun + object role → den. // Eril isim + nesne görevi → den. // Muški rod + objekat → den.'],
    ['Die Stadt, die ich wohne in, …', 'Die Stadt, in der ich wohne, …', 'The preposition comes before the pronoun. // Edat zamirden önce gelir. // Prijedlog dolazi ispred zamjenice.'],
    ['Die Kinder, den ich helfe, …', 'Die Kinder, denen ich helfe, …', 'Dative plural is denen. // Dativ çoğul denen\'dir. // Dativ množine je denen.'],
  ],
  x: [
    Z('fill_blank', 'Ich suche eine Wohnung, ___ einen Balkon hat. Der Makler, ___ ich gestern getroffen habe, hat mir eine gezeigt.', [['die', ['die', 'der', 'das']], ['den', ['der', 'den', 'dem']]],
      'I\'m looking for a flat that has a balcony. The estate agent I met yesterday showed me one. // Balkonu olan bir daire arıyorum. Dün buluştuğum emlakçı bana bir tane gösterdi. // Tražim stan koji ima balkon. Agent kojeg sam jučer sreo pokazao mi je jedan.'),
    C('case_selection', 'Das sind die Nachbarn, ___ wir beim Umzug geholfen haben.', ['denen', 'die', 'deren'], 0),
    I('sentence_transformation', 'Verbinden Sie: Das ist der Vermieter. Ich habe ihn angerufen.', ['Das ist der Vermieter, den ich angerufen habe.']),
    O('word_ordering', 'The house in which we live is old. // İçinde yaşadığımız ev eski. // Kuća u kojoj živimo je stara.', 'Das || Haus || , || in || dem || wir || wohnen || , || ist || alt'),
  ],
  rel: ['de-g-relative-clauses-was-wo', 'de-g-subordinate-clauses', 'de-g-dative-case'],
},
{
  id: 'de-g-passive-present', cat: 'verbs',
  title: 'The passive (Präsens) // Edilgen çatı (şimdiki zaman) // Pasiv (prezent)',
  exp: {
    en: `The **passive** focuses on the **action**, not on who does it. German uses **werden + past participle** (English uses *be*):
- *Der Müll **wird** jeden Montag **abgeholt**.* — The rubbish **is collected** every Monday.
- *Hier **werden** keine Hunde **erlaubt**.*

| ich werde | du wirst | er/sie/es **wird** | wir werden | ihr werdet | sie/Sie werden |

The person who acts can be added with **von + dative** (*von dem Hausmeister*), but usually it is left out.

**With modal verbs:** modal + participle + **werden** (infinitive) at the end:
*Die Heizung **muss** **repariert werden**.* — The heating must be repaired.

**man** is a common active alternative: *Man trennt den Müll.* = *Der Müll wird getrennt.*

Careful: English *is* + participle → German **wird**, not *ist*: *The window is opened* → *Das Fenster **wird** geöffnet*.`,
    tr: `**Edilgen çatı** işi **kimin** yaptığına değil, **işin kendisine** odaklanır. Türkçede **-il/-in** ekiyle yaparız (*toplanır, yapılır*); Almancada **werden + Partizip II** kullanılır:
- *Der Müll **wird** jeden Montag **abgeholt**.* — Çöp her pazartesi **toplanır**.
- *In der Wohnung **wird** nicht **geraucht**.* — Dairede sigara **içilmez**.

| ich werde | du wirst | er/sie/es **wird** | wir werden | ihr werdet | sie/Sie werden |

İşi yapanı **von + Dativ** ile ekleyebilirsiniz (*von dem Hausmeister* — kapıcı **tarafından**), ama genellikle söylenmez.

**Modal fiillerle:** modal + ortaç + **werden** sonda:
*Die Heizung **muss** **repariert werden**.* — Kaloriferin tamir **edilmesi** gerekiyor.

**man** sık kullanılan etken alternatiftir: *Man trennt den Müll.* = *Der Müll wird getrennt.*

Türkçedeki gibi öznesiz edilgen de mümkündür: *Hier wird gearbeitet.* — Burada çalışılıyor.`,
    bs: `**Pasiv** stavlja u fokus **radnju**, ne onoga ko je vrši. Bosanski ima pasiv sa *biti* + trpni pridjev (*smeće je odneseno*) ili češće sa **se** (*smeće se odvozi*). Njemački koristi **werden + particip perfekta**:
- *Der Müll **wird** jeden Montag **abgeholt**.* — Smeće **se odvozi** svakog ponedjeljka.
- *In der Wohnung **wird** nicht **geraucht**.* — U stanu **se ne puši**.

| ich werde | du wirst | er/sie/es **wird** | wir werden | ihr werdet | sie/Sie werden |

Vršilac radnje dodaje se s **von + dativ** (*von dem Hausmeister* — od strane domara), ali se obično izostavlja.

**S modalnim glagolima:** modal + particip + **werden** na kraju:
*Die Heizung **muss** **repariert werden**.* — Grijanje **mora biti popravljeno** / se mora popraviti.

Bosanski "se"-pasiv često odgovara njemačkom **man**: *Man trennt den Müll.* = *Der Müll wird getrennt.* Pazite: *sich* se u njemačkom **ne** koristi za pasiv (~~Der Müll trennt sich~~).`,
  },
  rules: [
    ['werden + participle // werden + ortaç // werden + particip',
     'werden is conjugated in position 2, the participle goes to the end. // werden 2. sırada çekimlenir, ortaç sona gider. // werden se konjugira na 2. mjestu, particip ide na kraj.',
     [['Die Treppe wird jeden Freitag geputzt.', 'The stairs are cleaned every Friday. // Merdivenler her cuma temizlenir. // Stepenice se čiste svakog petka.'],
      ['Die Briefe werden um zehn Uhr gebracht.', 'The letters are delivered at ten o\'clock. // Mektuplar saat onda getirilir. // Pisma se donose u deset sati.']]],
    ['Passive with modal verbs // Modal fiillerle edilgen // Pasiv s modalnim glagolima',
     'modal (position 2) … participle + werden (end). // modal (2. sıra) … ortaç + werden (son). // modal (2. mjesto) … particip + werden (kraj).',
     [['Fahrräder dürfen nicht im Flur abgestellt werden.', 'Bicycles may not be left in the hallway. // Bisikletler koridora bırakılamaz. // Bicikli se ne smiju ostavljati u hodniku.']]],
    ['Impersonal passive // Öznesiz edilgen // Bezlični pasiv',
     'Without a subject, es can fill position 1 — or another element does. // Özne yoksa 1. yeri es ya da başka bir öğe doldurur. // Bez subjekta prvo mjesto zauzima es ili neki drugi element.',
     [['Ab 22 Uhr wird nicht mehr gebohrt.', 'No drilling after 10 p.m. // Saat 22\'den sonra artık matkap kullanılmaz. // Od 22 sata se više ne buši.']]],
  ],
  mist: [
    ['Der Müll ist jeden Montag abgeholt.', 'Der Müll wird jeden Montag abgeholt.', 'Process passive uses werden, not sein. // Süreç edilgeni sein değil werden ile kurulur. // Pasiv radnje gradi se s werden, ne sa sein.'],
    ['Die Heizung muss werden repariert.', 'Die Heizung muss repariert werden.', 'Participle before werden at the end. // Sonda önce ortaç, sonra werden. // Na kraju: particip pa werden.'],
    ['Das Fenster wird von mich geöffnet.', 'Das Fenster wird von mir geöffnet.', 'von takes the dative. // von Dativ alır. // von traži dativ.'],
  ],
  x: [
    Z('verb_conjugation', 'In unserem Haus ___ der Müll getrennt. Die Mülltonnen ___ dienstags geleert.', ['wird', 'werden'],
      'In our building the rubbish is separated. The bins are emptied on Tuesdays. // Binamızda çöpler ayrıştırılır. Çöp kutuları salı günleri boşaltılır. // U našoj zgradi se smeće razvrstava. Kante se prazne utorkom.'),
    I('sentence_transformation', 'Passiv: Man repariert den Aufzug.', ['Der Aufzug wird repariert.']),
    I('sentence_transformation', 'Passiv mit Modalverb: Man muss die Rechnung bezahlen.', ['Die Rechnung muss bezahlt werden.']),
    C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Im Treppenhaus darf nicht geraucht werden.', 'Im Treppenhaus darf nicht werden geraucht.', 'Im Treppenhaus wird nicht geraucht werden darf.'], 0),
  ],
  rel: ['de-g-passive-past', 'de-g-modal-verbs', 'de-g-perfekt-haben'],
},
{
  id: 'de-g-infinitive-with-zu', cat: 'clauses',
  title: 'Infinitive with zu // zu\'lu mastar // Infinitiv sa zu',
  exp: {
    en: `After many verbs, adjectives and nouns, German uses **zu + infinitive** at the end of the clause — like English *to*:
- *Ich habe vergessen, den Pass **mitzubringen**.* — I forgot **to bring** my passport.
- *Es ist wichtig, pünktlich **zu kommen**.*
- *Ich habe keine Zeit, den Antrag **auszufüllen**.*

**Typical triggers:** *versuchen, vergessen, anfangen, aufhören, vorhaben, beschließen, bitten, empfehlen, erlauben, hoffen, Lust/Zeit/Angst haben, es ist wichtig/nötig/schwer/möglich …*

**Separable verbs:** zu goes **between** prefix and verb: *an**zu**rufen, aus**zu**füllen, mit**zu**bringen*.

**No zu** after modal verbs (*Ich muss kommen*), *werden*, *lassen*, and verbs of perception (*Ich sehe ihn kommen*).

The zu-clause has **no subject** — its subject is the same as in the main clause (or general). Put a comma before it.`,
    tr: `Birçok fiil, sıfat ve isimden sonra Almanca cümlenin sonunda **zu + mastar** kullanır. Türkçede bu çoğu zaman **-meyi / -mek / -mesi** ile karşılanır:
- *Ich habe vergessen, den Pass **mitzubringen**.* — Pasaportu **getirmeyi** unuttum.
- *Es ist wichtig, pünktlich **zu kommen**.* — Zamanında **gelmek** önemli.
- *Ich habe keine Zeit, den Antrag **auszufüllen**.* — Başvuru formunu **doldurmaya** vaktim yok.

**Tipik tetikleyiciler:** *versuchen, vergessen, anfangen, aufhören, vorhaben, beschließen, bitten, empfehlen, erlauben, hoffen, Lust/Zeit/Angst haben, es ist wichtig/nötig/schwer/möglich …*

**Ayrılabilen fiiller:** zu, önek ile fiilin **arasına** girer: *an**zu**rufen, aus**zu**füllen, mit**zu**bringen*.

Modal fiillerden (*Ich muss kommen*), *werden* ve *lassen*'dan sonra **zu kullanılmaz**.

Türkçedeki sıranın tersine, Almancada ana cümle önce, mastar grubu sonra gelir: *Ich versuche, … zu lernen.* Öncesine virgül konur.`,
    bs: `Poslije mnogih glagola, pridjeva i imenica njemački koristi **zu + infinitiv** na kraju rečenice. U bosanskom to je obično **infinitiv** ili **da + prezent**:
- *Ich habe vergessen, den Pass **mitzubringen**.* — Zaboravio sam **ponijeti** pasoš / **da ponesem** pasoš.
- *Es ist wichtig, pünktlich **zu kommen**.* — Važno je **doći** na vrijeme.
- *Ich habe keine Zeit, den Antrag **auszufüllen**.* — Nemam vremena **popuniti** zahtjev.

**Tipični okidači:** *versuchen, vergessen, anfangen, aufhören, vorhaben, beschließen, bitten, empfehlen, erlauben, hoffen, Lust/Zeit/Angst haben, es ist wichtig/nötig/schwer/möglich …*

**Odvojivi glagoli:** zu ide **između** prefiksa i glagola: *an**zu**rufen, aus**zu**füllen, mit**zu**bringen*.

**Bez zu** poslije modalnih glagola (*Ich muss kommen*), *werden* i *lassen*.

Infinitivna rečenica **nema subjekta** — on je isti kao u glavnoj rečenici. Ako su subjekti različiti, treba *dass*: *Ich bitte Sie, das Formular auszufüllen* ali *Ich hoffe, **dass** Sie kommen.*`,
  },
  rules: [
    ['After verbs // Fiillerden sonra // Poslije glagola',
     'versuchen, vergessen, anfangen, aufhören, vorhaben, beschließen, empfehlen, bitten … // versuchen, vergessen, anfangen, aufhören, vorhaben, beschließen, empfehlen, bitten … // versuchen, vergessen, anfangen, aufhören, vorhaben, beschließen, empfehlen, bitten …',
     [['Ich versuche, jeden Tag zehn neue Wörter zu lernen.', 'I try to learn ten new words every day. // Her gün on yeni kelime öğrenmeye çalışıyorum. // Pokušavam svaki dan naučiti deset novih riječi.']]],
    ['After adjectives and nouns // Sıfat ve isimlerden sonra // Poslije pridjeva i imenica',
     'Es ist wichtig/schwierig/verboten …; Ich habe Lust/Zeit/Angst … // Es ist wichtig/schwierig/verboten …; Ich habe Lust/Zeit/Angst … // Es ist wichtig/schwierig/verboten …; Ich habe Lust/Zeit/Angst …',
     [['Es ist nicht leicht, einen Termin zu bekommen.', 'It isn\'t easy to get an appointment. // Randevu almak kolay değil. // Nije lako dobiti termin.']]],
    ['zu with separable verbs // Ayrılabilen fiillerde zu // zu kod odvojivih glagola',
     'Prefix + zu + verb as one word. // Önek + zu + fiil tek sözcük. // Prefiks + zu + glagol kao jedna riječ.',
     [['Vergessen Sie nicht, das Formular auszudrucken.', 'Don\'t forget to print out the form. // Formu yazdırmayı unutmayın. // Ne zaboravite odštampati formular.']]],
  ],
  mist: [
    ['Ich habe vergessen, zu mitbringen den Pass.', 'Ich habe vergessen, den Pass mitzubringen.', 'zu + infinitive at the end; zu inside separable verbs. // zu + mastar sonda; ayrılabilen fiilde zu ortada. // zu + infinitiv na kraj; kod odvojivih glagola zu u sredini.'],
    ['Ich muss zu arbeiten.', 'Ich muss arbeiten.', 'No zu after modal verbs. // Modal fiillerden sonra zu yok. // Bez zu poslije modalnih glagola.'],
    ['Ich hoffe, Sie zu kommen.', 'Ich hoffe, dass Sie kommen.', 'Different subjects → dass. // Özneler farklıysa → dass. // Različiti subjekti → dass.'],
  ],
  x: [
    Z('fill_blank', 'Ich habe vor, nächste Woche zum Amt ___. Vergiss nicht, mich vorher ___!', [['zu gehen', ['zu gehen', 'gehen', 'gehen zu']], ['anzurufen', ['anzurufen', 'zu anrufen', 'anrufen']]],
      'I plan to go to the office next week. Don\'t forget to call me beforehand! // Gelecek hafta daireye gitmeyi planlıyorum. Önceden beni aramayı unutma! // Planiram sljedeće sedmice ići u ured. Ne zaboravi me prije nazvati!'),
    I('sentence_transformation', 'Mit zu: Ich fülle das Formular aus. (Es ist nicht schwer, …)', ['Es ist nicht schwer, das Formular auszufüllen.']),
    C('correct_sentence_selection', 'Which sentence is correct? // Hangi cümle doğru? // Koja rečenica je tačna?', ['Ich kann heute nicht kommen.', 'Ich kann heute nicht zu kommen.', 'Ich habe heute keine Zeit kommen.'], 0),
    K('word_categorization', [['+ zu', ['versuchen', 'vergessen', 'Lust haben', 'es ist wichtig']], ['ohne zu', ['müssen', 'können', 'werden', 'lassen']]]),
  ],
  rel: ['de-g-um-zu-damit', 'de-g-statt-ohne-zu', 'de-g-modal-verbs'],
},
{
  id: 'de-g-genitive-case', cat: 'cases',
  title: 'The genitive case // Genitiv (tamlayan hâli) // Genitiv',
  exp: {
    en: `The **genitive** shows **possession or belonging** — like English *'s* or *of*: *die Adresse **des Kunden*** — the customer's address / the address of the customer.

| | m | f | n | pl |
|---|---|---|---|---|
| definite | **des** Mann**es** | **der** Frau | **des** Kind**es** | **der** Kinder |
| indefinite | **eines** Mann**es** | **einer** Frau | **eines** Kind**es** | — |
| possessive | **meines** Bruder**s** | **meiner** Schwester | **meines** Konto**s** | **meiner** Eltern |

**Masculine and neuter nouns add -s or -es** (short words often -es: *des Tages, des Geldes*; longer ones -s: *des Vertrags, des Computers*). Feminine and plural nouns get no ending.

**Names:** *Lenas Wohnung, Emres Auto* (no apostrophe!).

Order: the genitive **follows** the noun: *das Konto **meines Bruders*** (unlike English *my brother's account*).

In speech, Germans often use **von + dative** instead: *das Konto von meinem Bruder*. In writing — letters, forms, news — the genitive is standard.`,
    tr: `**Genitiv**, **iyelik ve aitlik** bildirir. Türkçedeki **isim tamlamasına** (*müşterinin adresi*) karşılık gelir: *die Adresse **des Kunden***.

| | m | f | n | pl |
|---|---|---|---|---|
| belirli | **des** Mann**es** | **der** Frau | **des** Kind**es** | **der** Kinder |
| belirsiz | **eines** Mann**es** | **einer** Frau | **eines** Kind**es** | — |
| iyelik | **meines** Bruder**s** | **meiner** Schwester | **meines** Konto**s** | **meiner** Eltern |

**Eril ve nötr isimler -s ya da -es alır** (kısa sözcükler çoğu zaman -es: *des Tages*; uzunlar -s: *des Vertrags*). Dişil ve çoğul isimler ek almaz.

**Sıra Türkçenin tersidir:** Türkçede sahip önce gelir (*kardeşimin hesabı*), Almancada sonra: *das Konto **meines Bruders***.

**İsimler:** *Lenas Wohnung, Emres Auto* (kesme işareti yok!).

Konuşmada genellikle **von + Dativ** kullanılır: *das Konto von meinem Bruder*. Yazıda — mektup, form, haber — Genitiv standarttır.`,
    bs: `**Genitiv** izražava **pripadnost**, kao i u bosanskom: *die Adresse **des Kunden*** — adresa **kupca**. Bosanski genitiv vam je velika prednost — samo su oblici drukčiji.

| | m | f | n | pl |
|---|---|---|---|---|
| određeni | **des** Mann**es** | **der** Frau | **des** Kind**es** | **der** Kinder |
| neodređeni | **eines** Mann**es** | **einer** Frau | **eines** Kind**es** | — |
| posvojni | **meines** Bruder**s** | **meiner** Schwester | **meines** Konto**s** | **meiner** Eltern |

**Muški i srednji rod dobijaju -s ili -es** (kratke riječi često -es: *des Tages*; duže -s: *des Vertrags*). Ženski rod i množina nemaju nastavka na imenici.

Red riječi je isti kao u bosanskom: *račun **mog brata*** = *das Konto **meines Bruders***.

**Imena:** *Lenas Wohnung, Amras Auto* (bez apostrofa!) — kao bosanski posvojni pridjev *Amrin auto*.

Pazite: njemački genitiv se koristi **mnogo rjeđe** nego bosanski — ne iza brojeva ni količina (*zwei Kilo Äpfel*, ne ~~Äpfel~~ u genitivu), i u govoru se zamjenjuje sa **von + dativ**: *das Konto von meinem Bruder*.`,
  },
  rules: [
    ['Masculine/neuter: des/eines + noun -(e)s // Eril/nötr: des/eines + isim -(e)s // Muški/srednji: des/eines + imenica -(e)s',
     'Both the article and the noun change. // Hem artikel hem isim değişir. // Mijenjaju se i član i imenica.',
     [['Die Filiale des Vereins ist am Marktplatz.', 'The club\'s branch is on the market square. // Derneğin şubesi pazar meydanında. // Poslovnica udruženja je na trgu.'],
      ['Ich brauche die Nummer des Kontos.', 'I need the account number. // Hesabın numarasına ihtiyacım var. // Treba mi broj računa.']]],
    ['Feminine/plural: der // Dişil/çoğul: der // Ženski/množina: der',
     'No ending on the noun. // İsme ek gelmez. // Imenica ne dobija nastavak.',
     [['Das ist das Büro der Bankberaterin.', 'This is the bank advisor\'s office. // Burası banka danışmanının ofisi. // Ovo je kancelarija bankarske savjetnice.']]],
    ['Genitive or von + dative? // Genitiv mi von + Dativ mi? // Genitiv ili von + dativ?',
     'Writing: genitive. Speech: often von. Without article (e.g. plural) you need von: die Wünsche von Kunden. // Yazı: Genitiv. Konuşma: çoğunlukla von. Artikelsiz (ör. çoğul) von gerekir: die Wünsche von Kunden. // Pisanje: genitiv. Govor: često von. Bez člana (npr. množina) treba von: die Wünsche von Kunden.',
     [['Das ist das Auto von meiner Schwester.', 'That\'s my sister\'s car. // Bu kız kardeşimin arabası. // To je auto moje sestre.']]],
  ],
  mist: [
    ['das Konto des Kunde', 'das Konto des Kunden', 'Kunde is an n-noun: des Kunden. // Kunde bir n-ismidir: des Kunden. // Kunde je n-imenica: des Kunden.'],
    ['die Tasche der Mann', 'die Tasche des Mannes', 'Masculine genitive: des …(e)s. // Eril Genitiv: des …(e)s. // Muški genitiv: des …(e)s.'],
    ["Lena's Wohnung", 'Lenas Wohnung', 'No apostrophe with names. // İsimlerde kesme işareti yok. // Bez apostrofa kod imena.'],
    ['des Frau', 'der Frau', 'Feminine genitive: der. // Dişil Genitiv: der. // Ženski genitiv: der.'],
  ],
  x: [
    Z('fill_blank', 'Bitte tragen Sie die IBAN ___ Empfängers und den Namen ___ Bank ein.', [['des', ['des', 'der', 'dem']], ['der', ['des', 'der', 'die']]],
      'Please enter the recipient\'s IBAN and the name of the bank. // Lütfen alıcının IBAN\'ını ve bankanın adını girin. // Molimo unesite IBAN primaoca i naziv banke.'),
    I('sentence_transformation', 'Genitiv: das Auto von meinem Vater → das Auto …', ['das Auto meines Vaters']),
    C('case_selection', 'Die Gebühren ___ Kontos sind gestiegen.', ['des', 'dem', 'der'], 0),
    M('word_matching', [['der Vertrag', 'des Vertrags'], ['die Rechnung', 'der Rechnung'], ['das Geld', 'des Geldes'], ['die Kunden', 'der Kunden']]),
  ],
  rel: ['de-g-genitive-prepositions', 'de-g-possession-von-s', 'de-g-n-declension'],
},
{
  id: 'de-g-genitive-prepositions', cat: 'prepositions',
  title: 'Prepositions with the genitive // Genitiv alan edatlar // Prijedlozi s genitivom',
  exp: {
    en: `Some prepositions take the **genitive**. They are typical of **written and formal** German (contracts, insurance letters, news):

| preposition | meaning | example |
|---|---|---|
| **wegen** | because of | *wegen **des** Unfalls* |
| **trotz** | despite | *trotz **des** Regens* |
| **während** | during | *während **der** Fahrt* |
| **innerhalb** | within | *innerhalb **einer** Woche* |
| **außerhalb** | outside | *außerhalb **der** Öffnungszeiten* |
| **(an)statt** | instead of | *statt **eines** Briefes* |
| **aufgrund** | due to | *aufgrund **des** Schadens* |

In **everyday speech**, people often say *wegen **dem** Wetter* (dative) — this is common but considered informal; use the genitive in writing.

*während* is also a conjunction (*während ich arbeite*), *trotz* has the clause equivalent *obwohl*, and *wegen* corresponds to *weil*.`,
    tr: `Bazı edatlar **Genitiv** alır. Bunlar **yazılı ve resmî** Almancanın (sözleşmeler, sigorta yazıları, haberler) tipik öğeleridir:

| edat | anlam | örnek |
|---|---|---|
| **wegen** | -den dolayı | *wegen **des** Unfalls* — kaza yüzünden |
| **trotz** | -e rağmen | *trotz **des** Regens* — yağmura rağmen |
| **während** | sırasında | *während **der** Fahrt* — yolculuk sırasında |
| **innerhalb** | içinde | *innerhalb **einer** Woche* — bir hafta içinde |
| **außerhalb** | dışında | *außerhalb **der** Öffnungszeiten* — çalışma saatleri dışında |
| **(an)statt** | yerine | *statt **eines** Briefes* — mektup yerine |
| **aufgrund** | nedeniyle | *aufgrund **des** Schadens* — hasar nedeniyle |

Türkçede bu anlamlar edat ya da ekle verilir ve isimden **sonra** gelir (*kaza yüzünden*); Almancada edat **önce** gelir: *wegen des Unfalls*.

Günlük konuşmada sıkça *wegen **dem** Wetter* (Dativ) duyarsınız — yaygındır ama gayriresmîdir; yazıda Genitiv kullanın.`,
    bs: `Neki prijedlozi traže **genitiv**. Tipični su za **pisani i službeni** njemački (ugovori, osiguranja, vijesti):

| prijedlog | značenje | primjer |
|---|---|---|
| **wegen** | zbog | *wegen **des** Unfalls* — zbog nesreće |
| **trotz** | uprkos | *trotz **des** Regens* — uprkos kiši |
| **während** | tokom | *während **der** Fahrt* — tokom vožnje |
| **innerhalb** | u roku od, unutar | *innerhalb **einer** Woche* |
| **außerhalb** | izvan | *außerhalb **der** Öffnungszeiten* |
| **(an)statt** | umjesto | *statt **eines** Briefes* |
| **aufgrund** | na osnovu, zbog | *aufgrund **des** Schadens* |

Dobra vijest: i u bosanskom *zbog, tokom, umjesto, izvan* traže **genitiv** — logika je ista!

Pažnja: *uprkos* u bosanskom ide s dativom (*uprkos kiši*), a njemački *trotz* s genitivom: *trotz **des** Regens*. U svakodnevnom govoru Nijemci često kažu *wegen **dem** Wetter* (dativ) — to je razgovorno; u pisanju koristite genitiv.`,
  },
  rules: [
    ['wegen, trotz, während // wegen, trotz, während // wegen, trotz, während',
     'Reason, concession, time span. // Sebep, karşıtlık, süre. // Razlog, dopuštanje, vremenski period.',
     [['Wegen des Sturms fiel der Flug aus.', 'Because of the storm, the flight was cancelled. // Fırtına yüzünden uçuş iptal edildi. // Zbog oluje let je otkazan.'],
      ['Trotz der hohen Kosten haben wir die Versicherung abgeschlossen.', 'Despite the high costs we took out the insurance. // Yüksek maliyete rağmen sigortayı yaptırdık. // Uprkos visokim troškovima sklopili smo osiguranje.']]],
    ['innerhalb, außerhalb, statt, aufgrund // innerhalb, außerhalb, statt, aufgrund // innerhalb, außerhalb, statt, aufgrund',
     'Typical in contracts and official letters. // Sözleşmelerde ve resmî yazılarda tipiktir. // Tipično za ugovore i službena pisma.',
     [['Bitte melden Sie den Schaden innerhalb einer Woche.', 'Please report the damage within one week. // Lütfen hasarı bir hafta içinde bildirin. // Molimo prijavite štetu u roku od sedmice dana.']]],
  ],
  mist: [
    ['trotz dem schlechten Wetter (in a letter)', 'trotz des schlechten Wetters', 'In writing use the genitive. // Yazıda Genitiv kullanın. // U pisanju koristite genitiv.'],
    ['wegen der Unfall', 'wegen des Unfalls', 'der Unfall (m) → des Unfalls. // der Unfall (eril) → des Unfalls. // der Unfall (m. rod) → des Unfalls.'],
    ['innerhalb zwei Wochen', 'innerhalb von zwei Wochen', 'Without article, use von + dative. // Artikel yoksa von + Dativ. // Bez člana: von + dativ.'],
  ],
  x: [
    Z('fill_blank', '___ des Regens gingen wir spazieren. ___ des Spaziergangs fing es auch noch an zu hageln.', [['Trotz', ['Trotz', 'Wegen', 'Statt']], ['Während', ['Während', 'Innerhalb', 'Wegen']]],
      'Despite the rain we went for a walk. During the walk it even started to hail. // Yağmura rağmen yürüyüşe çıktık. Yürüyüş sırasında dolu bile yağmaya başladı. // Uprkos kiši išli smo u šetnju. Tokom šetnje počela je padati i grad.'),
    C('case_selection', 'Aufgrund ___ Wasserschadens ist die Wohnung nicht bewohnbar.', ['des', 'dem', 'den'], 0),
    M('word_matching', [['wegen', 'because of // -den dolayı // zbog'], ['trotz', 'despite // -e rağmen // uprkos'], ['während', 'during // sırasında // tokom'], ['statt', 'instead of // yerine // umjesto'], ['innerhalb', 'within // içinde // u roku od']]),
    I('sentence_transformation', 'Mit wegen: Weil der Unfall passiert ist, kam ich zu spät. → Wegen …', ['Wegen des Unfalls kam ich zu spät.']),
  ],
  rel: ['de-g-genitive-case', 'de-g-concessive-obwohl', 'de-g-temporal-clauses'],
},
];
