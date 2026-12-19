const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-future-in-past', level: 'B1', cat: 'tenses',
  t: 'The future in the past: -(y)AcAktI // Die Zukunft in der Vergangenheit: -(y)AcAktI // Budućnost u prošlosti: -(y)AcAktI', tr: 'gelecek zamanın hikâyesi (-ecekti)',
  e: {
    en: `## -(y)AcAktI: "was going to …"

Add the past copula **-DI** to the future tense: **gel-ecek-ti** – *he was going to come*. Person endings come after -DI (like in the simple past): *gelecektim, gelecektin, gelecekti, gelecektik, gelecektiniz, geleceklerdi*.

| form | meaning |
|---|---|
| Doktor ol**acaktım**. | I was going to be a doctor. |
| Bu yaz İzmir'e gid**ecektik** ama gidemedik. | We were going to go to İzmir this summer, but we couldn't. |
| Seni ara**yacaktım**, unuttum. | I was going to call you – I forgot. |
| Tren saat beşte kalk**acaktı**. | The train was supposed to leave at five. |

### Uses
1. **A plan that did not happen** (often followed by *ama*): *Gelecektim ama hastalandım.*
2. **A plan seen from a past moment** (in stories): *Ertesi gün yola çıkacaktı.* – He was to set off the next day.
3. **Almost happened** with *az kalsın / neredeyse*: *Az kalsın düşecektim!* – I nearly fell!

### Negative and question
*gel-me-yecek-ti-m* (I wasn't going to come), *Gelecek miydin?* (Were you going to come?) – the question particle takes the past copula: *mi-ydi*.

**Careful:** in speech the k before the vowel becomes ğ only in the person forms of the future (*geleceğim*), but **not** before -tI: *gelecektim* (never *geleceğtim*).`,
    de: `## -(y)AcAktI: „wollte / sollte …“

Futur + Vergangenheitskopula **-DI**: **gel-ecek-ti** – *er wollte / sollte kommen*. Personalendungen wie im -DI-Präteritum: *gelecektim, gelecektin, gelecekti, gelecektik, gelecektiniz, geleceklerdi*.

*Doktor olacaktım.* – Ich wollte Arzt werden. *Seni arayacaktım, unuttum.* – Ich wollte dich anrufen, habe es vergessen. *Tren saat beşte kalkacaktı.* – Der Zug sollte um fünf abfahren.

**Gebrauch:** 1) nicht verwirklichter Plan (oft mit *ama*); 2) in Erzählungen: Zukunft aus Sicht der Vergangenheit (*Ertesi gün yola çıkacaktı.*); 3) „beinahe“ mit *az kalsın / neredeyse*: *Az kalsın düşecektim!* – Fast wäre ich gefallen!

Verneinung: *gelmeyecektim*; Frage: *Gelecek miydin?*`,
    bs: `## -(y)AcAktI: „namjeravao sam / trebalo je da …“

Futur + prošla kopula **-DI**: **gel-ecek-ti** – *trebao je doći / namjeravao je doći*. Lični nastavci kao u -DI prošlom vremenu: *gelecektim, gelecektin, gelecekti, gelecektik, gelecektiniz, geleceklerdi*.

*Doktor olacaktım.* – Htio sam postati doktor. *Seni arayacaktım, unuttum.* – Htio sam te nazvati, zaboravio sam. *Tren saat beşte kalkacaktı.* – Voz je trebao krenuti u pet.

**Upotreba:** 1) plan koji se nije ostvario (često s *ama*); 2) u pričama: budućnost iz ugla prošlosti (*Ertesi gün yola çıkacaktı.*); 3) „umalo“ s *az kalsın / neredeyse*: *Az kalsın düşecektim!* – Umalo nisam pao!

Negacija: *gelmeyecektim*; pitanje: *Gelecek miydin?*`,
  },
  rules: [
    ['Form: future + -DI + person // Form: Futur + -DI + Person // Oblik: futur + -DI + lice', 'yapacaktım, gidecektin, olacaktı, gelecektik, bakacaktınız, yazacaklardı', [
      ['Bu akşam sinemaya gidecektik ama bilet kalmamış.', 'We were going to go to the cinema tonight, but there were no tickets left. // Wir wollten heute Abend ins Kino, aber es gab keine Karten mehr. // Večeras smo trebali ići u kino, ali nije bilo karata.'],
      ['Annem öğretmen olacaktı, sonra fikrini değiştirdi.', 'My mother was going to be a teacher; then she changed her mind. // Meine Mutter wollte Lehrerin werden, dann änderte sie ihre Meinung. // Mama je trebala postati učiteljica, onda se predomislila.'],
    ]],
    ['"Almost": az kalsın / neredeyse + -AcAktI // „Beinahe“ // „Umalo“', 'az kalsın düşecektim, neredeyse kaçıracaktık', [
      ['Az kalsın otobüsü kaçıracaktım.', 'I almost missed the bus. // Fast hätte ich den Bus verpasst. // Umalo nisam propustio autobus.'],
    ]],
  ],
  mist: [
    ['Dün seni arayacağımdı.', 'Dün seni arayacaktım.', 'Person ending after -DI, no possessive. // Personalendung nach -DI. // Lični nastavak iza -DI.'],
    ['Gelecektim ama gelmedim değil.', 'Gelecektim ama gelemedim.', 'Use -AmA- (could not) for an unrealised plan. // „konnte nicht“ mit -AmA-. // „nisam mogao“ s -AmA-.'],
    ['Gelecek miyidin?', 'Gelecek miydin?', 'Question: mi + ydi + person. // Frage: mi + ydi. // Pitanje: mi + ydi.'],
  ],
  x: [
    Z('verb_conjugation', 'Seni ara___ ama telefonum kapandı. · Biz de gel___ ama yağmur başladı.', ['yacaktım :: yacaktım,yacağım,dım', 'ecektik :: ecektik,eceğiz,dik']),
    I('sentence_transformation', 'Unrealised plan: Tatile gideceğim. (but I couldn\'t) → … ama gidemedim. // Nicht verwirklichter Plan. // Neostvaren plan.', 'Tatile gidecektim ama gidemedim.'),
    C('multiple_choice_translation', 'I almost fell! // Fast wäre ich gefallen! // Umalo nisam pao!', ['Az kalsın düşecektim!', 'Az kalsın düştüm!', 'Az kalsın düşeceğim!'], 0),
    K('word_categorization', [['plan (future) // Plan (Zukunft) // plan (budućnost)', ['gideceğim', 'arayacaksın']], ['plan in the past // Plan in der Vergangenheit // plan u prošlosti', ['gidecektim', 'arayacaktın', 'olacaktı']]]),
  ],
  rel: 'future-tense-ecek past-tense-di wish-keske',
};
