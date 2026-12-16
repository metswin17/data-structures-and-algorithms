'use strict';

const { Stack } = require('../stack-and-queue');

class PseudoQueue {
  constructor() {
    this.inputStack = new Stack();
    this.outputStack = new Stack();
    this.inputSize = 0;
    this.outputSize = 0;
  }

  enqueue(value) {
    this.inputStack.push(value);
    this.inputSize++;
  }

  dequeue() {
    if (this.outputSize === 0) {
      while (this.inputSize > 0) {
        this.outputStack.push(this.inputStack.pop());
        this.inputSize--;
        this.outputSize++;
      }
    }

    if (this.outputSize === 0) {
      throw new Error('Cannot dequeue from an empty queue');
    }

    this.outputSize--;
    return this.outputStack.pop();
  }
}

module.exports = PseudoQueue;