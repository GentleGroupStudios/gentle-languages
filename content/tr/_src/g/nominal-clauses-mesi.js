const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-nominal-clauses-mesi', level: 'B1', cat: 'subordination',
  t: 'Noun clauses with -mA + possessive: gelmeni istiyorum // Nominalsätze mit -mA + Possessiv: gelmeni istiyorum // Imeničke rečenice s -mA + posvojni nastavak: gelmeni istiyorum', tr: '-mA + iyelik ile isim cümlecikleri',
  e: {
    en: `## "I want you to come": -mA + possessive

In A2 you met the verbal noun **-mA** (*yüzmeyi seviyorum*). When the clause has **its own subject**, -mA takes a possessive suffix for that subject:

| person | form | example |
|---|---|---|
| (ben) | -mAm | gel**mem** |
| (sen) | -mAn | gel**men** |
| (o) | -mAsI | gel**mesi** |
| (biz) | -mAmIz | gel**memiz** |
| (siz) | -mAnIz | gel**meniz** |
| (onlar) | -mAlArI | gel**meleri** |

Then a **case suffix** follows, as the main verb requires:

- *Raporu cumaya kadar bitir**menizi** rica ediyorum.* – I ask that you finish the report by Friday. (rica etmek + accusative)
- *Ali'nin erken gel**mesini** istiyorum.* – I want Ali to come early. (istemek + accusative)
- *Toplantıya katıl**manıza** gerek yok.* – You don't need to attend the meeting. (gerek + dative)
- *Geç kal**masından** hoşlanmıyorum.* – I don't like him being late. (hoşlanmak + ablative)

### As a subject: önemli, mümkün, lazım
- *Zamanında gel**meniz** önemli.* – It is important that you come on time.
- *Yarın bitir**memiz** mümkün değil.* – It's not possible for us to finish tomorrow.

### The subject of the clause
A noun subject takes the genitive: ***Müdürün*** *onay vermesi gerekiyor.* – The manager needs to approve. Pronoun subjects are usually dropped: *(senin) gelmen*.

### -mA vs. -mAk
Same subject → -mAk/-mAyI: *Gitmek istiyorum* (I want to go). Different subject → -mA + possessive: *Gitmeni istiyorum* (I want you to go).`,
    de: `## „Ich möchte, dass du kommst“: -mA + Possessiv

Hat der Nebensatz ein **eigenes Subjekt**, bekommt das Verbalnomen **-mA** eine Possessivendung:

| Person | Form | Beispiel |
|---|---|---|
| ben | -mAm | gelmem |
| sen | -mAn | gelmen |
| o | -mAsI | gelmesi |
| biz | -mAmIz | gelmemiz |
| siz | -mAnIz | gelmeniz |
| onlar | -mAlArI | gelmeleri |

Danach folgt der Kasus, den das Hauptverb verlangt:
- *Raporu cumaya kadar bitirmenizi rica ediyorum.* – Ich bitte Sie, den Bericht bis Freitag fertigzustellen. (Akk.)
- *Toplantıya katılmanıza gerek yok.* – Sie müssen nicht an der Besprechung teilnehmen. (Dat.)
- *Geç kalmasından hoşlanmıyorum.* – Ich mag es nicht, dass er zu spät kommt. (Abl.)

### Als Subjekt
*Zamanında gelmeniz önemli.* – Es ist wichtig, dass Sie pünktlich kommen.

### Subjekt im Genitiv
*Müdürün onay vermesi gerekiyor.* – Der Chef muss zustimmen.

### -mA oder -mAk?
Gleiches Subjekt → *Gitmek istiyorum.* Anderes Subjekt → *Gitmeni istiyorum.* (wie dt. „dass“-Satz)`,
    bs: `## „Želim da dođeš“: -mA + posvojni nastavak

Kad zavisna rečenica ima **svoj subjekat**, glagolska imenica **-mA** dobija posvojni nastavak:

| lice | oblik | primjer |
|---|---|---|
| ben | -mAm | gelmem |
| sen | -mAn | gelmen |
| o | -mAsI | gelmesi |
| biz | -mAmIz | gelmemiz |
| siz | -mAnIz | gelmeniz |
| onlar | -mAlArI | gelmeleri |

Zatim dolazi padež koji traži glavni glagol:
- *Raporu cumaya kadar bitirmenizi rica ediyorum.* – Molim vas da izvještaj završite do petka. (ak.)
- *Toplantıya katılmanıza gerek yok.* – Ne morate prisustvovati sastanku. (dat.)
- *Geç kalmasından hoşlanmıyorum.* – Ne sviđa mi se što kasni. (abl.)

### Kao subjekat
*Zamanında gelmeniz önemli.* – Važno je da dođete na vrijeme.

### Subjekat u genitivu
*Müdürün onay vermesi gerekiyor.* – Direktor treba dati saglasnost.

### -mA ili -mAk?
Isti subjekat → *Gitmek istiyorum* (želim ići). Drugi subjekat → *Gitmeni istiyorum* (želim da ti ideš). To odgovara našoj konstrukciji „da + prezent“.`,
  },
  rules: [
    ['-mA + possessive + case // -mA + Possessiv + Kasus // -mA + posvojni + padež', 'istemek, rica etmek, beklemek → accusative; gerek, izin vermek → dative; hoşlanmak, korkmak → ablative. // istemek, rica etmek → Akk.; gerek → Dat.; hoşlanmak, korkmak → Abl. // istemek, rica etmek → ak.; gerek → dat.; hoşlanmak, korkmak → abl.', [
      ['Herkesin saat dokuzda burada olmasını bekliyorum.', 'I expect everyone to be here at nine. // Ich erwarte, dass alle um neun hier sind. // Očekujem da svi budu ovdje u devet.'],
      ['Çocukların gece dışarı çıkmasına izin vermiyorum.', 'I don\'t let the children go out at night. // Ich erlaube den Kindern nicht, nachts auszugehen. // Ne dozvoljavam djeci da noću izlaze.'],
    ]],
    ['Clause as subject // Satz als Subjekt // Rečenica kao subjekat', 'With önemli, mümkün, zor, kolay, lazım, gerek: no case. // Mit önemli, mümkün, zor, kolay: ohne Kasus. // Uz önemli, mümkün, zor, kolay: bez padeža.', [
      ['Bu işi bir günde bitirmemiz zor.', 'It\'s hard for us to finish this job in a day. // Es ist schwer, diese Arbeit an einem Tag zu schaffen. // Teško nam je završiti ovaj posao za jedan dan.'],
    ]],
    ['Negative -mAmA- // Verneinung -mAmA- // Negacija -mAmA-', 'gelmemesi, unutmamanız. // gelmemesi, unutmamanız. // gelmemesi, unutmamanız.', [
      ['Şifreyi kimseye söylememeniz gerekiyor.', 'You must not tell anyone the password. // Sie dürfen das Passwort niemandem sagen. // Ne smijete nikome reći lozinku.'],
    ]],
  ],
  mist: [
    ['Senin gelmek istiyorum.', 'Gelmeni istiyorum.', 'Different subject → -mA + possessive. // Anderes Subjekt → -mA + Possessiv. // Drugi subjekat → -mA + posvojni.'],
    ['Müdür onay vermesi gerekiyor.', 'Müdürün onay vermesi gerekiyor.', 'The subject of the clause is in the genitive. // Das Subjekt steht im Genitiv. // Subjekat je u genitivu.'],
    ['Gelmenize rica ediyorum.', 'Gelmenizi rica ediyorum.', 'rica etmek takes the accusative. // rica etmek verlangt den Akkusativ. // rica etmek traži akuzativ.'],
  ],
  x: [
    Z('affix_exercise', '(sen) Erken gel___ istiyorum. · (siz) Formu doldur___ rica ediyorum. · (o) Geç kal___ hoşlanmıyorum.', ['meni :: meni,mene,mek', 'manızı :: manızı,manıza,mak', 'masından :: masından,masını,maktan']),
    C('case_selection', 'Toplantıya katılmanız___ gerek yok. // Sie müssen nicht teilnehmen. // Ne morate prisustvovati.', ['a', 'ı', 'dan'], 0),
    I('sentence_transformation', 'Rewrite: Sen burada kal. Ben bunu istiyorum. → Burada … // Umformen. // Preoblikuj.', 'Burada kalmanı istiyorum.'),
    M('word_matching', [['gelmem', 'that I come // dass ich komme // da dođem'], ['gelmesi', 'that he/she comes // dass er/sie kommt // da on/ona dođe'], ['gelmemiz', 'that we come // dass wir kommen // da dođemo'], ['gelmeleri', 'that they come // dass sie kommen // da oni dođu']]),
  ],
  rel: 'verbal-noun-me mesi-gerek noun-clauses-dik infinitive-mek',
};
