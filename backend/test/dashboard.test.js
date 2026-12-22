const test = require('node:test');
const assert = require('node:assert/strict');
process.env.ALGOLENS_DB = ':memory:';
const auth = require('../services/auth');
const store = require('../services/store');

test('login, private history, repeated runs, code deletion and logout', async () => {
  const credentials = { username: 'practice', password: 'sample-password' };
  const user = await auth.createUser(credentials);
  assert.equal(await auth.checkLogin(credentials.username, 'wrong'), null);
  assert.equal((await auth.checkLogin(credentials.username, credentials.password)).id, user.id);
  const { token } = auth.createSession(user.id);
  assert.equal(auth.userForToken(token).id, user.id);
  const run = { language: 'python', code: 'print(1)', steps: 3 };
  const { solutionId } = store.saveRun(user.id, run);
  store.saveRun(user.id, run);
  assert.equal(store.listSolutions(user.id)[0].runs, 2);
  assert.equal(store.getSolution(user.id + 1, solutionId), null);
  assert.equal(store.listRuns(user.id + 1).length, 0);
  assert.equal(store.listRuns(user.id).length, 2);
  store.deleteSolution(user.id, solutionId);
  assert.equal(store.listRuns(user.id)[0].solutionId, null);
  auth.destroySession(token);
  assert.equal(auth.userForToken(token), null);
});
