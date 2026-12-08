import { Stack } from "./Stack.js";

const CLOSER_TO_OPENER = new Map([
  [")", "("],
  ["]", "["],
  ["}", "{"],
]);

const OPENERS = new Set(CLOSER_TO_OPENER.values());

// Time: O(n) | Extra Space: O(n)
export function isBalanced(texts) {
  const stack = new Stack();

  for (const text of texts) {
    if (OPENERS.has(text)) {
      stack.push(text);
    } else if (CLOSER_TO_OPENER.has(text)) {
      if (stack.isEmpty()) return false;

      const last = stack.pop();
      if (last !== CLOSER_TO_OPENER.get(text)) return false;
    }
  }

  return stack.isEmpty();
}

export class EditorHistory {
  #undo = new Stack();
  #redo = new Stack();
  #current;

  constructor(initialText = "") {
    this.#current = initialText;
  }

  get current() {
    return this.#current;
  }

  get canUndo() {
    return !this.#undo.isEmpty();
  }

  get canRedo() {
    return !this.#redo.isEmpty();
  }

  // Time: O(1) | Extra Space: O(1) per edit, excluding stored history
  edit(newText) {
    this.#undo.push(this.#current);
    this.#current = newText;
    this.#redo.clear();
  }

  // Time-> O(1) | Extra Space: O(1)
  undo() {
    if (!this.canUndo) return this.#current;

    this.#redo.push(this.#current);
    this.#current = this.#undo.pop();
    return this.#current;
  }

  // Time -> O(1) | Extra Space-> O(1)
  redo() {
    if (!this.canRedo) return this.#current;

    this.#undo.push(this.#current);
    this.#current = this.#redo.pop();
    return this.#current;
  }
}

// VERIFICATION SUITE
console.assert(isBalanced("([]{})") === true, "Test 1 failed");
console.assert(isBalanced("([)]") === false, "Test 2 failed");
console.assert(isBalanced("((") === false, "Test 3 failed");
console.assert(isBalanced(")(") === false, "Test 4 failed");
console.assert(
  isBalanced("function f() { return [1, 2]; }") === true,
  "Test 5 failed",
);

const doc = new EditorHistory("");
doc.edit("A");
doc.edit("AB");
doc.edit("ABC");
console.assert(doc.undo() === "AB");
console.assert(doc.undo() === "A");
console.assert(doc.redo() === "AB");
doc.edit("AX");
console.assert(doc.canRedo === false, "Redo should be cleared after new edit");
console.assert(doc.undo() === "AB", "Undo after new edit failed");

console.log("Part 2 verification tests completed.");
