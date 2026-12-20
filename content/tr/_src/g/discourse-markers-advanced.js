const { C, Z, I, K } = require('../h');
module.exports = {
  id: 'tr-g-discourse-markers-advanced', level: 'B2', cat: 'discourse',
  t: 'Advanced discourse markers and softening // Fortgeschrittene Diskursmarker und Abschwächung // Napredni diskursni markeri i ublažavanje', tr: 'ileri söylem belirleyicileri',
  e: {
    en: `## 1. Logical markers (formal, written and meetings)
| marker | function | example |
|---|---|---|
| **dolayısıyla** | result (more formal than *bu yüzden*) | Süre kısa; **dolayısıyla** öncelik belirlemeliyiz. |
| **nitekim** | confirms with evidence ("and indeed") | Yöntem işe yarıyor; **nitekim** satışlar arttı. |
| **zira** | formal reason, *after* the main clause | Kabul edemeyiz, **zira** bütçeyi aşıyor. |
| **kaldı ki** | adds a stronger argument ("besides") | Fiyat yüksek; **kaldı ki** teslim süresi de uzun. |
| **ne var ki** | unexpected contrast ("the trouble is") | Plan iyiydi; **ne var ki** uygulama aksadı. |
| **aksine** | corrects a negative statement | Zararlı değil, **aksine** faydalı. |
| **bununla birlikte** | concession ("nevertheless") | Riskli; **bununla birlikte** denemeye değer. |
| **diğer bir deyişle** | reformulation ("in other words") | Kâr yok; **diğer bir deyişle** zarar ediyoruz. |

These usually follow a semicolon or full stop and are often followed by a comma.

## 2. Softening in meetings and negotiation
- Agree, then disagree: **Size katılmakla birlikte, …** · **Haklısınız, yalnız …**
- Soft openers: **Açıkçası**, **Şahsen**, **Bence … olabilir**
- Tentative questions: **Acaba** … **-AbilIr misiniz?**
- Suggestions with **-sAk**: *Yarın devam etsek mi? · Bir de şöyle düşünsek?*
- Polite conditions: **mümkünse**, **uygun görürseniz**, **sakıncası yoksa**
- Floor management: **Sözünüzü kesmek istemem ama …** · **Bir şey eklemek isterim** · **Konuya dönersek …** · **Kısaca özetlersek …**
- Downtoners: **biraz, belki, bir parça**: *Bu fiyat bir parça yüksek.*`,
    de: `**Logische Marker:** **dolayısıyla** (daher, formell) · **nitekim** (tatsächlich, Beleg) · **zira** (denn; steht *nach* dem Hauptsatz) · **kaldı ki** (zumal, außerdem) · **ne var ki** (allerdings) · **aksine** (im Gegenteil, nach Verneinung) · **bununla birlikte** (dennoch) · **diğer bir deyişle** (mit anderen Worten). Meist nach Semikolon/Punkt, oft mit Komma danach.

**Abschwächung:** *Size katılmakla birlikte, … · Haklısınız, yalnız … · Açıkçası · Acaba … -AbilIr misiniz? · Yarın devam etsek mi? · mümkünse / uygun görürseniz / sakıncası yoksa · Sözünüzü kesmek istemem ama … · Konuya dönersek … · biraz, belki, bir parça.*`,
    bs: `**Logički markeri:** **dolayısıyla** (stoga, formalno) · **nitekim** (i zaista, potvrda) · **zira** (jer; dolazi *iza* glavne rečenice) · **kaldı ki** (uz to, pogotovo) · **ne var ki** (međutim) · **aksine** (naprotiv, nakon negacije) · **bununla birlikte** (ipak) · **diğer bir deyişle** (drugim riječima). Obično iza tačke-zareza/tačke, često sa zarezom poslije.

**Ublažavanje:** *Size katılmakla birlikte, … · Haklısınız, yalnız … · Açıkçası · Acaba … -AbilIr misiniz? · Yarın devam etsek mi? · mümkünse / uygun görürseniz / sakıncası yoksa · Sözünüzü kesmek istemem ama … · Konuya dönersek … · biraz, belki, bir parça.*`,
  },
  rules: [
    ['Result and evidence // Folge und Beleg // Posljedica i potvrda', 'dolayısıyla · nitekim', [
      ['Kayıtlar eksikti; dolayısıyla raporu tamamlayamadık.', 'The records were incomplete; therefore we couldn\'t finish the report. // Die Unterlagen waren unvollständig; daher konnten wir nicht abschließen. // Evidencija je bila nepotpuna; stoga nismo mogli završiti izvještaj.'],
      ['Kışın talebin düşeceğini tahmin etmiştik; nitekim Ocak satışları yarıya indi.', 'We had predicted demand would fall in winter; indeed, January sales halved. // Wie erwartet halbierte sich der Januarumsatz. // Predvidjeli smo pad potražnje zimi; i zaista, januarska prodaja se prepolovila.'],
    ]],
    ['Reason and contrast // Grund und Gegensatz // Razlog i kontrast', 'zira · kaldı ki · ne var ki · aksine', [
      ['Bu yolu seçmedik, zira çok riskliydi.', 'We didn\'t choose this route, for it was too risky. // Wir wählten ihn nicht, denn er war zu riskant. // Nismo izabrali ovaj put, jer je bio previše rizičan.'],
      ['Yorgun değilim, aksine çok enerjiğim.', 'I\'m not tired; on the contrary, I\'m full of energy. // Nicht müde, im Gegenteil. // Nisam umoran, naprotiv, pun sam energije.'],
    ]],
    ['Softening // Abschwächung // Ublažavanje', 'katılmakla birlikte · acaba · -sAk', [
      ['Size katılmakla birlikte, takvimi biraz iddialı buluyorum.', 'While I agree with you, I find the schedule a bit ambitious. // Bei aller Zustimmung: Der Zeitplan ist ehrgeizig. // Iako se slažem s vama, raspored mi se čini malo ambicioznim.'],
    ]],
  ],
  mist: [
    ['Zira veriler eksik, kararı erteledik.', 'Kararı erteledik, zira veriler eksik.', 'zira introduces the reason after the main clause. // zira steht nach dem Hauptsatz. // zira dolazi iza glavne rečenice.'],
    ['Pahalı, aksine kaliteli.', 'Pahalı değil, aksine ucuz.', 'aksine corrects a negated statement; for "but also" use ama / üstelik. // aksine korrigiert eine Verneinung. // aksine ispravlja negiranu tvrdnju.'],
    ['Haklısın ama yanlışsın.', 'Haklısınız, yalnız bir noktayı farklı görüyorum.', 'Soften disagreement instead of contradicting bluntly. // Widerspruch abschwächen. // Ublaži neslaganje.'],
  ],
  x: [
    Z('fill_blank', 'Hava çok kötüydü; ___ uçuş iptal edildi. · Sınav zor değildi; ___, beklediğimden kolaydı.', ['dolayısıyla :: dolayısıyla,zira,aksine', 'aksine :: aksine,nitekim,zira']),
    C('correct_sentence_selection', 'Which is correct? // Welcher Satz ist korrekt? // Koja je tačna?', ['Teklifi reddettik, zira teslim süresi çok uzundu.', 'Zira teslim süresi çok uzundu teklifi reddettik zira.', 'Teklifi reddettik aksine teslim süresi uzundu.'], 0),
    K('word_categorization', [['logical marker // logischer Marker // logički marker', ['dolayısıyla', 'nitekim', 'kaldı ki']], ['softening // Abschwächung // ublažavanje', ['mümkünse', 'sakıncası yoksa', 'size katılmakla birlikte']]]),
    I('sentence_transformation', 'Soften: Bu plan yanlış. → Haklısınız, yalnız … // Abschwächen. // Ublaži.', 'Haklısınız, yalnız bu planı biraz farklı görüyorum.|Haklısınız, yalnız bu planın bir parça riskli olabileceğini düşünüyorum.|Haklısınız, yalnız bu planda bazı eksikler olabilir.'),
  ],
  rel: 'discourse-connectors concessive-clauses causal-clauses polite-requests formal-register opinion-expressions',
};
