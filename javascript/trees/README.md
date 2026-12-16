# Class 15 - Binary Tree and Binary Search Tree

## Summary
Implement a Binary Tree and Binary Search Tree
with depth-first traversals, insertion and searching.

## Description
Create a Node class, BinaryTree class and
BinarySearchTree subclass.

The BinaryTree supports pre-order, in-order
and post-order traversals.

The BinarySearchTree supports add and contains.

## Problem Domain
Store values in a tree structure, traverse nodes
in different orders and efficiently search for values.

## Test Cases
- Instantiate an empty tree.
- Instantiate a tree with a single root.
- Add left and right children.
- Return pre-order traversal.
- Return in-order traversal.
- Return post-order traversal.
- Find existing values.
- Return false for missing values.
- Traverse an empty tree.
- Search an empty tree.
- Handle duplicate values.

## Visualization

```text
             10
           /    \
          5      15
         / \    /  \
        3   7  12   20

Pre-order:
10, 5, 3, 7, 15, 12, 20

In-order:
3, 5, 7, 10, 12, 15, 20

Post-order:
3, 7, 5, 12, 20, 15, 10
```

## Algorithm / Pseudocode

```text
PRE-ORDER(node)
  IF node is empty, return
  Visit node
  Traverse left
  Traverse right

IN-ORDER(node)
  IF node is empty, return
  Traverse left
  Visit node
  Traverse right

POST-ORDER(node)
  IF node is empty, return
  Traverse left
  Traverse right
  Visit node

ADD(value)
  IF root is empty
    Create root
    Return

  Start at root
  WHILE current node exists
    IF value is less than current value
      Move left or insert if empty
    ELSE
      Move right or insert if empty

CONTAINS(value)
  Start at root
  WHILE current node exists
    IF value equals current value
      Return true
    IF value is less than current value
      Move left
    ELSE
      Move right

  Return false
```

## Verify
1. Add 10 as the root.
2. Add 5 to the left and 15 to the right.
3. Add 3, 7, 12 and 20.
4. Verify all three traversal orders.
5. Search for 7 and confirm true.
6. Search for 99 and confirm false.
7. Verify empty tree behavior.
8. Verify duplicate values are supported.

## Approach & Efficiency

Depth-first traversals:
- Time: O(n)
- Auxiliary space: O(h)
- Returned array: O(n)

Binary Search Tree add and contains:
- Time: O(h)
- Balanced tree: O(log n)
- Worst-case unbalanced tree: O(n)
- Auxiliary space: O(1)

Where n is the number of nodes and h is
the height of the tree.

Total tree storage: O(n).

## Implementation Decisions
- Duplicate values are inserted on the right.
- Empty traversals return empty arrays.
- Missing values return false.
- Numeric values are assumed for comparisons.

## Solution
[Implementation](./index.js)

[Unit Tests](./__tests__/trees.test.js)

## Testing
11 unit tests passed.

100% statement, branch, function and line coverage.