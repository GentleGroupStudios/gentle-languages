import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { matchText } from '../../packages/shared-types/src/evaluation';

const vectors = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../content/tests/answer-normalization.json'), 'utf8'));

for (const c of vectors.cases) {
  test(`${c.lang}: "${c.input}" vs ${JSON.stringify(c.answers)} → ${c.verdict}`, () => {
    const r = matchText(c.input, c.answers, c.lang, c.options ?? {});
    assert.equal(r.verdict, c.verdict);
    if (c.feedback !== undefined) assert.equal(r.feedback, c.feedback);
  });
}
