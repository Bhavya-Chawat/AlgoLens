import test from 'node:test';
import assert from 'node:assert/strict';
import { apiFetch } from './client.js';

test('only AI requests carry the Groq key', async (t) => {
  const mock = t.mock.method(globalThis, 'fetch', async () => new Response('ok'));
  for (const path of ['/run', '/auth/login', '/leetcode/fetch', '/hint', '/ai/validate', '/ai/story']) {
    await apiFetch(path, { groqKey: 'mock' });
  }
  assert.deepEqual(mock.mock.calls.map(c => c.arguments[1].headers['X-Groq-Key']),
    [undefined, undefined, undefined, 'mock', 'mock', 'mock']);
});
