import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scoreToPersonas } from '../assets/js/quiz.js';
import { encodeAnswers, decodeAnswers } from '../assets/js/result.js';

test('scoreToPersonas: single winner', () => {
  const result = scoreToPersonas(['A', 'A', 'A', 'B', 'C', 'D', 'E', 'F', 'A', 'B']);
  assert.deepEqual(result, ['A']);
});

test('scoreToPersonas: tie between two', () => {
  const result = scoreToPersonas(['A', 'A', 'A', 'D', 'D', 'D', 'B', 'C', 'E', 'F']);
  assert.deepEqual(result, ['A', 'D']);
});

test('scoreToPersonas: three-way tie returns sorted', () => {
  const result = scoreToPersonas(['A', 'A', 'A', 'B', 'B', 'B', 'C', 'C', 'C', 'D']);
  assert.deepEqual(result, ['A', 'B', 'C']);
});

test('scoreToPersonas: all same', () => {
  const result = scoreToPersonas(['A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A']);
  assert.deepEqual(result, ['A']);
});

test('encodeAnswers: 10 letters joined into hash', () => {
  const hash = encodeAnswers(['A', 'C', 'B', 'B', 'D', 'A', 'E', 'E', 'F', 'C']);
  assert.equal(hash, '#r=ACBBDAEEFC');
});

test('decodeAnswers: valid 10-letter hash', () => {
  const answers = decodeAnswers('#r=ACBBDAEEFC');
  assert.deepEqual(answers, ['A', 'C', 'B', 'B', 'D', 'A', 'E', 'E', 'F', 'C']);
});

test('decodeAnswers: lowercase normalized to upper', () => {
  const answers = decodeAnswers('#r=acbbdaeefc');
  assert.deepEqual(answers, ['A', 'C', 'B', 'B', 'D', 'A', 'E', 'E', 'F', 'C']);
});

test('decodeAnswers: non A-F letters filtered, length mismatch → null', () => {
  assert.equal(decodeAnswers('#r=XYZ'), null);
});

test('decodeAnswers: too short → null', () => {
  assert.equal(decodeAnswers('#r=ABC'), null);
});

test('decodeAnswers: too long → null', () => {
  assert.equal(decodeAnswers('#r=ABCDEFABCDEF'), null);
});

test('decodeAnswers: missing prefix → null', () => {
  assert.equal(decodeAnswers('ABCDEFABCD'), null);
});

test('encode then decode round-trip', () => {
  const orig = ['A', 'F', 'B', 'C', 'D', 'E', 'A', 'B', 'C', 'D'];
  assert.deepEqual(decodeAnswers(encodeAnswers(orig)), orig);
});
