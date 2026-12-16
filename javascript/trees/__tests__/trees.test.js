'use strict';

const {
  Node,
  BinaryTree,
  BinarySearchTree,
} = require('../index');

describe('Binary Tree and Binary Search Tree', () => {
  let tree;

  beforeEach(() => {
    tree = new BinarySearchTree();
  });

  const populateTree = (tree) => {
    [10, 5, 15, 3, 7, 12, 20].forEach(
      (value) => tree.add(value)
    );
  };

  test('can instantiate an empty tree', () => {
    const binaryTree = new BinaryTree();

    expect(binaryTree.root).toBeNull();
    expect(tree.root).toBeNull();
  });

  test('can instantiate a tree with a single root', () => {
    const binaryTree = new BinaryTree(new Node(10));

    expect(binaryTree.root.value).toBe(10);
    expect(binaryTree.root.left).toBeNull();
    expect(binaryTree.root.right).toBeNull();
  });

  test('can add left and right children correctly', () => {
    tree.add(10);
    tree.add(5);
    tree.add(15);

    expect(tree.root.value).toBe(10);
    expect(tree.root.left.value).toBe(5);
    expect(tree.root.right.value).toBe(15);
  });

  test('returns pre-order traversal', () => {
    populateTree(tree);

    expect(tree.preOrder()).toEqual(
      [10, 5, 3, 7, 15, 12, 20]
    );
  });

  test('returns in-order traversal', () => {
    populateTree(tree);

    expect(tree.inOrder()).toEqual(
      [3, 5, 7, 10, 12, 15, 20]
    );
  });

  test('returns post-order traversal', () => {
    populateTree(tree);

    expect(tree.postOrder()).toEqual(
      [3, 7, 5, 12, 20, 15, 10]
    );
  });

  test('contains returns true for existing values', () => {
    populateTree(tree);

    expect(tree.contains(10)).toBe(true);
    expect(tree.contains(3)).toBe(true);
    expect(tree.contains(20)).toBe(true);
  });

  test('contains returns false for missing values', () => {
    populateTree(tree);

    expect(tree.contains(1)).toBe(false);
    expect(tree.contains(99)).toBe(false);
  });

  test('empty tree traversals return empty arrays', () => {
    expect(tree.preOrder()).toEqual([]);
    expect(tree.inOrder()).toEqual([]);
    expect(tree.postOrder()).toEqual([]);
  });

  test('contains returns false for an empty tree', () => {
    expect(tree.contains(10)).toBe(false);
  });

  test('handles duplicate values', () => {
    tree.add(10);
    tree.add(10);

    expect(tree.contains(10)).toBe(true);
    expect(tree.inOrder()).toEqual([10, 10]);
  });
});