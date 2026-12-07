# Code Challenge 06 - Linked List Insertions

## Summary

Extend the existing singly linked list implementation from
Code Challenge 05 by adding three new insertion methods:
append, insertBefore, and insertAfter.

## Description

### Problem Domain

Implement three methods that allow new nodes to be added
to specific locations within a singly linked list while
preserving the existing structure and functionality.

### Feature Tasks

- `append(newValue)` - Adds a new node to the end of the list.
- `insertBefore(value, newValue)` - Adds a new node before
  the first node containing the specified value.
- `insertAfter(value, newValue)` - Adds a new node after
  the first node containing the specified value.

If the target value does not exist, insertBefore and
insertAfter throw an error without modifying the list.

## Test Cases

Each example begins with an independent linked list.

| Method | Input List | Arguments | Expected Output |
| --- | --- | --- | --- |
| append | 1, 3, 2 | 5 | 1, 3, 2, 5 |
| append | 1, 3, 2 | 5 then 7 | 1, 3, 2, 5, 7 |
| insertBefore | 1, 3, 2 | 3, 5 | 1, 5, 3, 2 |
| insertBefore | 1, 3, 2 | 1, 5 | 5, 1, 3, 2 |
| insertAfter | 1, 3, 2 | 3, 5 | 1, 3, 5, 2 |
| insertAfter | 1, 3, 2 | 2, 5 | 1, 3, 2, 5 |
| append | Empty | 5 | 5 |
| insertBefore | 1, 2, 2 | 2, 5 | 1, 5, 2, 2 |
| insertAfter | 1, 2, 2 | 2, 5 | 1, 2, 5, 2 |
| insertBefore | 1, 3, 2 | 100, 5 | Error |
| insertAfter | 1, 3, 2 | 100, 5 | Error |

## Whiteboard Process

The whiteboard demonstrates the visualization, algorithm,
pseudocode, verification, and Big O analysis for all three
insertion methods.

![Linked List Insertions Whiteboard](./assets/whiteboard.png)

## Approach & Efficiency

### Append

1. Create a new node.
2. If the list is empty, assign the new node as the head.
3. Otherwise, traverse the list until the last node is reached.
4. Set the last node's next pointer to the new node.

### Insert Before

1. Check whether the list is empty.
2. If the head contains the target value, use the existing
   insert method to add the new node at the beginning.
3. Otherwise, traverse the list while examining the next node.
4. When the target is found, create a new node.
5. Connect the new node to the target node.
6. Connect the previous node to the new node.
7. Throw an error if the target value is not found.

### Insert After

1. Begin traversal at the head.
2. Search for the first node containing the target value.
3. Create a new node when the target is found.
4. Connect the new node to the target node's next node.
5. Connect the target node to the new node.
6. Throw an error if the target value is not found.

### Big O

| Method | Worst-Case Time | Auxiliary Space |
| --- | --- | --- |
| append | O(n) | O(1) |
| insertBefore | O(n) | O(1) |
| insertAfter | O(n) | O(1) |

Time complexity is O(n) because each method may need to
traverse the entire linked list.

Space complexity is O(1) because each method uses a constant
amount of additional memory regardless of the list size.

## Solution

### Example Usage

```javascript
const LinkedList = require('../linked-list');

const list = new LinkedList();

list.append(1);
list.append(3);
list.append(2);

list.append(5);
list.insertBefore(3, 7);
list.insertAfter(2, 9);

console.log(list.toString());
```

Expected output:

```text
{ 1 } -> { 7 } -> { 3 } -> { 2 } -> { 9 } -> { 5 } -> NULL
```

## Testing

Jest was used to verify the original linked list
functionality and all three new insertion methods.

### Happy Path

- Successfully append a single node.
- Successfully append multiple nodes.
- Insert a node before a middle node.
- Insert a node before the first node.
- Insert a node after a middle node.
- Insert a node after the last node.

### Expected Failure

- Throw an error when insertBefore cannot find the target.
- Throw an error when insertAfter cannot find the target.
- Verify that the original list remains unchanged after
  an unsuccessful insertion.

### Edge Cases

- Append a node to an empty list.
- Attempt to insert before a node in an empty list.
- Attempt to insert after a node in an empty list.
- Insert before only the first matching duplicate value.
- Insert after only the first matching duplicate value.
- Insert before the only node in a list.
- Insert after the only node in a list.

### Test Results

| Category | Tests Passed |
| --- | --- |
| Original Class 05 Tests | 6/6 |
| Required Class 06 Tests | 6/6 |
| Expected Failure Tests | 2/2 |
| Empty List Edge Cases | 3/3 |
| Duplicate Value Edge Cases | 2/2 |
| Single Node Edge Cases | 2/2 |
| **Total** | **21/21** |

### Code Coverage

| Coverage Category | Percentage |
| --- | --- |
| Statements | 100% |
| Branches | 100% |
| Functions | 100% |
| Lines | 100% |

Coverage was measured against the linked list implementation
in `linked-list/index.js`.

### Regression Testing

The complete JavaScript Jest test suite was executed to
verify that the new methods did not introduce failures
in previously implemented challenges.

- Test suites passed: 16/16
- Tests passed: 129
- Tests skipped: 33
- Tests failed: 0

### Running Tests

From the javascript directory:

```bash
npx jest linked-list/__tests__/linked-list.test.js --runInBand
```

To verify code coverage:

```bash
npx jest linked-list/__tests__/linked-list.test.js --runInBand --coverage --collectCoverageFrom=linked-list/index.js
```

To run the complete regression test suite:

```bash
npx jest --runInBand
```

## Link to Code

- [Linked List Implementation](../linked-list/index.js)
- [Unit Tests](../linked-list/__tests__/linked-list.test.js)
- [Original Class 05 README](../linked-list/README.md)