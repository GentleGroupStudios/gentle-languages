const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-formal-register', level: 'B1', cat: 'register',
  t: 'Formal written Turkish: -mAktAdIr, arz ederim, -DIğI takdirde // Formelles Schrifttürkisch // Formalni pisani turski', tr: 'resmî yazı dili',
  e: {
    en: `## Formal (official) Turkish

Letters from offices, universities and companies use a recognisable formal style.

### 1. Verb forms
| everyday | formal | meaning |
|---|---|---|
| *Bekliyoruz.* | *Bekle**mekteyiz**.* | We are waiting / We await. |
| *Kapalı.* | *Kapalı**dır**.* | It is closed. |
| *Başladı.* | *Başla**mıştır**.* | It has started. |
| *Gönderdik.* | *Gönderil**miştir**.* | It has been sent. |
- **-mAktA + -DIr / person**: formal present (*devam etmektedir* – is continuing).
- **-DIr** after nouns/adjectives and **-mIştIr** for completed facts.
- **Passive** is very common: *Başvurular e-posta ile alınmaktadır.* – Applications are accepted by email.

### 2. Polite formulas
- *… rica ederim.* – I kindly request …
- *Gereğini **arz ederim**.* – I respectfully submit (to a higher authority; in petitions).
- *Bilgilerinize **sunarım**.* – I submit this for your information.
- *Saygılarımla* – Respectfully / Kind regards.
- Nominalised requests: *Belgelerin teslim edil**mesi rica olunur**.* – Submission of the documents is requested.

### 3. Formal connectors
| formal | everyday | meaning |
|---|---|---|
| **-DIğI takdirde** | -sA | if, in case |
| **ilgili** | o konudaki | relevant, concerned |
| **söz konusu** | bu, o | the … in question |
| **nedeniyle / -DAn dolayı** | yüzünden, için | due to |
| **-DAn itibaren** | -DAn başlayarak | as of, from |
| **… hususunda** | … konusunda | regarding |
| **tarafından** | -(passive agent) | by |

*Belgeleri eksiksiz teslim ett**iğiniz takdirde** başvurunuz değerlendirilecektir.* – If you submit the documents completely, your application will be evaluated.
*Söz konusu belge 1 Eylül'**den itibaren** geçersizdir.* – The document in question is invalid as of 1 September.

### 4. Address
*Sayın* + (title +) surname/full name: *Sayın Prof. Dr. Ayşe Demir*, *Sayın Yetkili* (To whom it may concern). Use **siz** forms throughout.`,
    de: `## Formelles (amtliches) Türkisch

**Verbformen:** *Beklemekteyiz* (wir erwarten), *Kapalıdır* (ist geschlossen), *Başlamıştır* (hat begonnen), viel **Passiv**: *Başvurular e-posta ile alınmaktadır.*

**Formeln:** *… rica ederim* (ich bitte), *Gereğini arz ederim* (ich bitte ergebenst um Erledigung – in Anträgen), *Bilgilerinize sunarım* (zur Kenntnisnahme), *Saygılarımla* (Mit freundlichen Grüßen). *… teslim edilmesi rica olunur* – um Abgabe wird gebeten.

**Konnektoren:** **-DIğI takdirde** (falls), **ilgili** (betreffend), **söz konusu** (besagte/r), **nedeniyle** (wegen), **-DAn itibaren** (ab), **… hususunda** (bezüglich), **tarafından** (von, beim Passiv).

*Belgeleri eksiksiz teslim ettiğiniz takdirde başvurunuz değerlendirilecektir.*

Anrede: *Sayın* + Titel + Name; *Sayın Yetkili* (Sehr geehrte Damen und Herren); durchgehend **siz**.`,
    bs: `## Formalni (službeni) turski

**Glagolski oblici:** *Beklemekteyiz* (očekujemo), *Kapalıdır* (zatvoreno je), *Başlamıştır* (počelo je), mnogo **pasiva**: *Başvurular e-posta ile alınmaktadır.*

**Formule:** *… rica ederim* (molim), *Gereğini arz ederim* (molim da se postupi – u molbama), *Bilgilerinize sunarım* (na znanje), *Saygılarımla* (S poštovanjem). *… teslim edilmesi rica olunur* – moli se predaja.

**Veznici:** **-DIğI takdirde** (ukoliko), **ilgili** (relevantan, nadležan), **söz konusu** (navedeni), **nedeniyle** (zbog), **-DAn itibaren** (od), **… hususunda** (u vezi s), **tarafından** (od strane).

*Belgeleri eksiksiz teslim ettiğiniz takdirde başvurunuz değerlendirilecektir.*

Obraćanje: *Sayın* + titula + ime; *Sayın Yetkili* (Poštovani); stalno **siz**.`,
  },
  rules: [
    ['-mAktAdIr / -mIştIr: formal tense forms // förmliche Zeitformen // formalni vremenski oblici', 'devam etmektedir, başlamıştır, alınmaktadır', [
      ['Kayıt işlemleri 5 Eylül\'de başlamaktadır.', 'Registration begins on 5 September. // Die Einschreibung beginnt am 5. September. // Upis počinje 5. septembra.'],
      ['Toplantı ertelenmiştir.', 'The meeting has been postponed. // Die Sitzung wurde verschoben. // Sastanak je odgođen.'],
    ]],
    ['-DIğI takdirde = if / in case (formal) // falls // ukoliko', 'ettiğiniz takdirde, olmadığı takdirde', [
      ['Belgeler eksik olduğu takdirde başvuru kabul edilmeyecektir.', 'If documents are missing, the application will not be accepted. // Falls Unterlagen fehlen, wird der Antrag nicht angenommen. // Ukoliko dokumenti nedostaju, prijava neće biti prihvaćena.'],
    ]],
    ['ilgili, söz konusu, -DAn itibaren', 'ilgili birim, söz konusu belge, yarından itibaren', [
      ['Söz konusu ücret ilgili hesaba yatırılmalıdır.', 'The fee in question must be paid into the relevant account. // Die besagte Gebühr ist auf das betreffende Konto einzuzahlen. // Navedena taksa mora se uplatiti na odgovarajući račun.'],
    ]],
  ],
  mist: [
    ['Sayın Ahmet!', 'Sayın Ahmet Yılmaz, / Sayın Yılmaz,', 'Sayın + full name or surname, not first name alone. // Sayın + voller Name. // Sayın + puno ime.'],
    ['Belgeleri getirirseniz takdirde', 'Belgeleri getirdiğiniz takdirde', 'takdirde follows -DIğI + possessive. // takdirde nach -DIğI. // takdirde iza -DIğI.'],
    ['Bilgilerinize sunuyorum kanka.', 'Bilgilerinize sunarım.', 'Formal letters use the aorist formula, no slang. // Aorist-Formel, kein Slang. // Aorist formula, bez slenga.'],
  ],
  x: [
    K('word_categorization', [['formal // förmlich // formalno', ['beklemekteyiz', 'arz ederim', 'söz konusu', '-DIğI takdirde']], ['everyday // alltäglich // svakodnevno', ['bekliyoruz', 'rica ediyorum ya', 'bu', 'eğer -sA']]]),
    I('sentence_transformation', 'Make it formal with -mAktAdIr: Başvuruları e-postayla alıyoruz. → Başvurular e-postayla … // Förmlich. // Formalno.', 'Başvurular e-postayla alınmaktadır.|Başvurular e-posta ile alınmaktadır.'),
    Z('fill_blank', 'Belgeleri teslim ett___ takdirde işleminiz başlayacaktır. · 1 Ocak\'tan ___ yeni ücretler geçerlidir.', ['iğiniz :: iğiniz,seniz,ip', 'itibaren :: itibaren,takdirde,rağmen']),
    M('word_matching', [['söz konusu', 'the … in question // besagte/r // navedeni'], ['-DIğI takdirde', 'in case, if // falls // ukoliko'], ['-DAn itibaren', 'as of // ab // od'], ['hususunda', 'regarding // bezüglich // u vezi s']]),
    C('correct_sentence_selection', 'Which is the best opening for a formal letter to an unknown official? // Beste Anrede? // Najbolje obraćanje?', ['Sayın Yetkili,', 'Selam canım,', 'Hey hocam,'], 0),
  ],
  rel: 'passive-voice address-forms nominal-clauses-mesi colloquial-forms',
};
