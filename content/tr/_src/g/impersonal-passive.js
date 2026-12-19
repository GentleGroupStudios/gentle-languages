const { C, Z, I, M } = require('../h');
module.exports = {
  id: 'tr-g-impersonal-passive', level: 'B2', cat: 'verbs',
  t: 'Impersonal and agentive passive: gidilir, çalışılmaz, … tarafından yapıldı // Unpersönliches Passiv und Passiv mit Urheber // Bezlični pasiv i pasiv s vršiocem', tr: 'kişisiz edilgen ve tarafından',
  e: {
    en: `## Passive without a subject

B1 introduced the passive of transitive verbs (*Kapı açıldı*). Turkish also makes **intransitive** verbs passive. Such sentences have **no subject at all** and describe what "people" do – like English "one / people", German *man*, Bosnian *se*.

| active | impersonal passive | meaning |
|---|---|---|
| Burada sigara içmiyoruz. | Burada sigara **içilmez**. | No smoking here. |
| Pazar günü çalışmıyorlar. | Pazar günü **çalışılmaz**. | People don't work on Sunday. |
| Bu yoldan gidiyoruz. | Bu yoldan **gidilir**. | One goes this way. |
| Toplantıya zamanında gelin. | Toplantıya zamanında **gelinmeli**. | One must come on time. |
| Herkes kurallara uyar. | Kurallara **uyulur**. | Rules are followed. |

### Form
- after a consonant (except l): **-Il** → yap-ıl, gid-il, çalış-ıl, uy-ul
- after a vowel: **-n** → oku-n, bekle-n, söyle-n
- after **l**: **-In** → bil-in, gel-in, ol-un, bul-un
- *etmek* verbs: *kabul edilir, karar verilir*

### Typical uses
- **Rules and signs:** *Çimlere basılmaz. Girilmez.*
- **Customs:** *Bayramda büyüklerin eli öpülür.*
- **Instructions and recipes:** *Su kaynatılır, makarna eklenir.*
- **Science and news:** *Araştırmada 500 kişiyle görüşüldü. Kesin bir sonuca varılamadı.*

## Passive with an agent: tarafından
*Köprü bir Japon şirketi **tarafından** yapıldı.* Pronouns use the genitive: *benim tarafımdan, onun tarafından, bizim tarafımızdan*.
Name the agent only if it is new or important. In speech the active is usually more natural: *Köprüyü bir Japon şirketi yaptı.*

### Passive + -DIr / -mAktAdIr (formal)
*Bu ilaç yemekten sonra alınmalıdır. Proje 2030'da tamamlanacaktır.* – typical of official and scientific texts (C1 deepens this).`,
    de: `## Passiv ohne Subjekt

Türkisch setzt auch **intransitive** Verben ins Passiv. Solche Sätze haben **kein Subjekt** – wie deutsch „man“ oder „es wird …“.

- *Burada sigara içilmez.* – Hier wird nicht geraucht.
- *Pazar günü çalışılmaz.* – Sonntags arbeitet man nicht.
- *Bu yoldan gidilir.* – Hier geht man entlang.
- *Toplantıya zamanında gelinmeli.* – Man muss pünktlich kommen.
- Form: nach Konsonant **-Il** (yapıl-, gidil-), nach Vokal **-n** (okun-), nach **l** **-In** (bilin-, gelin-, olun-).
- Gebrauch: Regeln, Bräuche (*Bayramda büyüklerin eli öpülür*), Anleitungen, Wissenschaft und Nachrichten (*Araştırmada 500 kişiyle görüşüldü*).
- **tarafından** = „von“: *Köprü bir Japon şirketi tarafından yapıldı.* Pronomen: *benim tarafımdan.* Nur nennen, wenn wichtig; mündlich ist das Aktiv natürlicher.
- Förmlich: *alınmalıdır, tamamlanacaktır.*`,
    bs: `## Pasiv bez subjekta

Turski stavlja u pasiv i **neprelazne** glagole. Takve rečenice **nemaju subjekt** – kao bosansko „se“.

- *Burada sigara içilmez.* – Ovdje se ne puši.
- *Pazar günü çalışılmaz.* – Nedjeljom se ne radi.
- *Bu yoldan gidilir.* – Ovuda se ide.
- *Toplantıya zamanında gelinmeli.* – Na sastanak se mora doći na vrijeme.
- Oblik: iza suglasnika **-Il** (yapıl-, gidil-), iza samoglasnika **-n** (okun-), iza **l** **-In** (bilin-, gelin-, olun-).
- Upotreba: pravila, običaji (*Bayramda büyüklerin eli öpülür*), upute, nauka i vijesti (*Araştırmada 500 kişiyle görüşüldü*).
- **tarafından** = „od strane“: *Köprü bir Japon şirketi tarafından yapıldı.* Zamjenice: *benim tarafımdan.* Navodi se samo kad je važno; u govoru je aktiv prirodniji.
- Formalno: *alınmalıdır, tamamlanacaktır.*`,
  },
  rules: [
    ['Impersonal passive of intransitive verbs // Unpersönliches Passiv // Bezlični pasiv', 'gidilir · çalışılmaz · uyulur · gelinmeli', [
      ['Camiye ayakkabıyla girilmez.', 'One doesn\'t enter the mosque with shoes on. // In die Moschee geht man nicht mit Schuhen. // U džamiju se ne ulazi u obući.'],
      ['Bu konuda uzun uzun konuşuldu.', 'This topic was discussed at length. // Darüber wurde lange gesprochen. // O tome se dugo razgovaralo.'],
    ]],
    ['Agent with tarafından // Urheber mit tarafından // Vršilac s tarafından', 'X tarafından yapıldı · benim tarafımdan', [
      ['Rapor uzman bir ekip tarafından hazırlandı.', 'The report was prepared by an expert team. // Der Bericht wurde von einem Expertenteam erstellt. // Izvještaj je pripremio stručni tim.'],
    ]],
    ['Formal: passive + -mAlIdIr / -AcAktIr // förmlich // formalno', 'kullanılmalıdır · tamamlanacaktır', [
      ['İlaç aç karnına alınmamalıdır.', 'The medicine must not be taken on an empty stomach. // Das Medikament darf nicht nüchtern eingenommen werden. // Lijek se ne smije uzimati na prazan stomak.'],
    ]],
  ],
  mist: [
    ['Burada sigara içilmiyorsunuz.', 'Burada sigara içilmez.', 'An impersonal passive has no person ending. // Keine Personalendung. // Bez ličnog nastavka.'],
    ['Toplantıya gelilmeli.', 'Toplantıya gelinmeli.', 'After l the passive is -In: gel-in. // Nach l: -In. // Iza l: -In.'],
    ['Köprü bir şirketin tarafından yapıldı.', 'Köprü bir şirket tarafından yapıldı.', 'Nouns before tarafından take no genitive; only pronouns do (benim tarafımdan). // Nur Pronomen im Genitiv. // Samo zamjenice u genitivu.'],
  ],
  x: [
    Z('affix_exercise', 'Bu müzede fotoğraf çek___. · Bu kitap çok oku___. · Burada yüksek sesle konuş___.', ['ilmez :: ilmez,mez,ilir', 'nuyor :: nuyor,ılıyor,uyor', 'ulmaz :: ulmaz,maz,ulur']),
    C('correct_sentence_selection', 'Which sentence is correct? // Welcher Satz ist korrekt? // Koja je rečenica tačna?', ['Sınava kimlikle girilir.', 'Sınava kimlikle girilirsiniz.', 'Sınava kimlikle girinir.'], 0),
    I('sentence_transformation', 'Passive with agent: Bir öğrenci yarışmayı kazandı. → // Passiv mit Urheber. // Pasiv s vršiocem.', 'Yarışma bir öğrenci tarafından kazanıldı.'),
    M('word_matching', [['gidilir', 'one goes // man geht // ide se'], ['çalışılmaz', 'one doesn\'t work // man arbeitet nicht // ne radi se'], ['uyulur', 'is followed/obeyed // wird befolgt // poštuje se'], ['bilinir', 'is known // ist bekannt // zna se']]),
  ],
  rel: 'passive-voice formal-register nominalization-advanced',
};
