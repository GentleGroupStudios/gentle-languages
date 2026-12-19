// A2 authoring shortcuts on top of ../h.js (instruction templates in en/de/tr).
const h = require('../h');
const TF = ['true // richtig // doğru', 'false // falsch // yanlış'];
// Translate: “…”
const tr = (en, de, t) => `Translate: “${en}” // Übersetze: „${de}“ // Çevirin: “${t}”`;
// Put the words in order: “…”
const ord = (en, de, t) => `Put in order: “${en}” // Ordne: „${de}“ // Sıralayın: “${t}”`;
// Which sentence is correct?
const WHICH = 'Which sentence is correct? // Welcher Satz ist richtig? // Hangi cümle doğru?';
const FORM = 'Choose the correct form. // Wähle die richtige Form. // Doğru biçimi seçin.';
const CASE = 'Choose the correct case form. // Wähle die richtige Fallform. // Doğru hâl biçimini seçin.';
const END = 'Add the correct ending. // Ergänze die richtige Endung. // Doğru eki ekleyin.';
const LISTEN = 'Listen and answer. // Hör zu und antworte. // Dinleyin ve cevaplayın.';
const DICT = 'Listen and write what you hear. // Hör zu und schreib, was du hörst. // Dinleyin ve duyduğunuzu yazın.';
const READ = 'Read aloud. // Lies laut vor. // Sesli okuyun.';
const REPEAT = 'Listen and repeat. // Hör zu und sprich nach. // Dinleyin ve tekrar edin.';
const CORR = (s) => `Correct the mistake: “${s}” // Korrigiere den Fehler: „${s}“ // Hatayı düzeltin: “${s}”`;
const RESP = (s) => `Choose the best reply: “${s}” // Wähle die beste Antwort: „${s}“ // En iyi cevabı seçin: “${s}”`;
const MEAN = (s) => `What does “${s}” mean? // Was bedeutet „${s}“? // “${s}” ne demek?`;
module.exports = { ...h, TF, tr, ord, WHICH, FORM, CASE, END, LISTEN, DICT, READ, REPEAT, CORR, RESP, MEAN };
