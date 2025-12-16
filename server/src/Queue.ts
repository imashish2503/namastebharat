interface IQueue<T> {
  enqueue(item: T): void;
  dequeue(): T | undefined;
  size(): number;
  remove(id: string): void;
  find(id: string): T | undefined;
  printQueue(): void;
}

// Optimized Queue using Map for O(1) performance
class Queue<T extends { id: string }> implements IQueue<T> {
  // Using Map instead of Array prevents re-indexing overhead on removal
  private storage: Map<string, T>;

  constructor(private capacity: number = Infinity) {
    this.storage = new Map<string, T>();
  }

  enqueue(item: T): void {
    if (this.size() === this.capacity) {
      throw Error("Queue has reached max capacity");
    }
    // Map preserves insertion order, so this acts like push()
    this.storage.set(item.id, item);
  }

  dequeue(): T | undefined {
    if (this.size() === 0) return undefined;

    // Get the first item inserted (Queue FIFO behavior)
    const firstKey = this.storage.keys().next().value;
    if (!firstKey) return undefined;

    const item = this.storage.get(firstKey);
    this.storage.delete(firstKey); // O(1) deletion
    return item;
  }

  size(): number {
    return this.storage.size;
  }

  remove(id: string): void {
    // O(1) deletion (vs O(n) with array.splice)
    this.storage.delete(id);
  }

  find(id: string): T | undefined {
    // O(1) lookup (vs O(n) with array.find)
    return this.storage.get(id);
  }

  printQueue(): void {
    console.log("Current Queue Size:", this.size());
    // Only print keys to save console noise
    console.log(Array.from(this.storage.keys())); 
  }
}

export default Queue;