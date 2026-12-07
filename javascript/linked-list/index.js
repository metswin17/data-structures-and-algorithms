'use strict';

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {

  constructor() {
    this.head = null;
  }

  insert(value) {
    const newNode = new Node(value);
  
    newNode.next = this.head;
    this.head = newNode;

  }

  append(newValue) {
    const newNode = new Node(newValue);

    if (this.head === null) {
      this.head = newNode;
      return;
    }

    let current = this.head;

    while (current.next !== null) {
      current = current.next;
    }

    current.next = newNode;
  }

  insertBefore(value, newValue) {
    if (this.head === null) {
      throw new Error('Target value not found');
    }

    if (this.head.value === value) {
      this.insert(newValue);
      return;
    }

    let current = this.head;

    while (current.next !== null) {
      if (current.next.value === value) {
        const newNode = new Node(newValue);

        newNode.next = current.next;
        current.next = newNode;
        return;
      }

      current = current.next;
    }

    throw new Error('Target value not found');
  }

  insertAfter(value, newValue) {
    let current = this.head;

    while (current !== null) {
      if (current.value === value) {
        const newNode = new Node(newValue);

        newNode.next = current.next;
        current.next = newNode;
        return;
      }

      current = current.next;
    }

    throw new Error('Target value not found');
  }

  countNodes() {
    let current = this.head;
    let count = 0;

    while (current !== null) {
      count++;
      current = current.next;
    }

    return count;
  }

  kthFromEnd(k) {
    if (!Number.isInteger(k) || k < 0) {
      return null;
    }

    const length = this.countNodes();

    if (k >= length) {
      return null;
    }

    const targetIndex = length - 1 - k;
    let current = this.head;

    for (let i = 0; i < targetIndex; i++) {
      current = current.next;
    }

    return current.value;
  }

  includes(value) {
    let current = this.head;
  
    while (current !== null) {
      if (current.value === value) {
        return true;
      }
  
      current = current.next;
    }
  
    return false;
  }

  toString() {
    let current = this.head;
    let result = '';
  
    while (current !== null) {
      result += `{ ${current.value} } -> `;
      current = current.next;
    }
  
    return `${result}NULL`;
  }

}

module.exports = LinkedList;