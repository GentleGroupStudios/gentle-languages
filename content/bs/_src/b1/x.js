// B1 authoring helper module: re-exports the A2 helpers (../a2/x.js -> ../h.js) and adds B1 templates.
const x = require('../a2/x');
const { L } = x;
const GIST = 'What is the main idea? // Was ist die Hauptaussage? // Ana fikir nedir?';
const TRUEF = x.TF;
const SPEAK = (en, de, tr) => `${en} // ${de} // ${tr}`;
// Standard checklist items for open tasks
const CK = {
  greet: 'I used a suitable greeting and closing. // Ich habe passende Anrede und Gruß verwendet. // Uygun bir hitap ve kapanış kullandım.',
  vi: 'I used the polite Vi form consistently (Vi, Vam, Vaš). // Ich habe durchgehend die Höflichkeitsform Vi verwendet. // Baştan sona kibar Vi biçimini kullandım.',
  conn: 'I linked my ideas with connectors (jer, zato, iako, međutim …). // Ich habe Konnektoren verwendet (jer, zato, iako …). // Fikirlerimi bağlaçlarla bağladım (jer, zato, iako …).',
  past: 'I used the perfekat correctly (sam radio/radila). // Ich habe das Perfekt richtig verwendet. // Perfekat’ı doğru kullandım.',
  cond: 'I used the conditional (bih, bi, bismo …). // Ich habe den Konditional verwendet. // Şart kipini kullandım.',
  opin: 'I gave my opinion and at least one reason. // Ich habe meine Meinung mit mindestens einem Grund gesagt. // Görüşümü en az bir gerekçeyle belirttim.',
  len: 'My text has the required length. // Mein Text hat die verlangte Länge. // Metnim istenen uzunlukta.',
  task: 'I covered all points of the task. // Ich habe alle Punkte der Aufgabe behandelt. // Görevin tüm noktalarını ele aldım.',
};
const ck = (...keys) => keys.map((k) => CK[k] || k);
module.exports = { ...x, L, GIST, TRUEF, SPEAK, CK, ck };
