const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-copula-personal-suffixes', cat: 'suffixes',
  t: '"To be": the personal suffixes // „Sein“: die Personalendungen // „Biti“: lični nastavci', tr: 'Ek fiil: kişi ekleri',
  e: {
    en: `## There is no verb "to be"

English says *I **am** a student*. Turkish attaches a short **personal suffix** to the noun or adjective:

**öğrenci** (student) → **öğrenci-yim** (I am a student)

| person | suffix | öğretmen | yorgun | hazır | üzgün |
|---|---|---|---|---|---|
| ben | -(y)Im | öğretmen**im** | yorgun**um** | hazır**ım** | üzgün**üm** |
| sen | -sIn | öğretmen**sin** | yorgun**sun** | hazır**sın** | üzgün**sün** |
| o | – | öğretmen | yorgun | hazır | üzgün |
| biz | -(y)Iz | öğretmen**iz** | yorgun**uz** | hazır**ız** | üzgün**üz** |
| siz | -sInIz | öğretmen**siniz** | yorgun**sunuz** | hazır**sınız** | üzgün**sünüz** |
| onlar | (-lAr) | öğretmen(**ler**) | yorgun(**lar**) | hazır(**lar**) | üzgün(**ler**) |

- The capital **I** = ı/i/u/ü by four-way vowel harmony.
- **(y)**: after a vowel, add y – *öğrenci**y**im, mutlu**y**uz, hasta**y**ım*.
- 3rd person singular has **no ending**: *O yorgun* = He/She is tired.
- With **onlar**, -lAr is optional and often left out for people: *Onlar öğrenci(ler)*.
- No article with jobs: *Ben doktorum* (not *bir doktorum*).
- In formal writing the 3rd person can take **-DIr**: *Ankara başkenttir* (Ankara is the capital).

The pronoun is usually dropped: *Öğretmenim* = I am a teacher.`,
    de: `## Es gibt kein Verb „sein“

Statt *ich **bin** Student* hängt man eine kurze **Personalendung** an Nomen oder Adjektiv:

**öğrenci** (Student) → **öğrenci-yim** (ich bin Student)

| Person | Endung | öğretmen | yorgun | hazır | üzgün |
|---|---|---|---|---|---|
| ben | -(y)Im | öğretmen**im** | yorgun**um** | hazır**ım** | üzgün**üm** |
| sen | -sIn | öğretmen**sin** | yorgun**sun** | hazır**sın** | üzgün**sün** |
| o | – | öğretmen | yorgun | hazır | üzgün |
| biz | -(y)Iz | öğretmen**iz** | yorgun**uz** | hazır**ız** | üzgün**üz** |
| siz | -sInIz | öğretmen**siniz** | yorgun**sunuz** | hazır**sınız** | üzgün**sünüz** |
| onlar | (-lAr) | öğretmen(**ler**) | yorgun(**lar**) | hazır(**lar**) | üzgün(**ler**) |

- Großes **I** = ı/i/u/ü nach der vierfachen Vokalharmonie.
- **(y)**: nach Vokal ein y – *öğrenci**y**im, hasta**y**ım*.
- 3. Person Singular: **keine Endung** – *O yorgun* = Er/Sie ist müde.
- Wie im Deutschen kein Artikel bei Berufen: *Ben doktorum* = Ich bin Arzt.
- Höfliches *Sie* = siz-Form: *Siz öğretmensiniz* = Sie sind Lehrer.
- In formellen Texten bekommt die 3. Person oft **-DIr**: *Ankara başkenttir*.

Das Pronomen fällt meist weg: *Öğretmenim* = Ich bin Lehrer.`,
    bs: `## Glagol „biti“ je nastavak

Bosanski kaže *ja **sam** student* ili *student **sam***. Turski taj „sam“ zalijepi za riječ kao **lični nastavak**:

**öğrenci** (student) → **öğrenci-yim** (student sam)

| lice | nastavak | öğretmen | yorgun | hazır | üzgün |
|---|---|---|---|---|---|
| ben | -(y)Im | öğretmen**im** | yorgun**um** | hazır**ım** | üzgün**üm** |
| sen | -sIn | öğretmen**sin** | yorgun**sun** | hazır**sın** | üzgün**sün** |
| o | – | öğretmen | yorgun | hazır | üzgün |
| biz | -(y)Iz | öğretmen**iz** | yorgun**uz** | hazır**ız** | üzgün**üz** |
| siz | -sInIz | öğretmen**siniz** | yorgun**sunuz** | hazır**sınız** | üzgün**sünüz** |
| onlar | (-lAr) | öğretmen(**ler**) | yorgun(**lar**) | hazır(**lar**) | üzgün(**ler**) |

- Veliko **I** = ı/i/u/ü po četverostrukoj harmoniji.
- **(y)**: iza vokala dodaje se y – *öğrenci**y**im, hasta**y**ım*.
- 3. lice jednine **nema nastavka**: *O yorgun* = On/Ona je umoran/umorna.
- Pridjevi nemaju rod: *yorgunum* = umoran sam **i** umorna sam.
- Uz zanimanja nema „bir“: *Ben doktorum* = Ja sam doktor.
- U formalnom pisanju 3. lice često dobija **-DIr**: *Ankara başkenttir*.

Zamjenica se obično izostavlja, kao u bosanskom: *Öğretmenim* = Nastavnik sam.`,
  },
  rules: [
    ['The suffix follows four-way harmony // Die Endung folgt der vierfachen Harmonie // Nastavak slijedi četverostruku harmoniju', '-(y)Im, -sIn, -(y)Iz, -sInIz take ı, i, u or ü according to the last vowel. // -(y)Im, -sIn, -(y)Iz, -sInIz bekommen ı, i, u oder ü je nach letztem Vokal. // -(y)Im, -sIn, -(y)Iz, -sInIz dobijaju ı, i, u ili ü prema posljednjem vokalu.', [
      ['Ben hazırım. – Ben iyiyim. – Ben yorgunum. – Ben üzgünüm.', 'I am ready / fine / tired / sad. // Ich bin bereit / gut / müde / traurig. // Spreman / dobro / umoran / tužan sam.'],
    ]],
    ['Buffer y after vowels // Puffer-y nach Vokalen // Spojno y iza vokala', 'In the 1st person, a word ending in a vowel takes y before the suffix. // In der 1. Person steht nach Vokal ein y. // U 1. licu iza vokala dolazi y.', [
      ['Ben hastayım. – Biz öğrenciyiz.', 'I am ill. – We are students. // Ich bin krank. – Wir sind Studenten. // Bolestan sam. – Mi smo studenti.'],
    ]],
    ['No ending in the 3rd person singular // Keine Endung in der 3. Person Singular // Nema nastavka u 3. licu jednine', 'o + noun/adjective is a complete sentence. // o + Nomen/Adjektiv ist ein vollständiger Satz. // o + imenica/pridjev je potpuna rečenica.', [
      ['O öğretmen. – Ayşe mutlu.', 'He/She is a teacher. – Ayşe is happy. // Er/Sie ist Lehrer(in). – Ayşe ist glücklich. // On/Ona je nastavnik/nastavnica. – Ayşe je sretna.'],
    ]],
  ],
  mist: [
    ['Ben öğrenci.', 'Ben öğrenciyim.', 'Don\'t forget the personal ending – the pronoun alone does not mean "I am". // Die Endung nicht vergessen – das Pronomen allein heißt nicht „ich bin“. // Ne zaboravi nastavak – sama zamjenica ne znači „ja sam“.'],
    ['Ben bir öğretmenim.', 'Ben öğretmenim.', 'English "a teacher" → no bir with professions in Turkish. // Englisch „a teacher“ → im Türkischen kein bir. // Engleski „a teacher“ → u turskom bez bir.'],
    ['Biz doktoriz.', 'Biz doktoruz.', 'Last vowel o → u. // Letzter Vokal o → u. // Posljednji vokal o → u.'],
    ['Sen hastasın değil.', 'Sen hasta değilsin.', 'In the negative the ending moves to değil (see değil). // In der Verneinung wandert die Endung an değil. // U negaciji nastavak prelazi na değil.'],
  ],
  x: [
    Z('affix_exercise', 'Ben mutlu___. Sen evli___. Siz yorgun___.', ['yum :: um,yum,yim', 'sin :: sın,sin,sun', 'sunuz :: sınız,siniz,sunuz']),
    I('translate_sentence', 'Translate: You (siz) are a doctor. // Übersetze: Sie sind Arzt. // Prevedi: Vi ste doktor.', 'Siz doktorsunuz.|Doktorsunuz.'),
    C('correct_sentence_selection', 'Which sentence means "She is tired"? // Welcher Satz heißt „Sie ist müde“? // Koja rečenica znači „Ona je umorna“?', ['O yorgun.', 'O yorgunum.', 'Onlar yorgunsun.'], 0),
  ],
  rel: 'vowel-harmony-four-way buffer-consonants personal-pronouns negation-degil question-particle-mi',
};
