import { test } from 'node:test';
import assert from 'node:assert/strict';
import { average } from '../src/average.js';

test('returns the mean of several numbers', () => {
  assert.equal(average([1, 2, 3, 4]), 2.5);
});

test('returns a single number unchanged', () => {
  assert.equal(average([7]), 7);
});

test('throws a RangeError for an empty array', () => {
  assert.throws(() => average([]), RangeError);
});
