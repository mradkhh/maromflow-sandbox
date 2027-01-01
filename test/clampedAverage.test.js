import { test } from 'node:test';
import assert from 'node:assert/strict';
import { average, clamp, clampedAverage } from '../src/index.js';
import { average as sourceAverage } from '../src/average.js';
import { clamp as sourceClamp } from '../src/clamp.js';

test('exports clamp and average from the index', () => {
  assert.equal(clamp, sourceClamp);
  assert.equal(average, sourceAverage);
});

test('returns an average inside the range unchanged', () => {
  assert.equal(clampedAverage([2, 4], 0, 10), 3);
});

test('returns min for an average below the range', () => {
  assert.equal(clampedAverage([1, 3], 5, 10), 5);
});

test('returns max for an average above the range', () => {
  assert.equal(clampedAverage([20, 30], 0, 10), 10);
});

test('clamps the average, not each number', () => {
  assert.equal(clampedAverage([1, 2, 9], 0, 5), 4);
});

test('throws a RangeError for an empty array', () => {
  assert.throws(() => clampedAverage([], 0, 10), RangeError);
});
