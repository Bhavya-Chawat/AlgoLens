const test = require('node:test');
const assert = require('node:assert/strict');
const llm = require('../services/llm');

test('model discovery, cache and answer use a mocked Groq endpoint', async (t) => {
  llm.clearModelCache();
  const mock = t.mock.method(global, 'fetch', async (url, init) => {
    assert.equal(init.headers.Authorization, 'Bearer mock');
    assert.equal(init.redirect, 'error');
    assert.ok(init.signal instanceof AbortSignal);
    if (url.endsWith('/models')) return Response.json({ data: [{ id: 'openai/gpt-oss-20b' }] });
    assert.equal(JSON.parse(init.body).model, 'openai/gpt-oss-20b');
    return Response.json({ choices: [{ message: { content: 'ok' } }] });
  });
  await llm.discover('mock');
  assert.equal((await llm.chat({ key: 'mock', messages: [] })).content, 'ok');
  assert.equal(mock.mock.callCount(), 2);
});

test('offline discovery reports an actionable failure', async (t) => {
  t.mock.method(global, 'fetch', async () => { throw new Error('network'); });
  await assert.rejects(llm.discover('offline'), { code: 'offline', status: 502 });
});
