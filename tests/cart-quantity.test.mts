import assert from "node:assert/strict";
import { test } from "node:test";
import { canAddCartQuantity } from "../lib/cart-quantity.ts";

test("accepts positive quantities within available stock", () => {
  assert.equal(canAddCartQuantity(0, 2, 5), true);
  assert.equal(canAddCartQuantity(2, 3, 5), true);
});

test("rejects zero, negative and fractional additions", () => {
  for (const addedQty of [0, -1, 1.5, NaN, Infinity]) {
    assert.equal(canAddCartQuantity(1, addedQty, 10), false);
  }
});

test("rejects invalid previously stored quantities or stock", () => {
  assert.equal(canAddCartQuantity(-1, 1, 10), false);
  assert.equal(canAddCartQuantity(1.5, 1, 10), false);
  assert.equal(canAddCartQuantity(1, 1, -1), false);
  assert.equal(canAddCartQuantity(1, 1, NaN), false);
});

test("rejects stock overflow and numbers outside safe integer range", () => {
  assert.equal(canAddCartQuantity(4, 2, 5), false);
  assert.equal(canAddCartQuantity(Number.MAX_SAFE_INTEGER, 1, Number.MAX_SAFE_INTEGER), false);
  assert.equal(canAddCartQuantity(1, 1, Number.MAX_SAFE_INTEGER + 1), false);
  assert.equal(canAddCartQuantity(0, Number.MAX_SAFE_INTEGER + 1, Number.MAX_SAFE_INTEGER + 1), false);
});

test("rejects exhausted stock and malformed stock values", () => {
  assert.equal(canAddCartQuantity(0, 1, 0), false);
  assert.equal(canAddCartQuantity(3, 1, 3), false);
  assert.equal(canAddCartQuantity(0, 1, 1.5), false);
  assert.equal(canAddCartQuantity(0, 1, Infinity), false);
});

test("allows exact stock boundary and safe integer upper boundary", () => {
  assert.equal(canAddCartQuantity(0, 1, 1), true);
  assert.equal(canAddCartQuantity(Number.MAX_SAFE_INTEGER - 1, 1, Number.MAX_SAFE_INTEGER), true);
});
