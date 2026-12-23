const { C, Z, I, K, M } = require('../h');
module.exports = {
  id: 'tr-g-paraphrase-summary-structures', level: 'C1', cat: 'discourse',
  t: 'Paraphrasing and summarising: reformulation markers and condensing // Paraphrasieren und Zusammenfassen // Parafraziranje i sažimanje', tr: 'Yeniden ifade ve özetleme yapıları',
  e: {
    en: `## Reformulation markers
| marker | use |
|---|---|
| *başka bir deyişle / diğer bir ifadeyle* | in other words (formal) |
| *yani* | that is, I mean (neutral, spoken) |
| *bir başka söyleyişle* | to put it another way (literary) |
| *kısacası / özetle / sözün kısası* | in short |
| *ana hatlarıyla* | in broad outline |
| *daha açık bir ifadeyle* | to put it more clearly |

## Summary verbs (describe what the source does)
*ele almak* (to deal with), *incelemek* (to examine), *tartışmak* (to discuss), *değinmek* (to touch on), *öne çıkarmak* (to foreground), *… sonucuna varmak* (to conclude that), *… önerisinde bulunmak* (to propose that).
*Rapor, kentteki yeşil alanların durumunu **ele alıyor** ve üç öneri **sunuyor**.*

## Paraphrase techniques
1. **Synonyms** – *artış → yükselme, önemli → kayda değer*.
2. **Change the word class** – verb → noun: *Fiyatlar arttı → fiyat artışı*.
3. **Change voice** – active ↔ passive: *Belediye parkı yeniledi → Park belediye tarafından yenilendi*.
4. **Change perspective / order** – start from the result: *Bu nedenle … → … sonucunda …*.
Keep the meaning; don't add your opinion (*yorum katmamak*).

## Condensing with participles
Turn whole sentences into modifiers:
- *Öğrenciler ankete katıldı. Öğrencilerin çoğu memnundu.* → ***Ankete katılan** öğrencilerin çoğu memnundu.* (-An)
- *Belediye bir rapor hazırladı. Raporda üç öneri var.* → *Belediyenin **hazırladığı** raporda üç öneri var.* (-DIk)
- *Proje gelecek yıl başlayacak. Projenin bütçesi belli değil.* → ***Gelecek yıl başlayacak** projenin bütçesi belli değil.* (-AcAk)
And nominalise: *Su tüketimi azaldı, bu sevindirici* → *Su tüketiminin **azalması** sevindirici.*`,
    de: `## Umformulierung
*başka bir deyişle / diğer bir ifadeyle* (mit anderen Worten), *yani* (also), *kısacası / özetle* (kurz gesagt), *ana hatlarıyla* (in groben Zügen), *daha açık bir ifadeyle* (deutlicher gesagt).
## Verben für Zusammenfassungen
*ele almak, incelemek, tartışmak, değinmek, öne çıkarmak, … sonucuna varmak, … önerisinde bulunmak*.
## Paraphrasetechniken
Synonyme; Wortart wechseln (*arttı → artış*); Aktiv ↔ Passiv; Perspektive ändern. Keine eigene Meinung hinzufügen.
## Verdichten mit Partizipien
*Ankete katılan öğrencilerin çoğu memnundu* (-An); *Belediyenin hazırladığı rapor* (-DIk); *Gelecek yıl başlayacak proje* (-AcAk); Nominalisierung *azalması*.`,
    bs: `## Preformulisanje
*başka bir deyişle / diğer bir ifadeyle* (drugim riječima), *yani* (tj.), *kısacası / özetle* (ukratko), *ana hatlarıyla* (u glavnim crtama), *daha açık bir ifadeyle* (jasnije rečeno).
## Glagoli za sažetak
*ele almak, incelemek, tartışmak, değinmek, öne çıkarmak, … sonucuna varmak, … önerisinde bulunmak*.
## Tehnike parafraze
Sinonimi; promjena vrste riječi (*arttı → artış*); aktiv ↔ pasiv; promjena perspektive. Bez dodavanja vlastitog mišljenja.
## Sažimanje participima
*Ankete katılan öğrencilerin çoğu memnundu* (-An); *Belediyenin hazırladığı rapor* (-DIk); *Gelecek yıl başlayacak proje* (-AcAk); nominalizacija *azalması*.`,
  },
  rules: [
    ['Reformulation // Umformulierung // Preformulisanje', 'X; başka bir deyişle Y', [
      ['Gelirler azaldı, giderler arttı; başka bir deyişle şirket zarar ediyor.', 'Income fell and costs rose; in other words, the company is making a loss. // Mit anderen Worten: Verlust. // Prihodi su pali, troškovi porasli; drugim riječima, firma posluje s gubitkom.'],
    ]],
    ['Condensing with -An // Verdichten mit -An // Sažimanje s -An', 'S1 + S2 → V-An N', [
      ['Projeye katılan gönüllülerin sayısı iki katına çıktı.', 'The number of volunteers taking part in the project doubled. // Die Zahl der Freiwilligen verdoppelte sich. // Broj volontera uključenih u projekat se udvostručio.'],
    ]],
    ['Summary verb // Zusammenfassungsverb // Glagol sažetka', 'Metin X\'i ele alıyor ve … sonucuna varıyor', [
      ['Yazar, sorunu üç açıdan ele alıyor ve eğitimin kilit rol oynadığı sonucuna varıyor.', 'The author examines the problem from three angles and concludes that education plays a key role. // … und folgert, dass … // Autor problem razmatra iz tri ugla i zaključuje da obrazovanje ima ključnu ulogu.'],
    ]],
  ],
  mist: [
    ['(summary) Yazar çok haklı, bence de belediye suçlu.', 'Yazar, belediyenin sorumluluğunun altını çiziyor.', 'Don\'t add your opinion to a summary. // Keine eigene Meinung. // Bez vlastitog mišljenja.'],
    ['Ankete katıldığı öğrencilerin çoğu memnundu.', 'Ankete katılan öğrencilerin çoğu memnundu.', 'Use -An when the head noun is the subject of the clause. // -An, wenn Subjekt. // -An kad je imenica subjekt.'],
  ],
  x: [
    I('sentence_transformation', 'Condense: Belediye bir rapor yayımladı. Rapor çok eleştirildi. → Belediyenin … rapor çok eleştirildi. // Verdichte. // Sažmi.', 'yayımladığı|Belediyenin yayımladığı rapor çok eleştirildi.'),
    C('correct_sentence_selection', 'Which is a faithful paraphrase of "Katılımcıların yarısından fazlası yöntemden memnun kalmadı"? // Getreue Paraphrase? // Vjerna parafraza?', ['Katılımcıların çoğunluğu yöntemi yeterli bulmadı.', 'Katılımcıların hepsi yöntemden nefret etti.', 'Katılımcıların yarısı yöntemi çok beğendi.'], 0),
    Z('fill_blank', 'Maliyetler arttı, satışlar düştü; ___ bir deyişle zor bir yıl geçirdik.', ['başka :: başka,kısaca,özet']),
    K('word_categorization', [['reformulation // Umformulierung // preformulisanje', ['başka bir deyişle', 'yani', 'diğer bir ifadeyle']], ['summary // Zusammenfassung // sažetak', ['kısacası', 'özetle', 'ana hatlarıyla']]]),
    M('word_matching', [['ele almak', 'to deal with // behandeln // obraditi'], ['değinmek', 'to touch on // ansprechen // dotaknuti se'], ['sonucuna varmak', 'to conclude // folgern // zaključiti'], ['öne çıkarmak', 'to foreground // hervorheben // istaknuti']]),
  ],
  rel: 'participle-en participle-dik participle-ecek complex-relative-clauses academic-nominalization reporting-verbs',
};
