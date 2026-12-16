# Class 16 - Tree Maximum Value

## Summary
Find the maximum numeric value stored in a binary tree.

## Description
Extend the existing BinaryTree class with a method
called findMaximumValue().

- Takes no arguments.
- Searches the entire binary tree.
- Returns the largest numeric value.
- Returns null if the tree is empty.

## Problem Domain
Find the largest value in a binary tree without
assuming the tree is a binary search tree.

## Test Cases
- Standard binary tree: returns 30.
- Empty tree: returns null.
- All negative values: returns -5.
- Maximum value deeper in the tree: returns 99.

## Visualization

```text
         10
        /  \
       5    20
      /
     30

Visit order: 10, 5, 30, 20

Maximum = 30
```

## Algorithm / Pseudocode

```text
FIND MAXIMUM VALUE
  IF root is empty
    Return null

  Set max to root value

  TRAVERSE(node)
    IF node is empty
      Return

    IF node value is greater than max
      Update max

    Traverse left child
    Traverse right child

  Traverse root
  Return max
```

## Verify
1. Initialize max to 10.
2. Visit 5: max remains 10.
3. Visit 30: update max to 30.
4. Visit 20: max remains 30.
5. Return 30.
6. Verify negative values and empty tree behavior.

## Approach & Efficiency
Use recursive depth-first traversal to visit
every node and track the largest value.

- Time Complexity: O(n)
- Auxiliary Space Complexity: O(h)
- Worst-case Space Complexity: O(n)

Where n is the number of nodes and h is
the height of the tree.

## Solution
[BinaryTree Implementation](../trees/index.js)

[Unit Tests](./__tests__/tree-max.test.js)

## Testing
- Class 16: 4 tests passed.
- Class 15: 11 tests passed.
- Combined: 15 tests passed.
- 100% statement, branch, function and line coverage.

## Additional Notes
Recovered the previously preserved algorithm and
tests, then integrated the method into the existing
Class 15 BinaryTree implementation.

Returning null for an empty tree is an implementation
decision because empty-tree behavior was not specified.