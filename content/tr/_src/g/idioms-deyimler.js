const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-idioms-deyimler', level: 'B2', cat: 'lexis',
  t: 'Idioms (deyimler): structure, person, case government, register // Redewendungen // Idiomi', tr: 'deyimler',
  e: {
    en: `## How Turkish idioms behave

A **deyim** is a fixed expression whose meaning is not the sum of its words: *ipe un sermek* (lit. to spread flour on a rope) = to make excuses. Unlike proverbs (*atasözleri*), idioms are not complete sentences: they are **verb phrases** you conjugate.

### 1. Conjugate the verb, keep the rest
*göz atmak → göz attım, göz atar mısın?, göz atmadan*

### 2. The possessive slot
Body-part idioms carry the person on the noun:
| idiom | I | you | he/she |
|---|---|---|---|
| gözü tutmak | gözüm tuttu | gözün tuttu | gözü tuttu |
| elinden gelmek | elimden gelen | elinden gelen | elinden gelen |
| tepesi atmak | tepem attı | tepen attı | tepesi attı |
| içi burkulmak | içim burkuldu | için burkuldu | içi burkuldu |
*Ödüm koptu* vs *Ödü koptu*. With a noun: *Ali'nin tepesi attı.*

### 3. Case government
| idiom | case | example |
|---|---|---|
| göz atmak | -A | rapor**a** göz attım |
| kulak asmamak | -A | uyarı**lara** kulak asmadı |
| el atmak | -A | soru**na** el attı |
| gözden kaçırmak | -I | ayrıntı**yı** gözden kaçırdım |
| göz kulak olmak | -A | çocuk**lara** göz kulak ol |
| kulp takmak | -A | her şey**e** kulp takıyor |

### 4. Polarity and fixedness
- Some are usually negative: *kulak asmamak, ağzını açmamak, göz açtırmamak*.
- Don't change the words: *gözünü dört açmak* (not *beş*), *pireyi deve yapmak* (not *fil*).

### 5. Register
Most idioms are **informal to neutral**. In formal writing prefer plain verbs: *küplere bindi → çok öfkelendi*, *göz attım → inceledim*.`,
    de: `## Wie türkische Redewendungen funktionieren

Eine **deyim** ist eine feste Verbalphrase mit übertragener Bedeutung (*ipe un sermek* = Ausreden erfinden). Anders als Sprichwörter sind sie keine ganzen Sätze.

1. **Verb konjugieren**, Rest bleibt: *göz attım, göz atar mısın?*
2. **Possessiv-Slot** bei Körperteilen: *gözüm tuttu / gözü tuttu; elimden gelen; tepem attı; içim burkuldu; ödüm koptu*.
3. **Kasusrektion**: *rapora göz atmak, uyarılara kulak asmamak, soruna el atmak, ayrıntıyı gözden kaçırmak, çocuklara göz kulak olmak, her şeye kulp takmak*.
4. **Polarität/Festigkeit**: manche meist verneint (*kulak asmamak*); Wörter nicht austauschen (*gözünü dört açmak*, nicht *beş*).
5. **Register**: meist informell–neutral; formell schlichte Verben (*çok öfkelendi, inceledim*).`,
    bs: `## Kako funkcionišu turski idiomi

**Deyim** je ustaljena glagolska fraza s prenesenim značenjem (*ipe un sermek* = izmišljati izgovore). Za razliku od poslovica, nisu cijele rečenice.

1. **Mijenja se glagol**, ostalo ostaje: *göz attım, göz atar mısın?*
2. **Posvojni nastavak** kod dijelova tijela: *gözüm tuttu / gözü tuttu; elimden gelen; tepem attı; içim burkuldu; ödüm koptu*.
3. **Rekcija**: *rapora göz atmak, uyarılara kulak asmamak, soruna el atmak, ayrıntıyı gözden kaçırmak, çocuklara göz kulak olmak, her şeye kulp takmak*.
4. **Polaritet/ustaljenost**: neki su obično u negaciji (*kulak asmamak*); riječi se ne mijenjaju (*gözünü dört açmak*, ne *beş*).
5. **Registar**: uglavnom neformalno–neutralno; formalno obični glagoli (*çok öfkelendi, inceledim*).`,
  },
  rules: [
    ['Possessive slot // Possessiv-Slot // Posvojni nastavak', 'gözüm tuttu · tepesi attı', [
      ['Haberi duyunca hepimizin ağzı açık kaldı.', 'When we heard the news we were all dumbfounded. // Bei der Nachricht waren wir alle sprachlos. // Kad smo čuli vijest, svi smo ostali otvorenih usta.'],
    ]],
    ['Case government // Kasusrektion // Rekcija', '-A göz atmak · -I gözden kaçırmak', [
      ['Sözleşmeye imzadan önce bir göz atın.', 'Have a look at the contract before signing. // Werfen Sie vor der Unterschrift einen Blick auf den Vertrag. // Pogledajte ugovor prije potpisivanja.'],
    ]],
    ['Register // Register // Registar', 'küplere bindi → çok öfkelendi', [
      ['Müdür bu duruma çok öfkelendi.', 'The director was very angry about this. // Der Direktor war darüber sehr verärgert. // Direktor se jako naljutio zbog ovoga.'],
    ]],
  ],
  mist: [
    ['Gözümü tuttu çanta. (meant: I liked the bag)', 'Çanta gözümü tuttu.', 'The thing you like is the subject. // Das Gefallende ist Subjekt. // Ono što se sviđa je subjekat.'],
    ['Raporu göz attım.', 'Rapora göz attım.', 'göz atmak takes the dative. // Dativ. // Dativ.'],
    ['Gözünü beş aç!', 'Gözünü dört aç!', 'Fixed words can\'t be changed. // Feste Wörter. // Ustaljene riječi.'],
  ],
  x: [
    Z('affix_exercise', 'Bu ev göz___ tuttu (our). · Uyarılar___ kulak asmadı.', ['ümüzü :: ümüzü,ümüz,ümüze', 'a :: a,ı,da']),
    C('correct_sentence_selection', 'Formal version of "Patron küplere bindi"? // Formelle Version? // Formalna verzija?', ['Yönetici bu duruma çok öfkelendi.', 'Patronun tepesi attı.', 'Patron havaya uçtu.'], 0),
    M('word_matching', [['ipe un sermek', 'to make excuses // Ausreden erfinden // izmišljati izgovore'], ['göz boyamak', 'to deceive with appearances // Sand in die Augen streuen // zamazivati oči'], ['kulp takmak', 'to find fault // etwas auszusetzen haben // nalaziti zamjerke'], ['eli kulağında', 'imminent // steht bevor // samo što nije']]),
    I('sentence_transformation', 'Change to "I": Ali\'nin tepesi attı. → … // Zu „ich“. // U „ja“.', 'Tepem attı.|Benim tepem attı.'),
  ],
  rel: 'proverbs-atasozleri possessive-suffixes dative-case',
};
