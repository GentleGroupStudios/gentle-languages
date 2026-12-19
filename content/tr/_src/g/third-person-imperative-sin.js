const { C, Z, I } = require('../h');
module.exports = {
  id: 'tr-g-third-person-imperative-sin', level: 'A2', cat: 'verbs',
  t: 'Third-person imperative -sIn: gelsin, olsun, mutlu olsun // Imperativ der 3. Person -sIn: gelsin, olsun, mutlu olsun // Imperativ 3. lica -sIn: gelsin, olsun, mutlu olsun', tr: 'Üçüncü tekil/çoğul kişi emir: -sIn / -sInlAr',
  e: {
    en: `## "Let him come", "May it be…"

The 3rd-person imperative is formed with **-sIn** (singular) and **-sInlAr** (plural), with 4-way harmony: **-sın / -sin / -sun / -sün**.

| verb | 3sg | 3pl |
|---|---|---|
| gelmek | gel**sin** | gel**sinler** |
| almak | al**sın** | al**sınlar** |
| olmak | ol**sun** | ol**sunlar** |
| görmek | gör**sün** | gör**sünler** |
| beklemek | bekle**sin** | bekle**sinler** |

Negative: **-mAsIn** – *gelmesin* (he shouldn't come), *üzülmesin* (may she not be sad).

### 1. Instructions about a third person
> Ahmet içeri **gelsin**. – Let Ahmet come in. / Ahmet should come in.
> Çocuklar **beklesinler**. – The children should wait.
> Biraz **dinlensin**. – Let him rest a bit.

### 2. Wishes and blessings – very frequent!
Many fixed good wishes use **olsun**:
- **Geçmiş olsun!** – Get well soon / Sorry to hear that (lit. may it be past)
- **Kolay gelsin!** – Have an easy job (said to someone working)
- **Afiyet olsun!** – Enjoy your meal
- **Bayramınız kutlu olsun!** – Happy holiday!
- **Mutlu olsunlar!** – May they be happy! (about a couple)
- **Allah razı olsun!** – God bless you / Thank you so much
- **Allah rahmet eylesin.** – May God have mercy on him/her (condolence)
- **Güle güle kullanın!** – Enjoy using it (for something new)

### 3. "Whatever / no matter"
> Ne **olursa olsun**… – Whatever happens… · **Olsun!** – Never mind / Doesn't matter.`,
    de: `## „Er soll kommen“, „Möge es … sein“

Imperativ der 3. Person: **-sIn** (Sg.) und **-sInlAr** (Pl.), vierfache Harmonie **-sın / -sin / -sun / -sün**:
*gelsin, alsın, olsun, görsün · gelsinler, olsunlar*. Verneinung **-mAsIn**: *gelmesin*.

### 1. Anweisungen über Dritte
> Ahmet içeri **gelsin**. – Ahmet soll hereinkommen.
> Çocuklar **beklesinler**. – Die Kinder sollen warten.

### 2. Wünsche – sehr häufig!
**Geçmiş olsun!** (Gute Besserung) · **Kolay gelsin!** (Frohes Schaffen) · **Afiyet olsun!** (Guten Appetit) · **Bayramınız kutlu olsun!** (Frohes Fest) · **Mutlu olsunlar!** (Mögen sie glücklich sein) · **Allah razı olsun!** (Vergelt\'s Gott) · **Allah rahmet eylesin.** (Beileid) · **Güle güle kullanın!** (Viel Freude damit)

### 3. „Egal“
*Ne olursa olsun* – was auch immer passiert · *Olsun!* – Macht nichts!`,
    bs: `## „Neka dođe“, „Neka bude…“

Imperativ 3. lica: **-sIn** (jd.) i **-sInlAr** (mn.), četverostruka harmonija **-sın / -sin / -sun / -sün**:
*gelsin, alsın, olsun, görsün · gelsinler, olsunlar*. Odrično **-mAsIn**: *gelmesin* (neka ne dolazi).

Bosanski ima isti oblik: **neka** + glagol!

### 1. Upute za treću osobu
> Ahmet içeri **gelsin**. – Neka Ahmet uđe.
> Çocuklar **beklesinler**. – Neka djeca čekaju.

### 2. Želje – vrlo često!
**Geçmiş olsun!** (Brzo ozdravi / Neka je prošlo) · **Kolay gelsin!** (Lako ti bilo / Sretno s poslom) · **Afiyet olsun!** (Prijatno) · **Bayramınız kutlu olsun!** (Bajram šerif mubarek olsun / Sretan bajram) · **Mutlu olsunlar!** (Neka su sretni) · **Allah razı olsun!** (Allah te nagradio / Hvala) · **Allah rahmet eylesin.** (Allah mu se smilovao) · **Güle güle kullanın!** (Sa srećom nosili/koristili)

### 3. „Svejedno“
*Ne olursa olsun* – šta god da se desi · *Olsun!* – Nema veze!`,
  },
  rules: [
    ['Form // Bildung // Tvorba', '-sIn / -sInlAr, negative -mAsIn. // Verneinung -mAsIn. // Odrično -mAsIn.', [
      ['Doktor gelsin, sonra karar verelim.', 'Let the doctor come, then let\'s decide. // Der Arzt soll kommen, dann entscheiden wir. // Neka dođe doktor, pa ćemo odlučiti.'],
      ['Kimse üzülmesin!', 'Let nobody be sad! // Niemand soll traurig sein! // Neka niko ne bude tužan!'],
    ]],
    ['Wishes // Wünsche // Želje', 'olsun in fixed wishes. // olsun in festen Wünschen. // olsun u ustaljenim željama.', [
      ['Yeni yaşın kutlu olsun!', 'Happy birthday! (lit. may your new age be blessed) // Alles Gute zum Geburtstag! // Sretan rođendan!'],
      ['Allah mesut etsin!', 'May God make them happy! (to newlyweds) // Gott mache sie glücklich! // Neka ih Bog usreći!'],
    ]],
  ],
  mist: [
    ['Geçmiş olsın!', 'Geçmiş olsun!', 'o → -sun. // o → -sun. // o → -sun.'],
    ['Çocuklar oynasınlar mı değil.', 'Çocuklar oynamasınlar.', 'Negative: -mA before -sIn. // Verneinung: -mA vor -sIn. // Negacija: -mA ispred -sIn.'],
    ['Afiyet olsun! (to someone who is ill)', 'Geçmiş olsun!', 'Afiyet olsun is only for food. // nur beim Essen. // samo za jelo.'],
  ],
  x: [
    Z('affix_exercise', 'Ali biraz bekle___. · Misafirler içeri gir___. · Bayramınız kutlu ol___!', ['sin :: sin,sın,sun', 'sinler :: sinler,sınlar,sin', 'sun :: sun,sın,sün']),
    C('appropriate_response', 'Your colleague is ill. // Deine Kollegin ist krank. // Koleginica je bolesna.', ['Geçmiş olsun!', 'Afiyet olsun!', 'Kolay gelsin!'], 0),
    I('sentence_transformation', 'Make it a 3rd-person instruction: Sen bekle. → Mehmet … // In die 3. Person. // U treće lice.', 'Mehmet beklesin.'),
  ],
  rel: 'imperative-polite optative suggestions-invitations',
};
