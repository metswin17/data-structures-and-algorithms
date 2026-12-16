'use strict';

const PseudoQueue = require('../stack-queue-pseudo');

describe('PseudoQueue', () => {
  let queue;

  beforeEach(() => {
    queue = new PseudoQueue();
  });

  test('enqueues and dequeues in FIFO order', () => {
    queue.enqueue('A');
    queue.enqueue('B');
    queue.enqueue('C');

    expect(queue.dequeue()).toBe('A');
    expect(queue.dequeue()).toBe('B');
    expect(queue.dequeue()).toBe('C');
  });

  test('throws an error when the queue is empty', () => {
    expect(() => queue.dequeue()).toThrow(
      'Cannot dequeue from an empty queue'
    );
  });

  test('handles a single value', () => {
    queue.enqueue(10);
    expect(queue.dequeue()).toBe(10);
  });

  test('handles alternating enqueue and dequeue', () => {
    queue.enqueue(10);
    queue.enqueue(20);

    expect(queue.dequeue()).toBe(10);

    queue.enqueue(30);

    expect(queue.dequeue()).toBe(20);
    expect(queue.dequeue()).toBe(30);
  });

  test('throws an error after removing all values', () => {
    queue.enqueue(10);
    queue.dequeue();

    expect(() => queue.dequeue()).toThrow(
      'Cannot dequeue from an empty queue'
    );
  });

  test('can reuse a previously emptied queue', () => {
    queue.enqueue(10);
    queue.dequeue();

    queue.enqueue(20);
    expect(queue.dequeue()).toBe(20);
  });
});