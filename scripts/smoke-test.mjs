#!/usr/bin/env node
// End-to-end smoke test against a running API.
// Usage: node scripts/smoke-test.mjs [baseUrl]   (default http://localhost:5080)
// Creates a throwaway guest account, walks the main learning flow and deletes the account at the end.
const base = (process.argv[2] ?? process.env.API_BASE_URL ?? 'http://localhost:5080').replace(/\/$/, '');
let token = null;
let failures = 0;

async function call(method, path, body, { expect = [200, 201, 204], raw = false } = {}) {
  const res = await fetch(`${base}${path}`, {
    method,
    headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  const data = text && !raw ? (() => { try { return JSON.parse(text); } catch { return text; } })() : text;
  const ok = expect.includes(res.status);
  console.log(`${ok ? '✓' : '✗'} ${method} ${path} → ${res.status}${ok ? '' : ` ${text.slice(0, 300)}`}`);
  if (!ok) failures++;
  return { status: res.status, data };
}

const health = await call('GET', '/api/health');
if (health.status !== 200) { console.error('API is not healthy; aborting'); process.exit(1); }

await call('GET', '/api/v1/languages?ui=de');
const courses = await call('GET', '/api/v1/courses?ui=en');
const guest = await call('POST', '/api/v1/auth/guest', { interfaceLanguage: 'en', timeZone: 'Europe/Berlin' });
token = guest.data?.accessToken;
if (!token) { console.error('No token; aborting'); process.exit(1); }

await call('GET', '/api/v1/me');
await call('PATCH', '/api/v1/me/settings', { dailyGoalMinutes: 10 });

// Prefer a course that has authored lessons (course ids are {target}-{instruction}; de-en = German for English speakers).
const courseId = (courses.data ?? []).find((c) => c.id === 'de-en')?.id ?? courses.data?.[0]?.id;
await call('POST', `/api/v1/courses/${courseId}/enroll`, { startLevel: 'A1' });
const overview = await call('GET', `/api/v1/courses/${courseId}/overview?ui=en`);
const level = await call('GET', `/api/v1/courses/${courseId}/levels/A1`);
const lessonId = overview.data?.continueLesson?.id
  ?? level.data?.chapters?.flatMap((c) => c.units?.flatMap((u) => u.lessons) ?? c.lessons ?? []).find((l) => l?.state !== 'locked')?.id;

if (lessonId) {
  const lesson = await call('GET', `/api/v1/lessons/${lessonId}?courseId=${courseId}`);
  const exercises = lesson.data?.exercises ?? [];
  const started = new Date(Date.now() - 5 * 60_000).toISOString();
  const attempt = {
    attemptId: crypto.randomUUID(), courseId, startedAt: started, completedAt: new Date().toISOString(), mode: 'lesson',
    answers: exercises.slice(0, 5).map((e) => ({ exerciseId: e.id, response: { kind: 'text', text: 'x' }, timeMs: 4000, clientVerdict: null })),
  };
  await call('POST', `/api/v1/lessons/${lessonId}/attempts`, attempt);
  // Same attemptId again must be idempotent (no double XP).
  await call('POST', `/api/v1/lessons/${lessonId}/attempts`, attempt);
  await call('PUT', `/api/v1/lessons/${lessonId}/bookmark?courseId=${courseId}`);
} else {
  console.log('… no authored lesson found for this course; skipping lesson flow');
}

await call('GET', `/api/v1/reviews/summary?courseId=${courseId}`);
await call('GET', `/api/v1/reviews/session?courseId=${courseId}&mode=due`);
await call('GET', `/api/v1/practice/summary?courseId=${courseId}`);
await call('GET', `/api/v1/recommendations?courseId=${courseId}`);
await call('GET', `/api/v1/statistics?courseId=${courseId}&range=week`);
await call('GET', '/api/v1/gamification/summary');
await call('GET', '/api/v1/achievements?ui=en');
await call('GET', '/api/v1/quests?ui=en');
await call('GET', `/api/v1/grammar?courseId=${courseId}`);
await call('GET', `/api/v1/library?courseId=${courseId}&kind=reading`);
await call('GET', '/api/v1/vocabulary?lang=de&instruction=en&pageSize=5');
await call('GET', '/api/v1/dictionary?from=de&to=en&q=Haus');
await call('GET', `/api/v1/content/manifest?courseId=${courseId}`);
await call('POST', '/api/v1/sync', { deviceId: 'smoke', operations: [] });
await call('GET', '/api/v1/ai/status');
await call('GET', `/api/v1/ai/scenarios?courseId=${courseId}`);
await call('GET', '/api/v1/speech/capabilities');
await call('GET', '/api/v1/subscriptions/plans?ui=en');
await call('GET', '/api/v1/subscriptions/me');
await call('GET', '/api/v1/legal/privacy?lang=de');
await call('GET', '/api/v1/admin/dashboard', undefined, { expect: [403] });
await call('GET', '/api/v1/me/export');
await call('DELETE', '/api/v1/me', { confirm: 'DELETE' });

console.log(failures === 0 ? '\nAll smoke checks passed.' : `\n${failures} smoke check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
