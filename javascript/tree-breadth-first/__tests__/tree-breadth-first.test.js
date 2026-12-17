'use strict';

const breadthFirst = require('../index');
const { Node, BinaryTree } = require('../../trees');

describe('Breadth-first traversal', () => {
  test('returns values in breadth-first order', () => {
    const tree = new BinaryTree();

    tree.root = new Node(10);
    tree.root.left = new Node(5);
    tree.root.right = new Node(15);
    tree.root.left.left = new Node(3);
    tree.root.left.right = new Node(7);
    tree.root.right.left = new Node(12);
    tree.root.right.right = new Node(20);

    expect(breadthFirst(tree)).toEqual([
      10, 5, 15, 3, 7, 12, 20,
    ]);
  });

  test('returns an empty array for an empty tree', () => {
    const tree = new BinaryTree();

    expect(breadthFirst(tree)).toEqual([]);
  });

  test('handles a single root node', () => {
    const tree = new BinaryTree();
    tree.root = new Node(42);

    expect(breadthFirst(tree)).toEqual([42]);
  });

  test('handles an unbalanced tree', () => {
    const tree = new BinaryTree();

    tree.root = new Node(10);
    tree.root.right = new Node(20);
    tree.root.right.left = new Node(15);

    expect(breadthFirst(tree)).toEqual([10, 20, 15]);
  });

  test('returns an empty array for a null tree', () => {
    expect(breadthFirst(null)).toEqual([]);
  });
});