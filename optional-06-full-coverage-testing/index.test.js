import { test } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

// Test case 1: Kedua parameter bukan number
test('should return 0 when both parameters are not numbers', () => {
  const result = sum('a', 'b');
  assert.strictEqual(result, 0);
});

// Test case 2: Parameter pertama bukan number
test('should return 0 when first parameter is not a number', () => {
  const result = sum('hello', 5);
  assert.strictEqual(result, 0);
});

// Test case 3: Parameter kedua bukan number
test('should return 0 when second parameter is not a number', () => {
  const result = sum(5, 'world');
  assert.strictEqual(result, 0);
});

// Test case 4: Parameter pertama bukan number (boolean)
test('should return 0 when first parameter is boolean', () => {
  const result = sum(true, 5);
  assert.strictEqual(result, 0);
});

// Test case 5: Parameter kedua bukan number (null)
test('should return 0 when second parameter is null', () => {
  const result = sum(5, null);
  assert.strictEqual(result, 0);
});

// Test case 6: Kedua parameter negatif
test('should return 0 when both parameters are negative', () => {
  const result = sum(-3, -5);
  assert.strictEqual(result, 0);
});

// Test case 7: Parameter pertama negatif
test('should return 0 when first parameter is negative', () => {
  const result = sum(-3, 5);
  assert.strictEqual(result, 0);
});

// Test case 8: Parameter kedua negatif
test('should return 0 when second parameter is negative', () => {
  const result = sum(3, -5);
  assert.strictEqual(result, 0);
});

// Test case 9: Kedua parameter 0 (edge case)
test('should return 0 when both parameters are zero', () => {
  const result = sum(0, 0);
  assert.strictEqual(result, 0);
});

// Test case 10: Salah satu parameter 0 (positif)
test('should return correct sum when one parameter is zero', () => {
  const result = sum(0, 5);
  assert.strictEqual(result, 5);
});

// Test case 11: Salah satu parameter 0 (positif)
test('should return correct sum when second parameter is zero', () => {
  const result = sum(7, 0);
  assert.strictEqual(result, 7);
});

// Test case 12: Kedua parameter positif (normal case)
test('should return correct sum of two positive integers', () => {
  const result = sum(3, 5);
  assert.strictEqual(result, 8);
});

// Test case 13: Kedua parameter positif dengan decimal
test('should return correct sum of two positive decimal numbers', () => {
  const result = sum(2.5, 3.7);
  assert.strictEqual(result, 6.2);
});

// Test case 14: Parameter besar
test('should return correct sum of large numbers', () => {
  const result = sum(1000, 2000);
  assert.strictEqual(result, 3000);
});

// Test case 15: Parameter dengan tipe undefined
test('should return 0 when parameters are undefined', () => {
  const result = sum(undefined, undefined);
  assert.strictEqual(result, 0);
});

// Test case 16: Mix antara undefined dan number
test('should return 0 when first parameter is undefined', () => {
  const result = sum(undefined, 5);
  assert.strictEqual(result, 0);
});

// Test case 17: Array sebagai parameter
test('should return 0 when parameters are arrays', () => {
  const result = sum([1, 2], [3, 4]);
  assert.strictEqual(result, 0);
});

// Test case 18: Object sebagai parameter
test('should return 0 when parameters are objects', () => {
  const result = sum({}, {});
  assert.strictEqual(result, 0);
});