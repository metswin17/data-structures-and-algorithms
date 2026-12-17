'use strict';

class KaryNode {
  constructor(value) {
    this.value = value;
    this.children = [];
  }
}

class KaryTree {
  constructor(root = null) {
    this.root = root;
  }
}

function fizzBuzzTree(tree) {
  const newTree = new KaryTree();

  if (!tree || !tree.root) {
    return newTree;
  }

  const transform = (value) => {
    if (value % 15 === 0) {
      return 'FizzBuzz';
    }

    if (value % 3 === 0) {
      return 'Fizz';
    }

    if (value % 5 === 0) {
      return 'Buzz';
    }

    return String(value);
  };

  const cloneNode = (node) => {
    const newNode = new KaryNode(transform(node.value));

    for (const child of node.children) {
      newNode.children.push(cloneNode(child));
    }

    return newNode;
  };

  newTree.root = cloneNode(tree.root);

  return newTree;
}

module.exports = { KaryNode, KaryTree, fizzBuzzTree };