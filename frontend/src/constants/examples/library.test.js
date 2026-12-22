import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAMPLES, filterExamples, LEVELS, LANGUAGES } from './index.js';

test('DSA levels cover the catalog and language filters keep runnable variants', () => {
  assert.equal(LEVELS.flatMap(level => filterExamples('', level)).length, EXAMPLES.length);
  for (const language of LANGUAGES) {
    const results = filterExamples('linear search', 'Basics', language);
    assert.ok(results.some(e => e.id === 'linear-search'));
    assert.ok(results.every(e => e[language].code));
  }
  assert.equal(filterExamples('linear search', 'Advanced').length, 0);
});
