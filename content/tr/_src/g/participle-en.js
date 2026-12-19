const { C, Z, I, M, O } = require('../h');
module.exports = {
  id: 'tr-g-participle-en', level: 'B1', cat: 'participles',
  t: 'The subject participle -(y)An: Almanca bilen, burada çalışan // Das Subjektpartizip -(y)An: Almanca bilen, burada çalışan // Particip subjekta -(y)An: Almanca bilen, burada çalışan', tr: '-(y)An sıfat-fiili',
  e: {
    en: `## -(y)An: "who / which / that …" (subject)

Turkish has no relative pronoun like *who* or *which*. Instead the verb becomes an adjective with **-(y)An** (-an/-en, -yan/-yen after vowels) and stands **before** the noun:

| relative clause | Turkish |
|---|---|
| a person **who speaks** German | Almanca **bilen** biri |
| the woman **who lives** in Ankara | Ankara'da **yaşayan** kadın |
| candidates **who have** a driving licence | ehliyeti **olan** adaylar |
| the bus **that goes** to Kadıköy | Kadıköy'e **giden** otobüs |

-(y)An is used when the noun is the **subject** of the clause (the person who *does* the action). It has no tense of its own: *çalışan* = who works / who is working / who worked – context decides.

### Word order
Everything that belongs to the verb comes before it: *[Her gün işe bisikletle gel]en meslektaşım* – my colleague who comes to work by bike every day.

### Negative
-mAyAn: *sigara içmeyen* (non-smoking), *deneyimi olmayan* (without experience).

### As a noun
With case and plural suffixes the participle becomes a noun: *Gelenler* = those who came; *Başvuranların* CV'leri – the CVs of the applicants; *İngilizce bilene* öncelik – priority to whoever speaks English.

### Job ads
Ads are full of -(y)An: *Satış alanında en az iki yıl deneyimi olan, İngilizce bilen, ekip çalışmasına yatkın eleman aranıyor.*`,
    de: `## -(y)An: „der/die/das …“ (Subjekt)

Das Türkische hat kein Relativpronomen. Das Verb wird mit **-(y)An** zum Adjektiv und steht **vor** dem Nomen:

| Relativsatz | Türkisch |
|---|---|
| jemand, **der** Deutsch **kann** | Almanca **bilen** biri |
| die Frau, **die** in Ankara **wohnt** | Ankara'da **yaşayan** kadın |
| Bewerber, **die** einen Führerschein **haben** | ehliyeti **olan** adaylar |
| der Bus, **der** nach Kadıköy **fährt** | Kadıköy'e **giden** otobüs |

-(y)An steht, wenn das Nomen das **Subjekt** des Relativsatzes ist. Es hat keine eigene Zeit: *çalışan* = der arbeitet / gearbeitet hat – der Kontext entscheidet.

### Verneinung
-mAyAn: *sigara içmeyen* (Nichtraucher), *deneyimi olmayan* (ohne Erfahrung).

### Als Nomen
*Gelenler* = die Gekommenen; *başvuranların CV'leri* = die Lebensläufe der Bewerber.

### Stellenanzeigen
*Satış alanında en az iki yıl deneyimi olan, İngilizce bilen eleman aranıyor.*`,
    bs: `## -(y)An: „koji / koja / koje …“ (subjekat)

Turski nema odnosnu zamjenicu kao *koji*. Glagol s nastavkom **-(y)An** postaje pridjev i stoji **ispred** imenice:

| odnosna rečenica | turski |
|---|---|
| neko **ko zna** njemački | Almanca **bilen** biri |
| žena **koja živi** u Ankari | Ankara'da **yaşayan** kadın |
| kandidati **koji imaju** vozačku | ehliyeti **olan** adaylar |
| autobus **koji ide** u Kadıköy | Kadıköy'e **giden** otobüs |

-(y)An se koristi kada je imenica **subjekat** odnosne rečenice. Nema svoje vrijeme: *çalışan* = koji radi / koji je radio – odlučuje kontekst.

### Negacija
-mAyAn: *sigara içmeyen* (nepušač), *deneyimi olmayan* (bez iskustva).

### Kao imenica
*Gelenler* = oni koji su došli; *başvuranların CV'leri* = biografije kandidata.

### Oglasi za posao
*Satış alanında en az iki yıl deneyimi olan, İngilizce bilen eleman aranıyor.*`,
  },
  rules: [
    ['verb + -(y)An + noun', 'The participle stands before the noun; all objects and adverbs come before the participle. // Das Partizip steht vor dem Nomen; Objekte und Adverbien stehen davor. // Particip stoji ispred imenice; objekti i prilozi stoje ispred participa.', [
      ['Bu şirkette çalışan herkes İngilizce biliyor.', 'Everyone who works at this company speaks English. // Alle, die in dieser Firma arbeiten, können Englisch. // Svi koji rade u ovoj firmi znaju engleski.'],
      ['Saat dokuzda başlayan toplantıya geç kaldım.', 'I was late for the meeting that started at nine. // Ich kam zu spät zur Besprechung, die um neun begann. // Zakasnio sam na sastanak koji je počeo u devet.'],
    ]],
    ['-mAyAn (negative) // -mAyAn (verneint) // -mAyAn (odrično)', 'Negation goes before -(y)An. // Die Verneinung steht vor -(y)An. // Negacija ide ispred -(y)An.', [
      ['Deneyimi olmayan adaylar da başvurabilir.', 'Candidates without experience can also apply. // Auch Bewerber ohne Erfahrung können sich bewerben. // Mogu se prijaviti i kandidati bez iskustva.'],
    ]],
    ['-(y)An as a noun // -(y)An als Nomen // -(y)An kao imenica', 'Add plural and case: gelenler, başvuranlara, bilene. // Mit Plural und Kasus: gelenler, başvuranlara. // S množinom i padežom: gelenler, başvuranlara.', [
      ['Başvuranlara e-postayla dönüş yapılacak.', 'Applicants will be answered by email. // Die Bewerber erhalten eine Antwort per E-Mail. // Kandidatima će se odgovoriti e-mailom.'],
      ['Erken gelen kazanır.', 'The early bird catches the worm. (lit. whoever comes early wins) // Wer zuerst kommt, mahlt zuerst. // Ko rano rani, dvije sreće grabi.'],
    ]],
  ],
  mist: [
    ['Kadın Ankara\'da yaşayan', 'Ankara\'da yaşayan kadın', 'The participle comes before the noun. // Das Partizip steht vor dem Nomen. // Particip dolazi ispred imenice.'],
    ['Almanca bilenler kişi', 'Almanca bilen kişi', 'No plural on the participle when a noun follows. // Kein Plural am Partizip vor einem Nomen. // Nema množine na participu ispred imenice.'],
    ['Okuyen öğrenci', 'Okuyan öğrenci', 'Two-way harmony: -an/-en follows the last vowel (oku- → okuyan). // Zweifache Harmonie: oku- → okuyan. // Dvostruka harmonija: oku- → okuyan.'],
  ],
  x: [
    Z('affix_exercise', 'Türkçe bil___ biri · Burada otur___ aile · Sigara iç___ yolcular', ['en :: en,an,yen', 'an :: an,en,yan', 'meyen :: meyen,mayan,meden']),
    C('correct_sentence_selection', 'the man who works at the bank // der Mann, der in der Bank arbeitet // čovjek koji radi u banci', ['bankada çalışan adam', 'adam bankada çalışan', 'bankada çalıştığı adam'], 0),
    I('sentence_transformation', 'Combine: Bir kadın geldi. Kadın Almanca biliyor. → Almanca … // Verbinde. // Spoji.', 'Almanca bilen bir kadın geldi.|Almanca bilen kadın geldi.'),
    M('word_matching', [['gelenler', 'those who came // die Gekommenen // oni koji su došli'], ['başvuranlar', 'the applicants // die Bewerber // kandidati'], ['bilmeyenler', 'those who don\'t know // die es nicht wissen // oni koji ne znaju']]),
  ],
  rel: 'participle-dik participle-ecek adjectives',
};
