import test from 'node:test';
import assert from 'node:assert/strict';
import { stepCue } from './stepCue.js';

test('step cues describe recorded changes and respect exception priority', () => {
  const frame = { variables: { i: { value: 0, changedThisFrame: true } } };
  assert.match(stepCue(frame), /i = 0/);
  const panels = [{ data: { name: 'nums', swapped: [0, 3] } }];
  assert.match(stepCue(frame, panels), /nums swapped positions 0 and 3/);
  assert.equal(stepCue({ ...frame, eventType: 'exception', description: 'IndexError' }, panels), 'IndexError');
});
