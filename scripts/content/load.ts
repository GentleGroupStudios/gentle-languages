import fs from 'node:fs';
import path from 'node:path';
import fg from 'fast-glob';
import { z } from 'zod';
import {
  ChapterOutline, Curriculum, GrammarTopic, LANGS, LEVELS, Lang, REQUIRED_TRANSLATION_LANGS, LessonSource, LevelMeta, LevelOutline,
  LibraryDialogue, LibraryReading,
} from './schema';

export const ROOT = path.resolve(__dirname, '..', '..');
export const CONTENT = process.env.CONTENT_DIR ? path.resolve(process.env.CONTENT_DIR) : path.join(ROOT, 'content');

export interface Issue { level: 'error' | 'warning'; file: string; message: string }

export interface LoadedLanguage {
  lang: Lang;
  curriculum?: z.infer<typeof Curriculum>;
  lessons: Map<string, { file: string; data: z.infer<typeof LessonSource> }>;
  grammar: Map<string, { file: string; data: z.infer<typeof GrammarTopic> }>;
  readings: Map<string, { file: string; data: z.infer<typeof LibraryReading> }>;
  dialogues: Map<string, { file: string; data: z.infer<typeof LibraryDialogue> }>;
}

function readJson(file: string, issues: Issue[]): unknown {
  try {
    const raw = fs.readFileSync(path.resolve(ROOT, file), "utf8");
    if (raw.charCodeAt(0) === 0xfeff) issues.push({ level: 'warning', file, message: 'File has UTF-8 BOM' });
    return JSON.parse(raw.replace(/^﻿/, ''));
  } catch (e) {
    issues.push({ level: 'error', file, message: `Invalid JSON: ${(e as Error).message}` });
    return undefined;
  }
}

function parse<T extends z.ZodTypeAny>(schema: T, file: string, issues: Issue[]): z.infer<T> | undefined {
  const json = readJson(file, issues);
  if (json === undefined) return undefined;
  const r = schema.safeParse(json);
  if (!r.success) {
    for (const i of r.error.issues.slice(0, 25)) {
      issues.push({ level: 'error', file, message: `Schema: ${i.path.join('.')} — ${i.message}` });
    }
    return undefined;
  }
  return r.data;
}

const rel = (f: string) => path.relative(ROOT, f).replace(/\\/g, '/');

export function loadLanguage(lang: Lang, issues: Issue[]): LoadedLanguage {
  const dir = path.join(CONTENT, lang);
  const out: LoadedLanguage = {
    lang, lessons: new Map(), grammar: new Map(), readings: new Map(), dialogues: new Map(),
  };
  const curFile = path.join(dir, 'curriculum.json');
  if (fs.existsSync(curFile)) out.curriculum = parse(Curriculum, rel(curFile), issues) ?? undefined;
  else if (fs.existsSync(path.join(dir, 'curriculum'))) out.curriculum = loadSplitCurriculum(lang, dir, issues);

  const add = <T extends { id: string }>(
    map: Map<string, { file: string; data: T }>, file: string, data: T | undefined,
  ) => {
    if (!data) return;
    if (map.has(data.id)) {
      issues.push({ level: 'error', file, message: `Duplicate id ${data.id} (also in ${map.get(data.id)!.file})` });
      return;
    }
    map.set(data.id, { file, data });
  };

  const glob = (p: string) => fg.sync(p, { cwd: dir, absolute: true }).sort();
  for (const f of glob('lessons/**/*.json')) add(out.lessons, rel(f), parse(LessonSource, rel(f), issues));
  for (const f of glob('grammar/**/*.json')) add(out.grammar, rel(f), parse(GrammarTopic, rel(f), issues));
  for (const f of glob('reading/**/*.json')) add(out.readings, rel(f), parse(LibraryReading, rel(f), issues));
  for (const f of glob('dialogues/**/*.json')) add(out.dialogues, rel(f), parse(LibraryDialogue, rel(f), issues));
  return out;
}

/**
 * Split layout (preferred for large curricula):
 *   content/{lang}/curriculum/{LEVEL}.json        -> LevelMeta (level, title, description, objectives)
 *   content/{lang}/curriculum/{LEVEL}/c{NN}.json   -> ChapterOutline
 */
function loadSplitCurriculum(lang: Lang, dir: string, issues: Issue[]): z.infer<typeof Curriculum> | undefined {
  const levels: z.infer<typeof LevelOutline>[] = [];
  for (const level of LEVELS) {
    const metaFile = path.join(dir, 'curriculum', `${level}.json`);
    if (!fs.existsSync(metaFile)) continue;
    const meta = parse(LevelMeta, rel(metaFile), issues);
    if (!meta) continue;
    const chapters: z.infer<typeof ChapterOutline>[] = [];
    for (const f of fg.sync(`curriculum/${level}/*.json`, { cwd: dir, absolute: true }).sort()) {
      const ch = parse(ChapterOutline, rel(f), issues);
      if (ch) chapters.push(ch);
    }
    chapters.sort((a, b) => a.order - b.order);
    levels.push({ ...meta, chapters });
  }
  return { targetLanguage: lang, version: 1, levels };
}

export function availableLanguages(): Lang[] {
  return LANGS.filter((l) => fs.existsSync(path.join(CONTENT, l)));
}

/** Every supported language except the target (all languages a course can be explained in). */
export function instructionLangs(target: Lang): Lang[] {
  return LANGS.filter((l) => l !== target);
}

/** Instruction languages a localized map must contain for this target (see REQUIRED_TRANSLATION_LANGS). */
export function requiredInstructionLangs(target: Lang): Lang[] {
  return REQUIRED_TRANSLATION_LANGS.filter((l) => l !== target);
}
