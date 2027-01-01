import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../src/clamp.js';

test('returns min for a value below the range', () => {
  assert.equal(clamp(-5, 0, 10), 0);
});

test('returns max for a value above the range', () => {
  assert.equal(clamp(15, 0, 10), 10);
});

test('returns a value inside the range unchanged', () => {
  assert.equal(clamp(5, 0, 10), 5);
});

test('returns a value equal to min', () => {
  assert.equal(clamp(0, 0, 10), 0);
});

test('returns a value equal to max', () => {
  assert.equal(clamp(10, 0, 10), 10);
});
