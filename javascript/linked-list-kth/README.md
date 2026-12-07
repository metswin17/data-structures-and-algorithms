# Challenge 07 - Linked List Kth From End

## 1. Problem Domain

Write a method called kthFromEnd(k) that accepts an
integer k and returns the value of the node located
k positions from the end of a singly linked list.

The tail is considered position zero.

Return null if k is invalid, outside the list's
range, or the linked list is empty.

## 2. Test Cases

| Linked List | k | Expected |
|---|---:|---|
| 1 -> 3 -> 8 -> 2 -> 5 | 2 | 8 |
| 1 -> 3 -> 8 -> 2 -> 5 | 0 | 5 |
| 1 -> 3 -> 8 -> 2 -> 5 | 4 | 1 |
| 1 -> 3 -> 8 -> 2 -> 5 | 6 | null |
| 1 -> 3 -> 8 -> 2 -> 5 | 5 | null |
| 1 -> 3 -> 8 -> 2 -> 5 | -1 | null |
| 1 -> 3 -> 8 -> 2 -> 5 | 1.5 | null |
| 7 | 0 | 7 |
| 7 | 1 | null |
| Empty | 0 | null |

## 3. Visualization

```text
HEAD                       TAIL
  1 -> 3 -> 8 -> 2 -> 5 -> NULL
  4    3    2    1    0

k = 2
Return: 8
```

### Whiteboard

![Class 07 Whiteboard](./assets/whiteboard.png)

[View Full Whiteboard](./assets/whiteboard.png)

## 4. Algorithm

1. Validate that k is a non-negative integer.
2. Count the nodes in the linked list.
3. Return null if k is greater than or equal to
   the length of the list.
4. Calculate the target index using length - 1 - k.
5. Traverse from the head to the target index.
6. Return the value of the target node.

## 5. Pseudocode

```text
METHOD countNodes()
    current = head
    count = 0

    WHILE current is not null
        increment count
        current = current.next

    RETURN count

METHOD kthFromEnd(k)
    IF k is not an integer OR k is negative
        RETURN null

    length = countNodes()

    IF k >= length
        RETURN null

    targetIndex = length - 1 - k
    current = head

    FOR i = 0 TO targetIndex - 1
        current = current.next

    RETURN current.value
```

## 6. Verify

Given: 1 -> 3 -> 8 -> 2 -> 5

k = 2

1. Count the nodes: length = 5.
2. Validate k: 2 is a valid integer within range.
3. Calculate targetIndex = 5 - 1 - 2 = 2.
4. Start at the head: current = 1.
5. Move to the next node: current = 3.
6. Move to the next node: current = 8.
7. Return 8.

Expected: 8

Actual: 8

Result: PASS

## 7. Big O

- Time Complexity: O(n)
  - Count the nodes and traverse to the target node.
  - Two sequential traversals remain O(n).

- Space Complexity: O(1)
  - Only a fixed number of variables are used.
  - No additional data structures are required.

## Implementation

[Linked List Source Code](../linked-list/index.js)

[Unit Tests](../linked-list/__tests__/linked-list.test.js)

## Testing Results

- Class 07 tests: 10 passed.
- Combined linked list tests: 31 passed.
- Statement coverage: 100%.
- Branch coverage: 100%.
- Function coverage: 100%.
- Line coverage: 100%.

### Full Regression Testing

- Test suites: 16 passed.
- Tests: 139 passed.
- Previously skipped tests: 33.
- Failed tests: 0.

All required test cases passed successfully.