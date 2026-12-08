import { timeMedian } from "./bench.js";

// CASE 1: Duplicate Username Check

// Slow Time: O(n^2) | Extra Space: O(1)
export function hasDuplicateSlow(items) {
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      if (items[i] === items[j]) return true;
    }
  }
  return false;
}

// Fast Time: O(n) average | Extra Space: O(n)
export function hasDuplicateFast(items) {
  const seen = new Set();

  for (const item of items) {
    if (seen.has(item)) return true;
    seen.add(item);
  }
  return false;
}

// CASE 2: First Non-Repeating Character

// Slow Time: O(n^2) | Extra Space: O(1)
export function firstUniqueCharSlow(text) {
  for (const ch of text) {
    if (text.indexOf(ch) === text.lastIndexOf(ch)) return ch;
  }
  return null;
}

// Fast Time: O(n) | Extra Space: O(k), k = distinct characters
export function firstUniqueCharFast(text) {
  const frequency = new Map();

  for (const ch of text) {
    frequency.set(ch, (frequency.get(ch) || 0) + 1);
  }

  for (const ch of text) {
    if (frequency.get(ch) === 1) return ch;
  }
  return null;
}

// CASE 3: Gift Pair Matching Exact Budget

// Slow Time: O(n^2) | Extra Space: O(1)
export function giftPairSlow(products, budget) {
  for (let i = 0; i < products.length; i++) {
    for (let j = i + 1; j < products.length; j++) {
      if (products[i].price + products[j].price === budget) {
        return [products[i].name, products[j].name];
      }
    }
  }
  return null;
}

// Fast Time: O(n) average | Extra Space: O(n)
export function giftPairFast(products, budget) {
  const seen = new Map();

  for (const product of products) {
    const needed = budget - product.price;

    if (seen.has(needed)) {
      return [seen.get(needed), product.name];
    }

    if (!seen.has(product.price)) {
      seen.set(product.price, product.name);
    }
  }
  return null;
}

// CASE 4: Draining a Job Queue

// Slow Time: O(n^2) | Extra Space: O(n)
export function drainSlow(jobs) {
  const copy = [...jobs];
  const results = [];

  while (copy.length > 0) {
    const task = copy.shift();
    results.push(task * 2);
  }
  return results;
}

// Fast Time: O(n) | Extra Space: O(n)
export function drainFast(jobs) {
  const results = [];

  for (let head = 0; head < jobs.length; head++) {
    results.push(jobs[head] * 2);
  }
  return results;
}

// BASIC VERIFICATION
console.assert(hasDuplicateSlow([]) === hasDuplicateFast([]));
console.assert(hasDuplicateSlow([1, 2, 2]) === hasDuplicateFast([1, 2, 2]));
console.assert(hasDuplicateSlow([1, 2, 3]) === hasDuplicateFast([1, 2, 3]));

console.assert(firstUniqueCharSlow("") === firstUniqueCharFast(""));
console.assert(firstUniqueCharSlow("swiss") === firstUniqueCharFast("swiss"));
console.assert(firstUniqueCharSlow("aabb") === firstUniqueCharFast("aabb"));

const products = [
  { name: "Phone", price: 500 },
  { name: "Laptop", price: 1000 },
  { name: "Tablet", price: 500 },
];
console.assert(
  JSON.stringify(giftPairSlow(products, 1500)) ===
    JSON.stringify(giftPairFast(products, 1500)),
);
console.assert(giftPairSlow([], 100) === giftPairFast([], 100));

console.assert(
  JSON.stringify(drainSlow([1, 2, 3])) === JSON.stringify(drainFast([1, 2, 3])),
);
console.assert(JSON.stringify(drainSlow([])) === JSON.stringify(drainFast([])));

console.log("Part 1 verification tests completed.");

// BENCHMARK CHALLENGE
// 40,000 unique values makes the slow duplicate check a worst-case test.
const numbers = Array.from({ length: 40_000 }, (_, i) => i);

const slowDrain = timeMedian("Drain Slow", () => drainSlow(numbers));
const fastDrain = timeMedian("Drain Fast", () => drainFast(numbers));
console.log("Drain speedup:", (slowDrain / fastDrain).toFixed(2), "x");

const slowDuplicate = timeMedian("Duplicate Slow", () =>
  hasDuplicateSlow(numbers),
);
const fastDuplicate = timeMedian("Duplicate Fast", () =>
  hasDuplicateFast(numbers),
);
console.log(
  "Duplicate speedup:",
  (slowDuplicate / fastDuplicate).toFixed(2),
  "x",
);
