'use strict';

const {
  KaryNode,
  KaryTree,
  fizzBuzzTree,
} = require('../index');

describe('FizzBuzz Tree', () => {
  test('transforms all four FizzBuzz conditions', () => {
    const tree = new KaryTree(new KaryNode(15));

    tree.root.children = [
      new KaryNode(3),
      new KaryNode(5),
      new KaryNode(7),
    ];

    const result = fizzBuzzTree(tree);

    expect(result.root.value).toBe('FizzBuzz');

    expect(result.root.children.map(node => node.value))
      .toEqual(['Fizz', 'Buzz', '7']);
  });

  test('preserves the structure of a deeper tree', () => {
    const tree = new KaryTree(new KaryNode(1));

    tree.root.children = [
      new KaryNode(9),
      new KaryNode(10),
      new KaryNode(30),
    ];

    tree.root.children[0].children = [
      new KaryNode(8),
      new KaryNode(45),
    ];

    const result = fizzBuzzTree(tree);

    expect(result.root.value).toBe('1');
    expect(result.root.children).toHaveLength(3);

    expect(result.root.children[0].children
      .map(node => node.value))
      .toEqual(['8', 'FizzBuzz']);
  });

  test('creates new nodes without modifying the original', () => {
    const tree = new KaryTree(new KaryNode(15));
    tree.root.children.push(new KaryNode(5));

    const result = fizzBuzzTree(tree);

    expect(result).not.toBe(tree);
    expect(result.root).not.toBe(tree.root);
    expect(result.root.children).not.toBe(tree.root.children);

    expect(result.root.children[0])
      .not.toBe(tree.root.children[0]);

    expect(tree.root.value).toBe(15);
    expect(tree.root.children[0].value).toBe(5);
  });

  test('handles a single root node', () => {
    const tree = new KaryTree(new KaryNode(6));

    expect(fizzBuzzTree(tree).root.value).toBe('Fizz');
  });

  test('handles an empty tree', () => {
    const result = fizzBuzzTree(new KaryTree());

    expect(result.root).toBeNull();
  });

  test('handles a null tree', () => {
    expect(fizzBuzzTree(null).root).toBeNull();
  });

  test('handles zero and negative numbers', () => {
    const tree = new KaryTree(new KaryNode(0));

    tree.root.children = [
      new KaryNode(-3),
      new KaryNode(-5),
      new KaryNode(-7),
    ];

    const result = fizzBuzzTree(tree);

    expect(result.root.value).toBe('FizzBuzz');

    expect(result.root.children.map(node => node.value))
      .toEqual(['Fizz', 'Buzz', '-7']);
  });
});