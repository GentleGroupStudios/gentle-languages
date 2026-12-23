const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-register-variation', level: 'C1', cat: 'register',
  t: 'Register variation: formal, neutral, colloquial and spoken forms // Registervariation: formell, neutral, umgangssprachlich // Varijacije registra: formalno, neutralno, kolokvijalno', tr: 'Dil düzeyleri (üslup)',
  e: {
    en: `## Three levels – same meaning
| formal / official | neutral | colloquial |
|---|---|---|
| *teşrif etmek* | *gelmek* | *uğramak, damlamak* |
| *ikamet etmek* | *oturmak, yaşamak* | *takılmak* (hang out) |
| *vefat etmek* | *ölmek* | (rude: *gebermek* – avoid) |
| *tedarik etmek* | *bulmak, almak* | *ayarlamak* |
| *istirahat etmek* | *dinlenmek* | *kafa dinlemek* |
| *rica ederim* | *lütfen* | *n'olur, hadi* |

## Grammar that signals register
- **-mAktAdIr / -mIştIr** → written, official: *Başvurular değerlendirilmektedir.*
- **-(I)yor / -DI** → neutral: *Başvuruları değerlendiriyoruz.*
- **Passive & impersonal** (*… rica olunur, … edilmesi gerekmektedir*) → official.
- **Honorific verbs**: *buyurmak* (to say/come – respectful), *lütfetmek* (to be so kind as to), *zahmet etmek*.
- **Address**: *Sayın Bakan / Efendim* – *Hocam / Ali Bey / Ayşe Hanım* – *Abi / Abla / Kanka*.
- **Particles**: colloquial speech is full of *ya, yaa, işte, şey, valla, hani, be, ki* – they are almost absent from formal writing.

## Spoken contractions (informal speech and messaging)
| written | spoken |
|---|---|
| *ne yapıyorsun* | *napıyosun* |
| *geleceğim* | *gelcem / gelicem* |
| *bilmiyorum* | *bilmiyom* |
| *ne oluyor* | *noluyo* |
| *bir* | *bi* |
| *şimdi* | *şimdi / şimdik* (regional) |
| *-yor-* + vowel | *-yo-*: *geliyo, diyo* |
You will hear and read (in chats) these forms constantly. Understand them; in formal writing never use them.

## Code-switching ("plaza dili")
Office Turkish in big cities often mixes in English: *toplantıyı schedule edelim, feedback vermek, deadline'a yetiştirmek*. Some find it practical, others mock it; in formal texts prefer Turkish: *planlayalım, geri bildirim, teslim tarihi*.`,
    de: `## Drei Ebenen
formell *teşrif etmek / ikamet etmek / vefat etmek / tedarik etmek / istirahat etmek* – neutral *gelmek / oturmak / ölmek / bulmak / dinlenmek* – umgangssprachlich *uğramak / takılmak / ayarlamak / kafa dinlemek*.
## Grammatik
-mAktAdIr/-mIştIr und Passiv = amtlich; -(I)yor/-DI = neutral; Ehrenverben *buyurmak, lütfetmek*; Anrede *Sayın / Hocam / Abi, Kanka*; Partikeln *ya, işte, şey, valla, hani* = gesprochen.
## Kontraktionen
*napıyosun* (ne yapıyorsun), *gelcem* (geleceğim), *bilmiyom*, *noluyo*, *bi*, *geliyo*. Verstehen, aber nicht formell schreiben.
## „Plaza dili“
Englisch-Mischung im Büro: *schedule edelim, feedback vermek*; formell lieber *planlayalım, geri bildirim*.`,
    bs: `## Tri nivoa
formalno *teşrif etmek / ikamet etmek / vefat etmek / tedarik etmek / istirahat etmek* – neutralno *gelmek / oturmak / ölmek / bulmak / dinlenmek* – kolokvijalno *uğramak / takılmak / ayarlamak / kafa dinlemek*.
## Gramatika
-mAktAdIr/-mIştIr i pasiv = službeno; -(I)yor/-DI = neutralno; počasni glagoli *buyurmak, lütfetmek*; obraćanje *Sayın / Hocam / Abi, Kanka*; partikule *ya, işte, şey, valla, hani* = govorno.
## Kontrakcije
*napıyosun* (ne yapıyorsun), *gelcem* (geleceğim), *bilmiyom*, *noluyo*, *bi*, *geliyo*. Razumjeti, ali ne pisati formalno.
## „Plaza dili“
Miješanje engleskog u kancelariji: *schedule edelim, feedback vermek*; formalno radije *planlayalım, geri bildirim*.`,
  },
  rules: [
    ['Formal ↔ neutral verb // formell ↔ neutral // formalno ↔ neutralno', 'teşrif etmek ↔ gelmek', [
      ['Sayın Rektörümüz törenimizi teşrif ettiler.', 'Our esteemed Rector honoured our ceremony with his presence. // Der Rektor beehrte uns. // Naš poštovani rektor udostojio je našu ceremoniju svojim prisustvom.'],
    ]],
    ['Spoken contraction // Kontraktion // Kontrakcija', 'ne yapıyorsun → napıyosun', [
      ['Napıyosun ya, gelcen mi akşam?', 'What\'re you up to? You coming tonight? // Was machst du, kommst du heute Abend? // Šta radiš, dolaziš li večeras?'],
    ]],
    ['Official passive // Amtliches Passiv // Službeni pasiv', '… rica olunur / … gerekmektedir', [
      ['Sınav salonuna cep telefonuyla girilmemesi rica olunur.', 'You are requested not to enter the exam hall with a mobile phone. // Bitte nicht mit Handy eintreten. // Molimo da se u ispitnu salu ne ulazi s mobitelom.'],
    ]],
  ],
  mist: [
    ['(e-mail to a ministry) Selam, napıyosunuz? Bi sorum olcak.', 'Sayın Yetkili, bir konuda bilgi almak istiyorum.', 'Contractions and "selam" are far too informal for official contact. // Viel zu informell. // Previše neformalno.'],
    ['(to a close friend) Zatıâlinizin teşrifini rica ederim.', 'Akşam gelsene!', 'Over-formality with friends sounds ironic or cold. // Klingt ironisch. // Zvuči ironično.'],
  ],
  x: [
    K('word_categorization', [['formal // formell // formalno', ['teşrif etmek', 'ikamet etmek', 'istirahat etmek']], ['neutral // neutral // neutralno', ['gelmek', 'oturmak', 'dinlenmek']], ['colloquial // umgangssprachlich // kolokvijalno', ['damlamak', 'takılmak', 'kafa dinlemek']]]),
    M('word_matching', [['napıyosun', 'ne yapıyorsun'], ['gelcem', 'geleceğim'], ['bilmiyom', 'bilmiyorum'], ['noluyo', 'ne oluyor']]),
    I('sentence_transformation', 'Make it formal: Toplantıya gelemeyeceğim, kusura bakmayın. → Toplantıya … mazur görmenizi rica ederim. // Formell. // Formalno.', 'katılamayacağımı bildirir|katılamayacağım için|katılamayacağımdan dolayı'),
    C('scenario_decision', 'You email a professor you have never met. Which opening? // Unbekannte Professorin. // Nepoznata profesorica.', ['Sayın Prof. Dr. Yılmaz,', 'Selam hocam, napıyosunuz?', 'Kanka merhaba,'], 0),
    Z('fill_blank', 'Efendim, ne ___? (respectfully: what did you say?)', ['buyurdunuz :: buyurdunuz,dediniz be,diyosun']),
  ],
  rel: 'polite-requests ottoman-loan-patterns mektedir-formal legal-administrative-language loan-adverbs-en',
};
