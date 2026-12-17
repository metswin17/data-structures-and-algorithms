# Class 27 - Merge Sort

## Introduction

Merge Sort is a sorting algorithm that uses
a divide-and-conquer approach.

Unlike Insertion Sort, which inserts individual
values into a sorted portion of an array,
Merge Sort divides the array into smaller
arrays before combining them in sorted order.

## Problem Domain

Sort an array of numbers in ascending order
using the Merge Sort algorithm.

## How It Works

1. Divide the array into two halves.
2. Recursively divide each half.
3. Stop when each array contains one or zero elements.
4. Compare the first available values of each half.
5. Merge the values in ascending order.
6. Append any remaining values.
7. Repeat until the entire array is sorted.

## Visual Walkthrough

Each example demonstrates the division process
followed by the merging process.

The vertical bar separates individual subarrays.

### Sample 1 - Primary Array

Input: [8, 4, 23, 42, 16, 15]

#### Division

```text
Initial: [8, 4, 23, 42, 16, 15]

Level 1: [8, 4, 23] | [42, 16, 15]

Level 2: [8] | [4, 23] | [42] | [16, 15]

Level 3: [8] | [4] | [23] | [42] | [16] | [15]
```

#### Merging

```text
Merge 1: [4] + [23]
         [4, 23]

Merge 2: [8] + [4, 23]
         [4, 8, 23]

Merge 3: [16] + [15]
         [15, 16]

Merge 4: [42] + [15, 16]
         [15, 16, 42]

Merge 5: [4, 8, 23] + [15, 16, 42]
         [4, 8, 15, 16, 23, 42]
```

#### Final Merge - Step by Step

| Step | Selected Value | Sorted Output |
|---|---|---|
| 1 | 4 | [4] |
| 2 | 8 | [4, 8] |
| 3 | 15 | [4, 8, 15] |
| 4 | 16 | [4, 8, 15, 16] |
| 5 | 23 | [4, 8, 15, 16, 23] |
| 6 | 42 | [4, 8, 15, 16, 23, 42] |

Result: [4, 8, 15, 16, 23, 42]

### Sample 2 - Reverse-Sorted Array

Input: [20, 18, 12, 8, 5, -2]

#### Division

```text
Initial: [20, 18, 12, 8, 5, -2]

Level 1: [20, 18, 12] | [8, 5, -2]

Level 2: [20] | [18, 12] | [8] | [5, -2]

Level 3: [20] | [18] | [12] | [8] | [5] | [-2]
```

#### Merging

```text
Merge 1: [18] + [12]
         [12, 18]

Merge 2: [20] + [12, 18]
         [12, 18, 20]

Merge 3: [5] + [-2]
         [-2, 5]

Merge 4: [8] + [-2, 5]
         [-2, 5, 8]

Merge 5: [12, 18, 20] + [-2, 5, 8]
         [-2, 5, 8, 12, 18, 20]
```

#### Final Merge - Step by Step

| Step | Selected Value | Sorted Output |
|---|---|---|
| 1 | -2 | [-2] |
| 2 | 5 | [-2, 5] |
| 3 | 8 | [-2, 5, 8] |
| 4 | 12 | [-2, 5, 8, 12] |
| 5 | 18 | [-2, 5, 8, 12, 18] |
| 6 | 20 | [-2, 5, 8, 12, 18, 20] |

Result: [-2, 5, 8, 12, 18, 20]

Merge Sort maintains O(n log n) time complexity
even when the input is reverse-sorted.

### Sample 3 - Few Unique Values

Input: [5, 12, 7, 5, 5, 7]

#### Division

```text
Initial: [5, 12, 7, 5, 5, 7]

Level 1: [5, 12, 7] | [5, 5, 7]

Level 2: [5] | [12, 7] | [5] | [5, 7]

Level 3: [5] | [12] | [7] | [5] | [5] | [7]
```

#### Merging

```text
Merge 1: [12] + [7]
         [7, 12]

Merge 2: [5] + [7, 12]
         [5, 7, 12]

Merge 3: [5] + [7]
         [5, 7]

Merge 4: [5] + [5, 7]
         [5, 5, 7]

Merge 5: [5, 7, 12] + [5, 5, 7]
         [5, 5, 5, 7, 7, 12]
```

#### Final Merge - Step by Step

