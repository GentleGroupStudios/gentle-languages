/**
 * AI-assisted lesson drafting with Claude. Fills empty lesson slots of the curriculum plan with lesson source files
 * that follow CONTENT_GUIDELINES.md and the zod schema, in small reviewable batches.
 *
 *   npx tsx content/generate-ai.ts --lang tr --level A1 --chapter c03 --limit 8
 *   npx tsx content/generate-ai.ts --lang bs --level A1 --limit 4 --dry-run     (shows which slots would be drafted)
 *
 * Credentials: `ant auth login` (Claude Console sign-in) or ANTHROPIC_API_KEY. Every call is billed to that account.
 *
 * Guarantees:
 *  - Never overwrites an existing lesson file; output is always status "draft" (generated content is not reviewed content).
 *  - Each draft is validated against the LessonSource schema; one automatic repair round, otherwise the draft is
 *    written to content/_rejected/ for manual inspection and NOT added to the course.
 *  - Run `npx tsx content/validate.ts` afterwards; human review then promotes drafts in the admin panel.
 */
import fs from 'node:fs';
import path from 'node:path';
import Anthropic from '@anthropic-ai/sdk';
import { CONTENT, ROOT, loadLanguage, requiredInstructionLangs, type Issue } from './load';
import { LessonSource, LANGS, LEVELS, type Lang, type Level } from './schema';

const args = process.argv.slice(2);
const arg = (name: string) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };
const flag = (name: string) => args.includes(`--${name}`);

const lang = arg('lang') as Lang | undefined;
const level = (arg('level') ?? 'A1').toUpperCase() as Level;
const chapterFilter = arg('chapter');
const limit = Number(arg('limit') ?? 8);
const model = arg('model') ?? 'claude-opus-5-5';
const effort = (arg('effort') ?? 'high') as 'low' | 'medium' | 'high' | 'xhigh' | 'max';
const dryRun = flag('dry-run');

if (!lang || !LANGS.includes(lang) || !LEVELS.includes(level)) {
  console.error('Usage: npx tsx content/generate-ai.ts --lang <en|de|tr|bs> --level <A1..C1> [--chapter cNN] [--limit 8] [--model claude-opus-5-5] [--effort high] [--dry-run]');
  process.exit(2);
}

const issues: Issue[] = [];
const loaded = loadLanguage(lang, issues);
const levelPlan = loaded.curriculum?.levels.find((l) => l.level === level);
if (!levelPlan) { console.error(`No curriculum plan for ${lang} ${level}. Write content/${lang}/curriculum/${level}.json and chapter outlines first.`); process.exit(1); }

const lessonDir = path.join(CONTENT, lang, 'lessons', level.toLowerCase());
const slots = levelPlan.chapters
  .filter((c) => !chapterFilter || c.id.endsWith(`-${chapterFilter}`) || c.id === chapterFilter)
  .flatMap((c) => c.units.flatMap((u) => u.lessons.map((l) => ({ chapter: c, unit: u, lesson: l }))))
  .filter((s) => !loaded.lessons.has(s.lesson.id) && !fs.existsSync(path.join(lessonDir, `${s.lesson.id}.json`)))
  .slice(0, limit);

if (slots.length === 0) { console.log('No empty lesson slots match. Nothing to do.'); process.exit(0); }
console.log(`${slots.length} slot(s): ${slots.map((s) => s.lesson.id).join(', ')}`);
if (dryRun) process.exit(0);

// ---------------------------------------------------------------- prompt (stable prefix first, so it is cached)

const read = (p: string) => fs.readFileSync(path.join(ROOT, p), 'utf8');
/** Two authored lessons as format examples: same language if possible, else the most complete language. */
function examples(): string {
  const pick = (l: Lang) => [...loadLanguage(l, []).lessons.values()].slice(0, 40).filter((_, i) => i % 13 === 3).slice(0, 2);
  const own = [...loaded.lessons.values()];
  const chosen = own.length >= 2 ? [own[1]!, own[Math.min(own.length - 1, 9)]!] : pick('de');
  return chosen.map((e) => `File ${e.file}:\n${JSON.stringify(e.data, null, 1)}`).join('\n\n');
}
const instruction = requiredInstructionLangs(lang);
const system = [
  'You are an experienced language teacher and course author writing original lessons for a CEFR-aligned language-learning app.',
  `Target language: ${lang}. Instruction languages (every learner-facing L10n field needs all of them): ${instruction.join(', ')}.`,
  'Write natural, idiomatic, correct language appropriate to the level; never copy material from other courses or apps.',
  ...(lang === 'es' ? ['Spanish standard: European Spanish (Castilian, es-ES), including vosotros; mention Latin American variants only in notes where useful.'] : []),
  ...(lang === 'fr' ? ['French standard: standard French of France (fr-FR); mention Belgian, Swiss or Canadian variants (e.g. septante/nonante, déjeuner/dîner, courriel) only in notes where useful. Always write accents, ç, œ and the typographic apostrophe correctly; label invented people, companies and places "(fictif)"/"(fictive)".'] : []),
  'Accepted answers must include every common correct variant, and must never accept answers that change the meaning.',
  'Output exactly one JSON object (a LessonSource), no prose and no code fences. Set "status": "draft".',
  '', '# Content guidelines', read('CONTENT_GUIDELINES.md'),
  '', '# Schema (zod, TypeScript) — the output must validate against LessonSource', read('scripts/content/schema.ts'),
  '', '# Examples of finished lesson files', examples(),
].join('\n');

