import { test } from 'node:test';
import assert from 'node:assert/strict';
import { quote } from '../src/quote.js';

test('multiplies price by quantity', () => {
  assert.equal(quote(19.99, 3), 59.97);
});

test('rejects a negative price', () => {
  assert.throws(() => quote(-1, 1), RangeError);
});

test('rejects a zero quantity', () => {
  assert.throws(() => quote(10, 0), RangeError);
});

test('gives 10% off for 10 or more', () => {
  assert.equal(quote(10, 10), 90);
});
