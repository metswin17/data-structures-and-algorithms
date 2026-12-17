# Class 28: Sorting Comparisons

## Challenge Summary

Sort an array of Movie objects using JavaScript's built-in
sort method and custom comparator functions.

Each Movie object contains:

- title: string
- year: number
- genres: array of strings

## Feature Tasks

- Sort movies by most recent release year first.
- Sort movies alphabetically by title.
- Ignore leading A, An, and The when comparing titles.
- Preserve original movie titles and data.
- Test comparator functions directly.

## Problem Domain

Complex objects cannot be sorted meaningfully without
determining which properties should control their order.

Comparator functions allow us to compare movie objects
using their release years or normalized titles.

## Test Cases

| Test | Expected Result |
| --- | --- |
| Sort by year | Most recent first |
| Sort by title | Alphabetical order |
| Leading articles | Ignored during comparison |
| Equal years | Comparator returns zero |
| Equivalent titles | Comparator returns zero |
| Empty array | Empty array |
| Single movie | Same movie |
| Original array | Remains unchanged |

## Visualization

### Original Movie Order

| Movie | Year |
| --- | --- |
| The Shawshank Redemption | 1994 |
| The Dark Knight | 2008 |
| An Education | 2009 |
| A Quiet Place | 2018 |
| Inception | 2010 |
| The Avengers | 2012 |

### Sort by Year

```text
A Quiet Place              2018
The Avengers               2012
Inception                  2010
An Education               2009
The Dark Knight            2008
The Shawshank Redemption   1994
```

### Sort by Title

| Original Title | Comparison Title |
| --- | --- |
| The Avengers | Avengers |
| The Dark Knight | Dark Knight |
| An Education | Education |
| Inception | Inception |
| A Quiet Place | Quiet Place |
| The Shawshank Redemption | Shawshank Redemption |

The original titles remain unchanged.

## Comparator Return Values

| Return Value | Meaning |
| --- | --- |
| Negative | First item comes before second |
| Zero | Items are equivalent |
| Positive | First item comes after second |

## Algorithm / Pseudocode

### Sort by Year

```text
FUNCTION compareYear(a, b)
    RETURN b.year - a.year

FUNCTION sortByYear(movies)
    CREATE shallow copy of movies
    SORT copy using compareYear
    RETURN sorted copy
```

### Sort by Title

```text
FUNCTION removeLeadingArticle(title)
    REMOVE leading A, An, or The followed by whitespace
    RETURN comparison title

FUNCTION compareTitle(a, b)
    NORMALIZE title of a
    NORMALIZE title of b
    COMPARE normalized titles alphabetically
    RETURN comparison result

FUNCTION sortByTitle(movies)
    CREATE shallow copy of movies
    SORT copy using compareTitle
    RETURN sorted copy
```

## Verify

### Year Comparison

Compare A Quiet Place (2018) with Inception (2010).

```text
2010 - 2018 = -8
```

The negative result places A Quiet Place before Inception.

### Title Comparison

Compare The Avengers with A Quiet Place.

```text
The Avengers -> Avengers
A Quiet Place -> Quiet Place

Avengers comes before Quiet Place.
```

The comparator returns a negative value.

### Equivalent Titles

```text
The Avengers -> Avengers
Avengers     -> Avengers
```

The comparator returns zero.

## Approach and Efficiency

JavaScript's built-in sort method receives a comparator
callback to determine the ordering of movie objects.

The year comparator subtracts the first movie's year
from the second movie's year to produce descending order.

The title comparator removes leading articles using a
regular expression and compares the resulting strings
using localeCompare.

A shallow copy prevents the original array from being
reordered.

### Big O

Assuming bounded title lengths and a typical efficient
JavaScript sorting implementation:

- Time Complexity: O(n log n)
- Space Complexity: O(n) for the copied array

The exact sorting complexity depends on the JavaScript
engine. Title comparison also depends on string length.

## Testing

The test suite includes:

- 5 movie sorting tests
- 3 year comparator tests
- 3 title comparator tests
- 7 leading article removal tests

### Results

- Test Suites: 1 passed
- Tests: 18 passed
- Statement Coverage: 100%
- Branch Coverage: 100%
- Function Coverage: 100%
- Line Coverage: 100%

### Run Tests

From the javascript directory:

```bash
npm test -- --runInBand sorting/comparisons
```

## Solution

- [Implementation](index.js)
- [Movie Dataset](movies.js)
- [Unit Tests](__tests__/comparisons.test.js)

## Assignment Notes

The original classroom movie dataset and starter tests
were not located in the available repositories.

The linked classroom images could not be verified.

A replacement movie dataset and independent unit tests
were created based on the written assignment requirements.
Both sorting functions and their individual comparators
are tested directly.