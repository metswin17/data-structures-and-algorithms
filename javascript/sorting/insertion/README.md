# Class 26 - Insertion Sort

## Introduction

Insertion Sort is a sorting algorithm that builds
a sorted array one element at a time.

It works much like organizing playing cards in
your hand. Each new card is compared with the
cards already sorted and inserted into its
correct position.

## Problem Domain

Sort an array of numbers in ascending order
using the Insertion Sort algorithm.

## How It Works

1. Consider the first element already sorted.
2. Select the next element as the current value.
3. Compare it with elements to its left.
4. Shift larger elements one position to the right.
5. Insert the current value into its correct position.
6. Repeat until the entire array is sorted.

## Visual Walkthrough

The vertical bar separates the sorted portion
from the remaining unsorted portion.

### Sample 1 - Primary Array

Input: [8, 4, 23, 42, 16, 15]

```text
Initial: [8 | 4, 23, 42, 16, 15]
Pass 1:  [4, 8 | 23, 42, 16, 15]
Pass 2:  [4, 8, 23 | 42, 16, 15]
Pass 3:  [4, 8, 23, 42 | 16, 15]
Pass 4:  [4, 8, 16, 23, 42 | 15]
Pass 5:  [4, 8, 15, 16, 23, 42 |]
```

| Pass | Current Value | Explanation |
|---|---|---|
| 1 | 4 | Shift 8 and insert 4 |
| 2 | 23 | Already in correct position |
| 3 | 42 | Already in correct position |
| 4 | 16 | Shift 42 and 23 |
| 5 | 15 | Shift 42, 23 and 16 |

Result: [4, 8, 15, 16, 23, 42]

### Sample 2 - Reverse-Sorted Array

Input: [20, 18, 12, 8, 5, -2]

```text
Initial: [20 | 18, 12, 8, 5, -2]
Pass 1:  [18, 20 | 12, 8, 5, -2]
Pass 2:  [12, 18, 20 | 8, 5, -2]
Pass 3:  [8, 12, 18, 20 | 5, -2]
Pass 4:  [5, 8, 12, 18, 20 | -2]
Pass 5:  [-2, 5, 8, 12, 18, 20 |]
```

| Pass | Current Value | Shifts |
|---|---|---|
| 1 | 18 | 1 |
| 2 | 12 | 2 |
| 3 | 8 | 3 |
| 4 | 5 | 4 |
| 5 | -2 | 5 |

Result: [-2, 5, 8, 12, 18, 20]

This represents the worst-case scenario because
each new value must move past every previously
sorted value.

### Sample 3 - Few Unique Values

Input: [5, 12, 7, 5, 5, 7]

```text
Initial: [5 | 12, 7, 5, 5, 7]
Pass 1:  [5, 12 | 7, 5, 5, 7]
Pass 2:  [5, 7, 12 | 5, 5, 7]
Pass 3:  [5, 5, 7, 12 | 5, 7]
Pass 4:  [5, 5, 5, 7, 12 | 7]
Pass 5:  [5, 5, 5, 7, 7, 12 |]
```

| Pass | Current Value | Shifts |
|---|---|---|
| 1 | 12 | 0 |
| 2 | 7 | 1 |
| 3 | 5 | 2 |
| 4 | 5 | 2 |
| 5 | 7 | 1 |

Result: [5, 5, 5, 7, 7, 12]

Equal values are not shifted past one another,
making this implementation a stable sort.

### Sample 4 - Nearly-Sorted Array

Input: [2, 3, 5, 7, 13, 11]

```text
Initial: [2 | 3, 5, 7, 13, 11]
Pass 1:  [2, 3 | 5, 7, 13, 11]
Pass 2:  [2, 3, 5 | 7, 13, 11]
Pass 3:  [2, 3, 5, 7 | 13, 11]
Pass 4:  [2, 3, 5, 7, 13 | 11]
Pass 5:  [2, 3, 5, 7, 11, 13 |]
```

| Pass | Current Value | Shifts |
|---|---|---|
| 1 | 3 | 0 |
| 2 | 5 | 0 |
| 3 | 7 | 0 |
| 4 | 13 | 0 |
| 5 | 11 | 1 |

Result: [2, 3, 5, 7, 11, 13]

Insertion Sort performs efficiently on nearly
sorted arrays because fewer shifts are required.

## Algorithm / Pseudocode

```text
INSERTION SORT(array)

  FOR i from 1 to array length - 1
    Set temp to array[i]
    Set j to i - 1

    WHILE j >= 0 AND array[j] > temp
      Set array[j + 1] to array[j]
      Decrement j

    Set array[j + 1] to temp

  Return array
```

## Approach & Efficiency

Insertion Sort builds a sorted portion of the
array by shifting larger values to the right
and inserting each new value.

| Scenario | Time Complexity |
|---|---|
| Best Case | O(n) |
| Average Case | O(n²) |
| Worst Case | O(n²) |

Auxiliary Space Complexity: O(1)

The algorithm sorts the original array in place
without creating another array.

## Solution

[JavaScript Implementation](./index.js)

[Unit Tests](./__tests__/insertion.test.js)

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
- In-place sorting.

Code coverage:

- Statements: 100%
- Branches: 100%
- Functions: 100%
- Lines: 100%

## Conclusion

Insertion Sort is a straightforward algorithm
that works particularly well with small or
nearly sorted arrays.

Tracing each iteration demonstrates how the
sorted portion grows until every element is
in its correct position.

## Additional Notes

Used the standard in-place Insertion Sort
algorithm because the referenced classroom
pseudocode was not visible in the supplied
assignment instructions.

All four sample arrays are documented using
visual iteration walkthroughs.