import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reduce, initialState, filterQuestions, score } from '../src/model.ts';
test('single choice replaces previous selection', () => { let s = reduce(initialState, { type: 'answer', id: 'q1', option: 0 }); s = reduce(s, { type: 'answer', id: 'q1', option: 1 }); assert.deepEqual(s.answers.q1, [1]); });
test('multiple choice toggles independently', () => { let s = reduce(initialState, { type: 'answer', id: 'q2', option: 0 }); s = reduce(s, { type: 'answer', id: 'q2', option: 2 }); s = reduce(s, { type: 'answer', id: 'q2', option: 0 }); assert.deepEqual(s.answers.q2, [2]); });
test('read-only blocks both mutation paths and submit', () => { const s = reduce(initialState, { type: 'readonly', value: true }); for (const type of ['answer', 'flag'] as const)
    assert.equal(reduce(s, { type, id: 'q1', option: 1 }), s); assert.equal(reduce(s, { type: 'submit' }), s); });
test('flags independent of answer state and review filters', () => { const s = reduce(initialState, { type: 'flag', id: 'q3', option: 1 }); assert.deepEqual(filterQuestions(s, 'flagged').map(q => q.id), ['q3']); assert.equal(filterQuestions(s, 'unanswered').length, 5); });
test('submission locks changes, reset clears state', () => { let s = reduce(initialState, { type: 'answer', id: 'q1', option: 1 }); s = reduce(s, { type: 'submit' }); assert.equal(score(s), 1); assert.equal(reduce(s, { type: 'flag', id: 'q1', option: 0 }), s); assert.deepEqual(reduce(s, { type: 'reset' }), initialState); });
test('invalid input is ignored', () => assert.equal(reduce(initialState, { type: 'answer', id: 'q1', option: 99 }), initialState));
