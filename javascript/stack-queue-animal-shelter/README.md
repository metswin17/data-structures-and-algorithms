# Class 12 - FIFO Animal Shelter

## Summary
Create an animal shelter that holds dogs and cats
using FIFO queues.

## Problem Domain
Return the oldest animal of the requested species.
Return null for invalid preferences or empty queues.

## Test Cases
- Dequeue dog: Max
- Dequeue cat: Luna
- Invalid preference: null
- Empty queue: null

## Visualization

```text
Dogs: OUT <- [Max, Buddy] <- IN
Cats: OUT <- [Luna, Bella] <- IN
```

## Algorithm
Add animals to their species queue.
Remove the first animal from the requested queue.

## Pseudocode

```text
ENQUEUE(animal)
  Validate animal
  Add to species queue

DEQUEUE(pref)
  If preference invalid, return null
  If queue empty, return null
  Remove and return first animal
```

## Verify
- Dogs: [Max, Buddy]
- Cats: [Luna, Bella]
- Dequeue dog returns Max.
- Dequeue cat returns Luna.
- Dequeue bird returns null.

## Approach & Efficiency
- Enqueue: O(1) amortized time
- Dequeue: O(n) time
- Space: O(n)

## Solution
[Implementation](./animal-shelter.js)

[Unit Tests](./__tests__/animal-shelter.test.js)

## Testing
7 tests passed with 100% code coverage.