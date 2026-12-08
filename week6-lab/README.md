# Week 6 Lab — Algorithms, Stacks & Queues

This folder contains the JavaScript solutions for the Week 6 workbook.

## Files

- `bench.mjs` — median timing helper.
- `detective.mjs` — Big-O analysis, optimized functions, verification and benchmarks.
- `Stack.js` — encapsulated LIFO Stack class.
- `stackApps.js` — balanced bracket validator and editor undo/redo history.
- `Queue.js` — FIFO Queue using head and tail indexes.
- `scheduler.mjs` — round-robin scheduler and queue benchmark.
- `TwoStackQueue.js` — optional extension challenge.
- `package.json` — ES Module project configuration and run scripts.

## Setup

Open a terminal in this folder and run:

```bash
npm run detective
npm run stack
npm run scheduler
node TwoStackQueue.js
```

The benchmark comparing 40,000 unique items in the slow duplicate-check function can take a while because it deliberately demonstrates O(n²) behavior.

## Important complexity notes

- Stack `push()` and `pop()` are O(1) amortized because JavaScript arrays may occasionally resize.
- Queue enqueue/dequeue use indexed object properties and head/tail pointers, so each operation is O(1).
- `isBalanced()` is O(n) time and O(n) extra space.
- Two-stack queue dequeue is O(n) in the worst case for a transfer, but O(1) amortized across operations.
