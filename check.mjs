import assert from 'node:assert/strict';
import test from 'node:test';
// Correct arithmetic after the intentional red control.
const total = (a, b) => a + b;
test('two synthetic values sum correctly', () => assert.equal(total(2, 3), 5));
