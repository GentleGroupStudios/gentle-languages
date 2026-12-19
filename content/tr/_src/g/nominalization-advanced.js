const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-nominalization-advanced', level: 'B2', cat: 'clauses',
  t: 'Advanced nominalisation: -mA / -Iş / -DIk + case, and noun chains in official texts // Fortgeschrittene Nominalisierung // Napredna nominalizacija', tr: 'isimleştirme',
  e: {
    en: `## Verbs used as nouns

Where English uses *that*-clauses, *-ing* forms or infinitives, Turkish turns the verb into a noun and gives it **possessive + case endings**.

| form | use | example |
|---|---|---|
| **-mA** + poss. | the action (wanted, planned, feared) | Binanın yık**ılması** planlanıyor. |
| **-DIk / -(y)AcAk** + poss. | a fact (known, said, seen) | Binanın yık**ıldığını** gördüm. |
| **-(y)Iş** | the manner, or one instance | Konuşma**sı** değil, konuş**uşu** beni şaşırttı. |
| **-mAk** | infinitive, often without possessive | Burada yaşa**mak** zor. |

### Case = role in the sentence
- subject: Kiraların art**ması** herkesi etkiliyor.
- object (-I): Binanın güçlendirilme**sini** istiyoruz.
- dative (-A): karar vermek, izin vermek, karşı çıkmak, sevinmek, şaşırmak → yıkıl**masına** karşı çıktılar.
- ablative (-DAn): korkmak, şikâyet etmek, hoşlanmak, bıkmak, vazgeçmek → art**masından** korkuyorum.
- instrumental (-(y)lA): by / with → park genişletil**mesiyle** …
- with postpositions: -mAsI için (purpose), -mAsInA rağmen (despite), -mAsIndAn sonra/önce, -mAsI nedeniyle (because of).

### Noun chains in official texts
Official Turkish piles up nominalised forms: *Binaların güçlendirilmesi çalışmalarının hızlandırılması planlanmaktadır.* Read from the **end**: *planlanmaktadır* (is planned) ← *hızlandırılması* (the speeding up) ← *çalışmalarının* (of the work) ← *güçlendirilmesi* (of strengthening) ← *binaların* (the buildings). Typical words: **söz konusu** (the said), **ilişkin / dair** (concerning), **kapsamında** (within the scope of), **yönelik** (aimed at), **-mAsI amacıyla** (with the aim of).

In your own writing: one or two links are elegant; four or five make a text hard to read.`,
    de: `## Verben als Nomen

Wo Deutsch dass-Sätze oder Infinitive nutzt, macht Türkisch das Verb zum Nomen mit **Possessiv + Kasus**.

- **-mA**: Handlung (gewollt, geplant, befürchtet): *Binanın yıkılması planlanıyor.*
- **-DIk / -(y)AcAk**: Tatsache: *Binanın yıkıldığını gördüm.*
- **-(y)Iş**: Art und Weise: *konuşuşu* (seine Art zu sprechen).
- Kasus zeigt die Rolle: Dativ bei *karar vermek, karşı çıkmak, izin vermek*; Ablativ bei *korkmak, şikâyet etmek, bıkmak*; *-mAsI için* (damit), *-mAsInA rağmen* (obwohl), *-mAsI nedeniyle* (wegen).
- **Nominalketten** in Amtstexten von hinten lesen: *Binaların güçlendirilmesi çalışmalarının hızlandırılması planlanmaktadır.* = Geplant ist die Beschleunigung der Arbeiten zur Verstärkung der Gebäude. Typisch: *söz konusu, ilişkin, kapsamında, yönelik, amacıyla.*`,
    bs: `## Glagoli kao imenice

Gdje bosanski koristi klauze s *da* ili glagolske imenice, turski pretvara glagol u imenicu s **posvojnim + padežnim nastavkom**.

- **-mA**: radnja (željena, planirana, strahovana): *Binanın yıkılması planlanıyor.*
- **-DIk / -(y)AcAk**: činjenica: *Binanın yıkıldığını gördüm.*
- **-(y)Iş**: način: *konuşuşu* (njegov način govora).
- Padež pokazuje ulogu: dativ uz *karar vermek, karşı çıkmak, izin vermek*; ablativ uz *korkmak, şikâyet etmek, bıkmak*; *-mAsI için* (da bi), *-mAsInA rağmen* (iako), *-mAsI nedeniyle* (zbog).
- **Imenički lanci** u službenim tekstovima čitaju se od kraja: *Binaların güçlendirilmesi çalışmalarının hızlandırılması planlanmaktadır.* = Planira se ubrzanje radova na ojačavanju zgrada. Tipično: *söz konusu, ilişkin, kapsamında, yönelik, amacıyla.*`,
  },
  rules: [
    ['-mAsI + case shows the role // -mAsI + Kasus // -mAsI + padež', '-mAsInA karşı çıkmak · -mAsIndAn korkmak · -mAsInI istemek', [
      ['Öğrenciler sınavın ertelenmesine sevindi.', 'The students were glad the exam was postponed. // Die Studierenden freuten sich über die Verschiebung der Prüfung. // Studenti su se obradovali odgađanju ispita.'],
      ['Yaşlılar yalnız kalmaktan korkuyor.', 'Old people are afraid of being left alone. // Ältere haben Angst, allein zu bleiben. // Stariji se boje da ne ostanu sami.'],
    ]],
    ['-mA (action) vs. -DIk (fact) // Handlung vs. Tatsache // radnja vs. činjenica', 'gelmesini istiyorum ↔ geldiğini biliyorum', [
      ['Taşınmanı istemiyorum ama taşındığını biliyorum.', 'I don\'t want you to move, but I know you have moved. // Ich will nicht, dass du umziehst, aber ich weiß, dass du umgezogen bist. // Ne želim da se seliš, ali znam da si se preselio.'],
    ]],
    ['Noun chains: read from the end // Nominalketten: von hinten lesen // Imenički lanci: čitaj od kraja', 'X-in Y-lenmesi çalışmalarının Z-lanması', [
      ['Yolların genişletilmesi projesinin onaylanması bekleniyor.', 'The approval of the road-widening project is expected. // Die Genehmigung des Straßenausbauprojekts wird erwartet. // Očekuje se odobrenje projekta proširenja puteva.'],
    ]],
  ],
  mist: [
    ['Binanın yıkılmasını karşı çıktılar.', 'Binanın yıkılmasına karşı çıktılar.', 'karşı çıkmak takes the dative. // karşı çıkmak + Dativ. // karşı çıkmak + dativ.'],
    ['Kiraların artmasını korkuyorum.', 'Kiraların artmasından korkuyorum.', 'korkmak takes the ablative. // korkmak + Ablativ. // korkmak + ablativ.'],
    ['Binalar yıkılması planlanıyor.', 'Binaların yıkılması planlanıyor.', 'The "subject" of a -mA noun is in the genitive. // Genitiv beim Subjekt. // Subjekt u genitivu.'],
  ],
  x: [
    C('case_selection', 'Herkes trafiğin ___ bıktı.', ['artmasından', 'artmasına', 'artmasını'], 0),
    Z('affix_exercise', 'Bakanlık okulların tatil___ karar verdi. · Çocuk karanlıkta yalnız kal___ korkuyor.', ['edilmesine :: edilmesine,edilmesini,edildiğini', 'maktan :: maktan,mayı,mağa']),
    I('sentence_transformation', 'Nominalise: Köprü yenilenecek. Bu proje onaylandı. → Köprünün … // Nominalisiere. // Nominaliziraj.', 'Köprünün yenilenmesi projesi onaylandı.'),
    M('word_matching', [['söz konusu', 'the said / in question // besagt // navedeni'], ['ilişkin', 'concerning // bezüglich // u vezi s'], ['kapsamında', 'within the scope of // im Rahmen // u okviru'], ['amacıyla', 'with the aim of // mit dem Ziel // s ciljem']]),
  ],
  rel: 'verbal-noun-me nominal-clauses-mesi noun-clauses-dik verbal-noun-is formal-register',
};