const usedVocab = new Set([...loaded.lessons.values()].flatMap((l) => l.data.vocabulary.map((v) => v.id)));

function userPrompt(s: (typeof slots)[number]) {
  return [
    `Write the lesson file for slot ${s.lesson.id}.`,
    `Chapter outline:\n${JSON.stringify({ ...s.chapter, units: undefined }, null, 1)}`,
    `Unit: ${JSON.stringify({ ...s.unit, lessons: undefined })}`,
    `Lesson outline (follow its kind, objectives, grammar topics and vocabulary focus):\n${JSON.stringify(s.lesson, null, 1)}`,
    `Sibling lessons in this unit: ${s.unit.lessons.map((l) => l.id).join(', ')}.`,
    `Vocabulary ids already used in this course (do not redefine; recycle via reviewVocabulary where useful): ${[...usedVocab].slice(-600).join(', ')}`,
  ].join('\n\n');
}

// ---------------------------------------------------------------- generation loop

const client = new Anthropic();
const rejectedDir = path.join(CONTENT, '_rejected');

function extractJson(text: string): unknown {
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start < 0 || end <= start) throw new Error('No JSON object in the response');
  return JSON.parse(text.slice(start, end + 1));
}

async function ask(messages: Anthropic.Beta.Messages.BetaMessageParam[]) {
  const stream = client.beta.messages.stream({
    model,
    max_tokens: 32000,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort },
    system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],
    messages,
  });
  const msg = await stream.finalMessage();
  if (msg.stop_reason === 'refusal') throw new Error('The model declined this request');
  if (msg.stop_reason === 'max_tokens') throw new Error('The response was cut off (max_tokens)');
  const text = msg.content.filter((b) => b.type === 'text').map((b) => (b as { text: string }).text).join('');
  const u = msg.usage;
  console.log(`   tokens: in ${u.input_tokens} (cache read ${u.cache_read_input_tokens ?? 0}), out ${u.output_tokens} · model ${msg.model}`);
  return text;
}

async function main() {
let written = 0;
for (const s of slots) {
  console.log(`→ ${s.lesson.id}`);
  const messages: Anthropic.Beta.Messages.BetaMessageParam[] = [{ role: 'user', content: userPrompt(s) }];
  let lastText = '';
  let ok: LessonSource | null = null;
  for (let round = 0; round < 2 && !ok; round++) {
    try {
      lastText = await ask(messages);
      const parsed = LessonSource.safeParse(extractJson(lastText));
      if (parsed.success && parsed.data.id === s.lesson.id) { ok = { ...parsed.data, status: 'draft' }; break; }
      const problems = parsed.success ? [`id must be "${s.lesson.id}"`] : parsed.error.issues.slice(0, 30).map((i) => `${i.path.join('.')}: ${i.message}`);
      console.log(`   invalid (${problems.length} issue(s)); ${round === 0 ? 'asking for a repair' : 'giving up'}`);
      messages.push({ role: 'assistant', content: lastText }, { role: 'user', content: `The file does not validate. Fix these issues and output the complete corrected JSON object only:\n${problems.join('\n')}` });
    } catch (e) {
      console.log(`   error: ${e instanceof Error ? e.message : String(e)}`);
      if (e instanceof Anthropic.APIError && (e.status === 401 || e.status === 403)) { console.error('Not authenticated: run `ant auth login` or set ANTHROPIC_API_KEY.'); process.exit(1); }
      break;
    }
  }
  if (ok) {
    fs.mkdirSync(lessonDir, { recursive: true });
    fs.writeFileSync(path.join(lessonDir, `${s.lesson.id}.json`), `${JSON.stringify(ok, null, 2)}\n`);
    ok.vocabulary.forEach((v) => usedVocab.add(v.id));
    written++;
    console.log('   ✓ written (draft)');
  } else if (lastText) {
    fs.mkdirSync(rejectedDir, { recursive: true });
    fs.writeFileSync(path.join(rejectedDir, `${s.lesson.id}.txt`), lastText);
    console.log(`   ✗ saved to content/_rejected/${s.lesson.id}.txt for manual review`);
  }
}
console.log(`\n${written}/${slots.length} lesson draft(s) written. Next: npx tsx content/validate.ts && npx tsx content/build.ts`);
}

main().catch((e) => { console.error(e); process.exit(1); });
