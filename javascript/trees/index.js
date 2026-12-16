'use strict';

class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinaryTree {
  constructor(root = null) {
    this.root = root;
  }

  findMaximumValue() {
    if (this.root === null) {
      return null;
    }

    let max = this.root.value;

    const traverse = (node) => {
      if (node === null) {
        return;
      }

      if (node.value > max) {
        max = node.value;
      }

      traverse(node.left);
      traverse(node.right);
    };

    traverse(this.root);
    return max;
  }

  preOrder() {
    const results = [];

    const traverse = (node) => {
      if (!node) return;

      results.push(node.value);
      traverse(node.left);
      traverse(node.right);
    };

    traverse(this.root);
    return results;
  }

  inOrder() {
    const results = [];

    const traverse = (node) => {
      if (!node) return;

      traverse(node.left);
      results.push(node.value);
      traverse(node.right);
    };

    traverse(this.root);
    return results;
  }

  postOrder() {
    const results = [];

    const traverse = (node) => {
      if (!node) return;

      traverse(node.left);
      traverse(node.right);
      results.push(node.value);
    };

    traverse(this.root);
    return results;
  }
}

class BinarySearchTree extends BinaryTree {
  add(value) {
    const newNode = new Node(value);

    if (!this.root) {
      this.root = newNode;
      return;
    }

    let current = this.root;

    while (current) {
      if (value < current.value) {
        if (!current.left) {
          current.left = newNode;
          return;
        }

        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          return;
        }

        current = current.right;
      }
    }
  }

  contains(value) {
    let current = this.root;

    while (current) {
      if (value === current.value) {
        return true;
      }

      if (value < current.value) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return false;
  }
}

module.exports = { Node, BinaryTree, BinarySearchTree };