| Step | Selected Value | Sorted Output |
|---|---|---|
| 1 | 5 | [5] |
| 2 | 5 | [5, 5] |
| 3 | 5 | [5, 5, 5] |
| 4 | 7 | [5, 5, 5, 7] |
| 5 | 7 | [5, 5, 5, 7, 7] |
| 6 | 12 | [5, 5, 5, 7, 7, 12] |

Result: [5, 5, 5, 7, 7, 12]

When values are equal, the algorithm selects
the value from the left array first.

This preserves the original relative order
of equal values, making the sort stable.

### Sample 4 - Nearly-Sorted Array

Input: [2, 3, 5, 7, 13, 11]

#### Division

```text
Initial: [2, 3, 5, 7, 13, 11]

Level 1: [2, 3, 5] | [7, 13, 11]

Level 2: [2] | [3, 5] | [7] | [13, 11]

Level 3: [2] | [3] | [5] | [7] | [13] | [11]
```

#### Merging

```text
Merge 1: [3] + [5]
         [3, 5]

Merge 2: [2] + [3, 5]
         [2, 3, 5]

Merge 3: [13] + [11]
         [11, 13]

Merge 4: [7] + [11, 13]
         [7, 11, 13]

Merge 5: [2, 3, 5] + [7, 11, 13]
         [2, 3, 5, 7, 11, 13]
```

#### Final Merge - Step by Step

| Step | Selected Value | Sorted Output |
|---|---|---|
| 1 | 2 | [2] |
| 2 | 3 | [2, 3] |
| 3 | 5 | [2, 3, 5] |
| 4 | 7 | [2, 3, 5, 7] |
| 5 | 11 | [2, 3, 5, 7, 11] |
| 6 | 13 | [2, 3, 5, 7, 11, 13] |

Result: [2, 3, 5, 7, 11, 13]

Unlike Insertion Sort, this implementation
continues dividing and merging even when
the input is nearly sorted.

## Algorithm / Pseudocode

```text
MERGE SORT(array)

  IF array length > 1
    Set mid to floor(array length / 2)
    Set left to first half of array
    Set right to second half of array

    MERGE SORT(left)
    MERGE SORT(right)
    MERGE(left, right, array)

  Return array


MERGE(left, right, array)

  Set i, j and k to 0

  WHILE both halves contain remaining values
    IF left[i] <= right[j]
      Set array[k] to left[i]
      Increment i
    ELSE
      Set array[k] to right[j]
      Increment j

    Increment k

  WHILE left contains remaining values
    Copy next left value into array
    Increment i and k

  WHILE right contains remaining values
    Copy next right value into array
    Increment j and k
```

## Approach & Efficiency

Merge Sort recursively divides the input into
smaller arrays and merges them in sorted order.

Each level requires O(n) work, and there are
O(log n) levels of division.

| Scenario | Time Complexity |
|---|---|
| Best Case | O(n log n) |
| Average Case | O(n log n) |
| Worst Case | O(n log n) |

Auxiliary Space Complexity: O(n)

Recursive Call Stack: O(log n)

Although the implementation updates and returns
the original array, temporary arrays are required
during the division and merging process.

## Comparison with Insertion Sort

| Algorithm | Best Time | Average Time | Worst Time | Auxiliary Space |
|---|---|---|---|---|
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |

Insertion Sort can be more efficient for small
or nearly sorted arrays.

Merge Sort provides more consistent performance
as the input size increases.

## Solution

[JavaScript Implementation](./index.js)

[Unit Tests](./__tests__/merge.test.js)

## Testing

All 10 unit tests passed:

- Primary sample array.
- Reverse-sorted array.
- Duplicate values.
- Nearly-sorted array.
- Already sorted array.
- Empty array.
- Single element.
- Identical values.
- Negative numbers and zero.
- Sorting and returning the original array.

Code coverage:

- Statements: 100%
- Branches: 100%
- Functions: 100%
- Lines: 100%

## Conclusion

Merge Sort demonstrates how recursion and
divide-and-conquer can solve a larger problem
by breaking it into smaller, manageable problems.

The visual walkthroughs demonstrate how
individual values are combined into sorted
subarrays until the original array is sorted.

## Additional Notes

Used the standard recursive Merge Sort
algorithm because the referenced classroom
pseudocode images were unavailable.

All four sample arrays are documented with
visual division and merging walkthroughs.