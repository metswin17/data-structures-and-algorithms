'use strict';

const { Queue } = require('../stack-and-queue');

function breadthFirst(tree) {
  const values = [];

  if (!tree || !tree.root) {
    return values;
  }

  const queue = new Queue();
  queue.enqueue(tree.root);

  while (!queue.isEmpty()) {
    const current = queue.dequeue();

    values.push(current.value);

    if (current.left) {
      queue.enqueue(current.left);
    }

    if (current.right) {
      queue.enqueue(current.right);
    }
  }

  return values;
}

module.exports = breadthFirst;