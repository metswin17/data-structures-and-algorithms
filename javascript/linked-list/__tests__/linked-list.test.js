'use strict';

// Require our linked list implementation
const LinkedList = require('../index');

describe('Linked List', () => {
  it('can successfully instantiate an empty linked list', () => {
    const list = new LinkedList();

    expect(list.head).toBeNull();
  });

  it('can properly insert into the linked list', () => {
    const list = new LinkedList();
  
    list.insert('A');
  
    expect(list.head.value).toEqual('A');
  });
  
  it('can properly insert multiple nodes into the linked list', () => {
    const list = new LinkedList();
  
    list.insert('A');
    list.insert('B');
    list.insert('C');
  
    expect(list.head.value).toEqual('C');
    expect(list.head.next.value).toEqual('B');
    expect(list.head.next.next.value).toEqual('A');
  });

  it('returns true when finding a value that exists', () => {
    const list = new LinkedList();
  
    list.insert('A');
    list.insert('B');
    list.insert('C');
  
    expect(list.includes('B')).toBe(true);
  });
  
  it('returns false when searching for a value that does not exist', () => {
    const list = new LinkedList();
  
    list.insert('A');
    list.insert('B');
    list.insert('C');
  
    expect(list.includes('Z')).toBe(false);
  });

  it('can properly return all values in the linked list as a string', () => {
    const list = new LinkedList();
  
    list.insert('A');
    list.insert('B');
    list.insert('C');
  
    expect(list.toString()).toEqual('{ C } -> { B } -> { A } -> NULL');
  });

});

describe('Linked List Insertions - Class 06', () => {
  it('can append a node to the end of the linked list', () => {
    const list = new LinkedList();

    list.insert(1);
    list.append(5);

    expect(list.toString()).toEqual('{ 1 } -> { 5 } -> NULL');
  });

  it('can append multiple nodes to the end of the linked list', () => {
    const list = new LinkedList();

    list.insert(1);
    list.append(3);
    list.append(2);
    list.append(5);

    expect(list.toString()).toEqual('{ 1 } -> { 3 } -> { 2 } -> { 5 } -> NULL');
  });

  it('can insert a node before a middle node', () => {
    const list = new LinkedList();

    list.append(1);
    list.append(3);
    list.append(2);

    list.insertBefore(3, 5);

    expect(list.toString()).toEqual('{ 1 } -> { 5 } -> { 3 } -> { 2 } -> NULL');
  });

  it('can insert a node before the first node', () => {
    const list = new LinkedList();

    list.append(1);
    list.append(3);
    list.append(2);

    list.insertBefore(1, 5);

    expect(list.toString()).toEqual('{ 5 } -> { 1 } -> { 3 } -> { 2 } -> NULL');
  });

  it('can insert a node after a middle node', () => {
    const list = new LinkedList();

    list.append(1);
    list.append(3);
    list.append(2);

    list.insertAfter(3, 5);

    expect(list.toString()).toEqual('{ 1 } -> { 3 } -> { 5 } -> { 2 } -> NULL');
  });

  it('can insert a node after the last node', () => {
    const list = new LinkedList();

    list.append(1);
    list.append(3);
    list.append(2);

    list.insertAfter(2, 5);

    expect(list.toString()).toEqual('{ 1 } -> { 3 } -> { 2 } -> { 5 } -> NULL');
  });

  // Expected Failure Tests

  it('throws an error when insertBefore cannot find the target', () => {
    const list = new LinkedList();

    list.append(1);
    list.append(3);

    expect(() => list.insertBefore(100, 5))
      .toThrow('Target value not found');

    expect(list.toString()).toEqual('{ 1 } -> { 3 } -> NULL');
  });

  it('throws an error when insertAfter cannot find the target', () => {
    const list = new LinkedList();

    list.append(1);
    list.append(3);

    expect(() => list.insertAfter(100, 5))
      .toThrow('Target value not found');

    expect(list.toString()).toEqual('{ 1 } -> { 3 } -> NULL');
  });

  // Empty List Edge Cases

  it('can append a node to an empty list', () => {
    const list = new LinkedList();

    list.append(5);

    expect(list.head.value).toBe(5);
    expect(list.head.next).toBeNull();
  });

  it('throws an error when inserting before a node in an empty list', () => {
    const list = new LinkedList();

    expect(() => list.insertBefore(1, 5))
      .toThrow('Target value not found');
  });

  it('throws an error when inserting after a node in an empty list', () => {
    const list = new LinkedList();

    expect(() => list.insertAfter(1, 5))
      .toThrow('Target value not found');
  });

  // Duplicate Value Edge Cases

  it('inserts before only the first matching value', () => {
    const list = new LinkedList();

    list.append(1);
    list.append(2);
    list.append(2);

    list.insertBefore(2, 5);

    expect(list.toString()).toEqual('{ 1 } -> { 5 } -> { 2 } -> { 2 } -> NULL');
  });

  it('inserts after only the first matching value', () => {
    const list = new LinkedList();

    list.append(1);
    list.append(2);
    list.append(2);

    list.insertAfter(2, 5);

    expect(list.toString()).toEqual('{ 1 } -> { 2 } -> { 5 } -> { 2 } -> NULL');
  });

  // Single Node Edge Cases

  it('can insert before the only node in a list', () => {
    const list = new LinkedList();

    list.append(1);
    list.insertBefore(1, 5);

    expect(list.toString()).toEqual('{ 5 } -> { 1 } -> NULL');
  });

  it('can insert after the only node in a list', () => {
    const list = new LinkedList();

    list.append(1);
    list.insertAfter(1, 5);

    expect(list.toString()).toEqual('{ 1 } -> { 5 } -> NULL');
  });

});

describe('Linked List Kth From End - Class 07', () => {
  let list;

  beforeEach(() => {
    list = new LinkedList();

    list.append(1);
    list.append(3);
    list.append(8);
    list.append(2);
    list.append(5);
  });

  it('returns the value of a node in the middle', () => {
    expect(list.kthFromEnd(2)).toBe(8);
  });

  it('returns the last node when k is zero', () => {
    expect(list.kthFromEnd(0)).toBe(5);
  });

  it('returns the first node when k is length minus one', () => {
    expect(list.kthFromEnd(4)).toBe(1);
  });

  it('returns null when k is greater than the length', () => {
    expect(list.kthFromEnd(6)).toBeNull();
  });

  it('returns null when k equals the length', () => {
    expect(list.kthFromEnd(5)).toBeNull();
  });

  it('returns null when k is negative', () => {
    expect(list.kthFromEnd(-1)).toBeNull();
  });

  it('returns null when k is not an integer', () => {
    expect(list.kthFromEnd(1.5)).toBeNull();
  });

  it('returns the value of a single-node list', () => {
    const singleList = new LinkedList();
    singleList.append(7);

    expect(singleList.kthFromEnd(0)).toBe(7);
  });

  it('returns null when k is invalid for a single-node list', () => {
    const singleList = new LinkedList();
    singleList.append(7);

    expect(singleList.kthFromEnd(1)).toBeNull();
  });

  it('returns null for an empty linked list', () => {
    const emptyList = new LinkedList();

    expect(emptyList.kthFromEnd(0)).toBeNull();
  });
});