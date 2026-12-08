export class Queue {
  #items = {};
  #head = 0;
  #tail = 0;

  // Time: O(1) | Extra Space: O(1) per enqueue
  enqueue(item) {
    this.#items[this.#tail] = item;
    this.#tail++;
  }

  // Time: O(1) | Extra Space: O(1)
  dequeue() {
    if (this.isEmpty()) return undefined;

    const item = this.#items[this.#head];
    delete this.#items[this.#head];
    this.#head++;

    return item;
  }

  // Time: O(1) | Extra Space: O(1)
  peek() {
    if (this.isEmpty()) return undefined;
    return this.#items[this.#head];
  }

  // Time: O(1) | Extra Space: O(1)
  isEmpty() {
    return this.#head === this.#tail;
  }

  // Time: O(1) | Extra Space: O(1)
  get size() {
    return this.#tail - this.#head;
  }
}
