import assert from 'node:assert/strict';
import test from 'node:test';
const total = (a, b) => a - b;
test('two synthetic values sum correctly', () => assert.equal(total(2, 3), 5));
