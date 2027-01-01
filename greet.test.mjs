import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./greet.mjs', import.meta.url));
const greet = (...args) => execFileSync(process.execPath, [script, ...args], { encoding: 'utf8' });

test('greets the given name', () => {
  assert.equal(greet('Ada'), 'Hello, Ada!\n');
});

test('greets the world when no name is given', () => {
  assert.equal(greet(), 'Hello, world!\n');
});
