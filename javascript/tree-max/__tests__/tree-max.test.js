'use strict';

const { Node, BinaryTree } = require('../../trees');

describe('BinaryTree findMaximumValue', () => {
  test('finds the maximum value in a tree', () => {
    const tree = new BinaryTree();

    tree.root = new Node(10);
    tree.root.left = new Node(5);
    tree.root.right = new Node(20);
    tree.root.left.left = new Node(30);

    expect(tree.findMaximumValue()).toBe(30);
  });

  test('returns null for an empty tree', () => {
    const tree = new BinaryTree();

    expect(tree.findMaximumValue()).toBeNull();
  });

  test('finds the maximum when all values are negative', () => {
    const tree = new BinaryTree();

    tree.root = new Node(-10);
    tree.root.left = new Node(-30);
    tree.root.right = new Node(-5);

    expect(tree.findMaximumValue()).toBe(-5);
  });

  test('finds the maximum value deeper in the tree', () => {
    const tree = new BinaryTree();

    tree.root = new Node(42);
    tree.root.left = new Node(17);
    tree.root.right = new Node(60);
    tree.root.right.left = new Node(9);
    tree.root.right.left.left = new Node(99);

    expect(tree.findMaximumValue()).toBe(99);
  });
});