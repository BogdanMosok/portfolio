import assert from 'node:assert/strict';
import test from 'node:test';
import { addCartLine, toggleFavorite } from '../src/utils/shopState.js';

test('adding a product creates a cart line and increments an existing line', () => {
  assert.deepEqual(addCartLine([], 2), [{ productId: 2, quantity: 1 }]);
  assert.deepEqual(addCartLine([{ productId: 1, quantity: 2 }, { productId: 2, quantity: 1 }], 1), [
    { productId: 1, quantity: 3 }, { productId: 2, quantity: 1 },
  ]);
});

test('favorite toggling adds and removes only the requested item', () => {
  assert.deepEqual(toggleFavorite([], 2), [2]);
  assert.deepEqual(toggleFavorite([1, 2, 3], 2), [1, 3]);
});
