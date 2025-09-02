import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('should return correct sum of two positive numbers', () => {
  const result = sum(2, 3);
  assert.strictEqual(result, 5);
});

test('should return correct sum of two negative numbers', () => {
  const result = sum(-2, -3);
  assert.strictEqual(result, -5);
});

test('should return correct sum of positive and negative numbers', () => {
  const result = sum(5, -3);
  assert.strictEqual(result, 2);
});

test('should return correct sum when one number is zero', () => {
  const result = sum(0, 5);
  assert.strictEqual(result, 5);
});

test('should return zero when both numbers are zero', () => {
  const result = sum(0, 0);
  assert.strictEqual(result, 0);
});

test('should handle decimal numbers', () => {
  const result = sum(1.5, 2.3);
  assert.strictEqual(result, 3.8);
});