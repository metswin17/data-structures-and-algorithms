# Class 17 - Breadth-first Traversal

## Summary
Traverse a binary tree level by level using a queue.

## Description
Write a function called breadthFirst(tree).

- Arguments: tree.
- Returns: an array of values in traversal order.
- Visits each level from left to right.
- Returns an empty array for an empty or null tree.

## Problem Domain
Traverse a binary tree using a breadth-first approach
rather than a depth-first approach.

## Test Cases
- Standard tree: [10, 5, 15, 3, 7, 12, 20].
- Empty tree: [].
- Single root: [42].
- Unbalanced tree: [10, 20, 15].
- Null tree: [].

## Visualization

```text
          10
         /  \
        5    15
       / \   / \
      3   7 12  20

Level 1: 10
Level 2: 5, 15
Level 3: 3, 7, 12, 20

Result: [10, 5, 15, 3, 7, 12, 20]
```

## Algorithm / Pseudocode

```text
BREADTH FIRST(tree)
  Create an empty results array

  IF tree or root is empty
    Return results

  Create an empty queue
  Enqueue root

  WHILE queue is not empty
    Dequeue current node
    Append current value to results

    IF left child exists
      Enqueue left child

    IF right child exists
      Enqueue right child

  Return results
```

## Verify

| Current Node | Queue After Processing | Results |
|---|---|---|
| 10 | 5, 15 | 10 |
| 5 | 15, 3, 7 | 10, 5 |
| 15 | 3, 7, 12, 20 | 10, 5, 15 |
| 3 | 7, 12, 20 | 10, 5, 15, 3 |
| 7 | 12, 20 | 10, 5, 15, 3, 7 |
| 12 | 20 | 10, 5, 15, 3, 7, 12 |
| 20 | Empty | 10, 5, 15, 3, 7, 12, 20 |

The queue is empty, so return the results array.

## Approach & Efficiency
Use the existing Queue implementation to process
nodes in First In, First Out (FIFO) order.

- Time Complexity: O(n)
- Auxiliary Space Complexity: O(w)
- Worst-case Auxiliary Space Complexity: O(n)
- Output Space Complexity: O(n)

Where n is the number of nodes and w is the
maximum width of the tree.

Each node is visited once.

## Solution
[Breadth-first Implementation](./index.js)

[Unit Tests](./__tests__/tree-breadth-first.test.js)

[Existing Queue Implementation](../stack-and-queue/index.js)

[Existing BinaryTree Implementation](../trees/index.js)

## Testing
- 5 unit tests passed.
- 100% statement, branch, function and line coverage
  for the breadth-first implementation.

## Additional Notes
Reused the existing Class 10 Queue and Class 15
BinaryTree implementations without duplicating classes.

Returning an empty array for an empty or null tree
is an implementation decision because these cases
were not specified.