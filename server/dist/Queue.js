"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Optimized Queue using Map for O(1) performance
class Queue {
    constructor(capacity = Infinity) {
        this.capacity = capacity;
        this.storage = new Map();
    }
    enqueue(item) {
        if (this.size() === this.capacity) {
            throw Error("Queue has reached max capacity");
        }
        // Map preserves insertion order, so this acts like push()
        this.storage.set(item.id, item);
    }
    dequeue() {
        if (this.size() === 0)
            return undefined;
        // Get the first item inserted (Queue FIFO behavior)
        const firstKey = this.storage.keys().next().value;
        if (!firstKey)
            return undefined;
        const item = this.storage.get(firstKey);
        this.storage.delete(firstKey); // O(1) deletion
        return item;
    }
    size() {
        return this.storage.size;
    }
    remove(id) {
        // O(1) deletion (vs O(n) with array.splice)
        this.storage.delete(id);
    }
    find(id) {
        // O(1) lookup (vs O(n) with array.find)
        return this.storage.get(id);
    }
    printQueue() {
        console.log("Current Queue Size:", this.size());
        // Only print keys to save console noise
        console.log(Array.from(this.storage.keys()));
    }
}
exports.default = Queue;
