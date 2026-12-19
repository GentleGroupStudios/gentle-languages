const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-mis-gibi', level: 'B2', cat: 'comparison',
  t: '"As if" and "seem": -mIş gibi, -(I)yormuş gibi, -AcAkmış gibi, gibi görünmek, -mIş gibi yapmak // „Als ob“ und „scheinen“ // „Kao da“ i „činiti se“', tr: '-mış gibi, gibi görünmek',
  e: {
    en: `## "As if" – verb form + gibi

| form | meaning | example |
|---|---|---|
| **-mIş gibi** | as if it had happened / were so | Beni hiç tanımıyor**muş gibi** davrandı. |
| **-mAmIş gibi** | as if it hadn't happened | Hiçbir şey ol**mamış gibi** devam etti. |
| **-(I)yormuş gibi** | as if it were happening | Sanki rüya gör**üyormuşum gibi**. |
| **-AcAkmış gibi** | as if about to | Ağla**yacakmış gibi** oldu. |
| **-Ir / -AcAk gibi** | looks like (likely) | Yağmur yağ**acak gibi**. |

- The **person** ending comes before *gibi*: *biliyormuş**um** gibi, görmemiş**sin** gibi*.
- **sanki** at the start strengthens "as if": *Sanki hiçbir şey olmamış gibi.*
- **adeta** (formal) = practically: *Salon adeta bir stadyuma dönmüştü.*

## Seeming
- **X gibi görünmek / gözükmek**: *Yorgun (gibi) görünüyorsun.*
- **bana … gibi geliyor**: *Bana biraz abartılı gibi geldi.*
- **-mIş-A benziyor** (it looks as if / it seems that): *Toplantı iptal edilmiş**e benziyor**.*

## Pretending
- **-mIş gibi yapmak / -(I)yormuş gibi yapmak**: *Uyuyor**muş gibi yaptı**.*
- **-mAzlıktan / -mAzden gelmek** (pretend not to): *Beni duy**mazlıktan geldi**.* · *görmezden gelmek* (to ignore).
- colloquial: **numara yapmak**.`,
    de: `## „Als ob“ – Verbform + gibi

- **-mIş gibi**: als wäre es so – *Beni hiç tanımıyormuş gibi davrandı.*
- **-mAmIş gibi**: als wäre es nicht geschehen – *Hiçbir şey olmamış gibi.*
- **-(I)yormuş gibi**: als geschähe es gerade – *Sanki rüya görüyormuşum gibi.*
- **-AcAkmış gibi**: als würde es gleich – *Ağlayacakmış gibi oldu.*
- Personalendung vor *gibi*: *biliyormuşum gibi*. **sanki** verstärkt; **adeta** = geradezu.

## Scheinen
*Yorgun görünüyorsun.* · *Bana abartılı gibi geldi.* · *Toplantı iptal edilmişe benziyor.*

## So tun als ob
*Uyuyormuş gibi yaptı.* · *Beni duymazlıktan geldi.* · *görmezden gelmek* (ignorieren) · ugs. *numara yapmak*.`,
    bs: `## „Kao da“ – glagolski oblik + gibi

- **-mIş gibi**: kao da je tako – *Beni hiç tanımıyormuş gibi davrandı.*
- **-mAmIş gibi**: kao da se nije desilo – *Hiçbir şey olmamış gibi.*
- **-(I)yormuş gibi**: kao da se upravo dešava – *Sanki rüya görüyormuşum gibi.*
- **-AcAkmış gibi**: kao da će – *Ağlayacakmış gibi oldu.*
- Lični nastavak ispred *gibi*: *biliyormuşum gibi*. **sanki** pojačava; **adeta** = takoreći.

## Činiti se
*Yorgun görünüyorsun.* · *Bana abartılı gibi geldi.* · *Toplantı iptal edilmişe benziyor.*

## Praviti se
*Uyuyormuş gibi yaptı.* · *Beni duymazlıktan geldi.* · *görmezden gelmek* (ignorisati) · kol. *numara yapmak*.`,
  },
  rules: [
    ['As if: -mIş / -(I)yormuş / -AcAkmış gibi // Als ob // Kao da', 'görmemiş gibi · biliyormuş gibi · ağlayacakmış gibi', [
      ['Her şey yolundaymış gibi gülümsedi.', 'She smiled as if everything were fine. // Sie lächelte, als wäre alles gut. // Nasmiješila se kao da je sve u redu.'],
    ]],
    ['Seem: gibi görünmek, gibi gelmek, -mIş-A benzemek // Scheinen // Činiti se', 'yorgun görünüyor · bana … gibi geliyor', [
      ['Kapı kilitlenmişe benziyor.', 'It looks like the door has been locked. // Die Tür scheint abgeschlossen zu sein. // Izgleda da su vrata zaključana.'],
    ]],
    ['Pretend: -mIş gibi yapmak, -mAzlıktan gelmek // So tun // Praviti se', 'anlamış gibi yapmak · duymazlıktan gelmek', [
      ['Anlamadım ama anlamış gibi yaptım.', 'I didn\'t understand, but I pretended I had. // Ich verstand nicht, tat aber so. // Nisam razumio, ali sam se pravio da jesam.'],
    ]],
  ],
  mist: [
    ['Biliyorum gibi davranıyor.', 'Biliyormuş gibi davranıyor.', 'Use the -mIş form before gibi for "as if". // -mIş-Form vor gibi. // -mIş oblik ispred gibi.'],
    ['Biliyormuş gibiyim davrandım.', 'Biliyormuşum gibi davrandım.', 'Person ending before gibi. // Personalendung vor gibi. // Lični nastavak ispred gibi.'],
    ['Yorgun gibi yapıyorsun. (meant: you look tired)', 'Yorgun görünüyorsun.', 'gibi yapmak = pretend; görünmek = look. // gibi yapmak = so tun. // gibi yapmak = praviti se.'],
  ],
  x: [
    Z('affix_exercise', 'Hiç tanış___ gibi konuşuyorlar. · Yağmur yağ___ gibi görünüyor.', ['mamışız :: mamışız,madık,mıyoruz', 'acak :: acak,mış,dı']),
    C('correct_sentence_selection', '"She pretended not to hear me." // „Sie tat, als höre sie mich nicht.“ // „Pravila se da me ne čuje.“', ['Beni duymazlıktan geldi.', 'Beni duymamış gibi göründü.', 'Beni duymaz gibi geldi.'], 0),
    I('sentence_transformation', 'Use -mIş gibi: Sınava hiç çalışmadı ama her şeyi biliyor gibi rahat. → Sanki her şeyi … // Umformen. // Preoblikuj.', 'Sanki her şeyi biliyormuş gibi rahat.'),
    M('word_matching', [['gibi görünmek', 'to seem // scheinen // činiti se'], ['gibi yapmak', 'to pretend // so tun // praviti se'], ['-mAzlıktan gelmek', 'to pretend not to // so tun, als ob nicht // praviti se da ne'], ['-mIş-A benzemek', 'it looks as if // es scheint, dass // izgleda da']]),
  ],
  rel: 'similarity-comparison evidential-past-mis mis-reporting compound-tenses',
};
