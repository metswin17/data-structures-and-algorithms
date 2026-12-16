# Class 11 - PseudoQueue

## Summary
Implement a FIFO queue using two LIFO stacks.

## Description
Create a PseudoQueue class with enqueue and dequeue
methods using our existing Stack implementation.

## Problem Domain
Use two stacks to create FIFO queue behavior
without using an existing Queue class.

## Test Cases
- Enqueue A, B, C: dequeue returns A, B, C.
- Empty queue: throws an error.
- Single value: returns that value.
- Alternating enqueue and dequeue: preserves FIFO.

## Visualization

```text
Enqueue A, B, C

Input Stack       Output Stack
    C (top)          Empty
    B
    A

Transfer values:

Input Stack       Output Stack
    Empty            A (top)
                     B
                     C

Dequeue returns A, then B, then C.
```

## Algorithm
1. Initialize two Stack instances and size counters.
2. Push new values onto the input stack.
3. When the output stack is empty, transfer all
   input values to the output stack.
4. Pop and return the output stack's top value.
5. Throw an error if both stacks are empty.

## Pseudocode

```text
ENQUEUE(value)
  Push value onto input stack
  Increment input size

DEQUEUE()
  IF output stack is empty
    WHILE input stack is not empty
      Transfer input pop to output push
      Update size counters

  IF output stack is empty
    Throw error

  Decrement output size
  Return output pop
```

## Verify
- Enqueue A, B, C.
- Transfer C, B, A to output stack.
- Dequeue returns A.
- Next dequeue returns B.
- Next dequeue returns C.
- Empty dequeue throws an error.

## Approach & Efficiency
- Enqueue: O(1) time
- Dequeue: O(n) worst-case time
- Dequeue: O(1) amortized time
- Space: O(n)

Each value is transferred between stacks only once.

## Solution
[Implementation](./stack-queue-pseudo.js)

[Unit Tests](./__tests__/stack-queue-pseudo.test.js)

[Existing Stack](../stack-and-queue/index.js)

## Testing
6 tests passed with 100% coverage for PseudoQueue.