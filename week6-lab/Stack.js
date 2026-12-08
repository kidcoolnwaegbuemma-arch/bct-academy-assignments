export class Stack {
  #items = [];

  // Time: O(1) amortized | Extra Space: O(1) amortized per push
  push(item) {
    this.#items.push(item);
  }

  // Time: O(1) | Extra Space: O(1)
  pop() {
    return this.#items.pop();
  }

  // Time: O(1) | Extra Space: O(1)
  peek() {
    return this.#items[this.#items.length - 1];
  }

  // Time: O(1) | Extra Space: O(1)
  isEmpty() {
    return this.#items.length === 0;
  }

  // Time: O(1) | Extra Space: O(1)
  get size() {
    return this.#items.length;
  }

  // Helper used by EditorHistory to clear redo history.
  // Time: O(1) | Extra Space: O(1) for replacing the array reference
  clear() {
    this.#items = [];
  }
}
