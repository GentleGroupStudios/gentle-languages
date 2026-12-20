const { C, Z, I, O, M, K } = require('../../h');

module.exports = [
{
  id: 'de-g-funktionsverbgefuege-advanced', cat: 'verbs',
  title: 'Advanced Funktionsverbgefüge: in Betracht ziehen, zur Sprache bringen, Abstand nehmen; aspect and passive meaning // İleri düzey isim-fiil öbekleri // Napredne imeničko-glagolske veze',
  exp: {
    en: `At C1 you need a wider range of **Funktionsverbgefüge (FVG)** and an understanding of **what the light verb adds**.

**1. Advanced FVGs (formal register)**
| FVG | meaning |
|---|---|
| etwas **in Betracht ziehen** / **in Erwägung ziehen** | to consider |
| etwas **zur Sprache bringen** | to raise (a topic) |
| **von** etwas **Abstand nehmen** | to refrain from |
| etwas **zum Ausdruck bringen** | to express |
| etwas **in Frage stellen** | to question |
| etwas **zur Kenntnis nehmen** | to take note of |
| etwas **unter Beweis stellen** | to prove, demonstrate |
| **auf** etwas **Bezug nehmen** | to refer to |
| **Stellung nehmen zu** | to comment on |
| etwas **in die Wege leiten** | to initiate |
| etwas **zur Anwendung bringen** / **zur Anwendung kommen** | to apply / be applied |

**2. Aspect: beginning – process – state**
The light verb can express phase:
- **beginning (causative)**: *in Bewegung **setzen**, in Gang **bringen**, zum Stehen **bringen***
- **beginning (non-causative)**: *in Bewegung **kommen/geraten**, in Gang **kommen**, ins Rollen **kommen***
- **state**: *in Bewegung **sein**, in Gang **sein**, unter Druck **stehen***
- **end**: *zum Stillstand **kommen**, zum Abschluss **bringen/kommen***

*Die Reform **setzt** einiges **in Bewegung** → Die Diskussion **kommt in Bewegung** → Alles **ist in Bewegung**.*

**3. Passive meaning with kommen/finden/erfahren/gelangen**
- *Das Verfahren **kommt zur Anwendung*** = wird angewendet
- *Der Vorschlag **findet Zustimmung*** = wird befürwortet
- *Das Gesetz **erfährt eine Änderung*** = wird geändert
- *Die Akte **gelangt zur Prüfung*** = wird geprüft

**4. Style**: FVGs make texts formal and nominal (*Nominalstil*). In plain-language versions (*Einfache Sprache*) they are usually replaced by simple verbs: *Wir ziehen in Betracht* → *Wir überlegen*. Use them where precision or formality is needed – not to sound important.`,
    tr: `C1'de daha geniş bir **Funktionsverbgefüge (FVG)** dağarcığına ve **hafif fiilin neyi eklediğini** anlamaya ihtiyacınız var.

**1. İleri düzey FVG'ler (resmî üslup)**
- *etwas in Betracht / in Erwägung ziehen* – göz önünde bulundurmak
- *etwas zur Sprache bringen* – (bir konuyu) gündeme getirmek
- *von etwas Abstand nehmen* – bir şeyden vazgeçmek
- *etwas zum Ausdruck bringen* – ifade etmek
- *etwas in Frage stellen* – sorgulamak
- *etwas zur Kenntnis nehmen* – bilgi edinmek, not etmek
- *etwas unter Beweis stellen* – kanıtlamak
- *auf etwas Bezug nehmen* – atıfta bulunmak
- *etwas in die Wege leiten* – başlatmak

**2. Görünüş: başlangıç – süreç – durum**
- başlatma (ettirgen): *in Bewegung setzen, in Gang bringen*
- başlama: *in Bewegung kommen/geraten, ins Rollen kommen*
- durum: *in Bewegung sein, unter Druck stehen*
- bitiş: *zum Stillstand kommen, zum Abschluss bringen*

**3. kommen/finden/erfahren ile edilgen anlam**: *Das Verfahren kommt zur Anwendung* = wird angewendet; *Der Vorschlag findet Zustimmung*; *Das Gesetz erfährt eine Änderung*.

**4. Üslup**: FVG'ler metni resmî ve isimsel yapar. Sade dilde basit fiille değiştirilir: *Wir ziehen in Betracht* → *Wir überlegen*.`,
    bs: `Na C1 trebate širi repertoar **Funktionsverbgefüge (FVG)** i razumijevanje **šta laki glagol dodaje**.

**1. Napredni FVG (formalni registar)**
- *etwas in Betracht / in Erwägung ziehen* – uzeti u obzir, razmotriti
- *etwas zur Sprache bringen* – pokrenuti (temu)
- *von etwas Abstand nehmen* – odustati od nečega
- *etwas zum Ausdruck bringen* – izraziti
- *etwas in Frage stellen* – dovesti u pitanje
- *etwas zur Kenntnis nehmen* – primiti k znanju
- *etwas unter Beweis stellen* – dokazati
- *auf etwas Bezug nehmen* – pozvati se na
- *etwas in die Wege leiten* – pokrenuti

**2. Vid: početak – proces – stanje**
- pokretanje (kauzativno): *in Bewegung setzen, in Gang bringen*
- početak: *in Bewegung kommen/geraten, ins Rollen kommen*
- stanje: *in Bewegung sein, unter Druck stehen*
- kraj: *zum Stillstand kommen, zum Abschluss bringen*

**3. Pasivno značenje s kommen/finden/erfahren**: *Das Verfahren kommt zur Anwendung* = wird angewendet; *Der Vorschlag findet Zustimmung*; *Das Gesetz erfährt eine Änderung*.

**4. Stil**: FVG čine tekst formalnim i nominalnim. U jednostavnom jeziku zamjenjuju se običnim glagolom: *Wir ziehen in Betracht* → *Wir überlegen*.`,
  },
  rules: [
    ['setzen/bringen = cause, kommen/geraten = begin, sein/stehen = state // setzen/bringen = başlatmak, kommen = başlamak, sein = durum // setzen/bringen = uzrokovati, kommen = početi, sein = stanje',
     'Choose the light verb according to perspective. // Hafif fiili bakış açısına göre seçin. // Laki glagol birajte prema perspektivi.',
     [['Die Proteste haben die Debatte in Gang gebracht; inzwischen ist sie voll in Gang.', 'The protests got the debate going; meanwhile it is in full swing. // Protestolar tartışmayı başlattı; şimdi tartışma tüm hızıyla sürüyor. // Protesti su pokrenuli debatu; u međuvremenu je ona u punom jeku.']]],
    ['kommen zu / finden / erfahren can replace the passive // kommen zu / finden / erfahren edilgenin yerini alabilir // kommen zu / finden / erfahren mogu zamijeniti pasiv',
     'Die Regel kommt zur Anwendung = Die Regel wird angewendet. // = wird angewendet. // = wird angewendet.',
     [['Der Vorschlag der Opposition fand breite Zustimmung.', "The opposition's proposal met with broad approval. // Muhalefetin önerisi geniş destek buldu. // Prijedlog opozicije naišao je na široku podršku."]]],
  ],
  mist: [
    ['Wir ziehen diese Möglichkeit in Betrachtung.', 'Wir ziehen diese Möglichkeit in Betracht.', 'Fixed noun form: in Betracht. // Sabit biçim: in Betracht. // Fiksni oblik: in Betracht.'],
    ['Wir nehmen Abstand von dem Plan nicht.', 'Wir nehmen von dem Plan nicht Abstand. / Wir nehmen von dem Plan keinen Abstand.', 'Word order and negation in FVGs. // Söz dizimi ve olumsuzluk. // Red riječi i negacija.'],
  ],
  x: [
    Z('multiple_blanks', 'Die Gewerkschaft hat das Thema Arbeitszeit zur Sprache ___. Der Vorstand hat ihre Bedenken zur Kenntnis ___.', [['gebracht', ['gebracht', 'gestellt', 'genommen']], ['genommen', ['genommen', 'gebracht', 'gezogen']]]),
    I('sentence_transformation', 'Mit Funktionsverbgefüge: Wir überlegen auch eine Verschiebung des Termins.', ['Wir ziehen auch eine Verschiebung des Termins in Betracht.', 'Wir ziehen auch eine Verschiebung des Termins in Erwägung.']),
    K('word_categorization', [['Beginn', ['in Gang bringen', 'in Bewegung geraten', 'ins Rollen kommen']], ['Zustand', ['in Bewegung sein', 'unter Druck stehen']], ['Ende', ['zum Stillstand kommen', 'zum Abschluss bringen']]]),
    C('correct_sentence_selection', 'Welcher Satz hat passive Bedeutung?', ['Das neue Verfahren kommt ab Januar zur Anwendung.', 'Wir bringen das Verfahren ab Januar zur Anwendung.', 'Die Firma setzt das Verfahren in Gang.'], 0),
  ],
  rel: ['de-g-funktionsverbgefuege', 'de-g-nominal-style', 'de-g-passive-alternatives'],
},
];
