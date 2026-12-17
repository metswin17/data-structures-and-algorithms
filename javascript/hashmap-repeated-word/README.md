# Class 31: Hashmap Repeated Word

## Challenge Summary

Find the first word to occur more than once in a string
using a hashmap.

## Feature Tasks

- Write a function named repeatedWord.
- Accept a string as an argument.
- Return the first repeated word.
- Utilize the single-responsibility principle.
- Write at least three test assertions for each function.

## Problem Domain

Given a string containing words, identify the first word
encountered for a second time while scanning from left
to right.

Use a hashmap to record previously encountered words.

Word comparisons are case-insensitive, and surrounding
punctuation is ignored.

Return null when no repeated word exists.

## Test Cases

| Input | Expected Output |
| --- | --- |
| Once upon a time, there was a brave knight. | a |
| Hello world HELLO | hello |
| Hello, world! Hello. | hello |
| apple banana banana apple | banana |
| One two three | null |
| Empty string | null |
| Hello | null |
| hello hello world | hello |

## Visualization

Input:

```text
Once upon a time, there was a brave knight.
```

Normalized words:

```text
[once, upon, a, time, there, was, a, brave, knight]
```

Hashmap progression:

| Step | Word | Previously Seen? | Action |
| --- | --- | --- | --- |
| 1 | once | No | Store once |
| 2 | upon | No | Store upon |
| 3 | a | No | Store a |
| 4 | time | No | Store time |
| 5 | there | No | Store there |
| 6 | was | No | Store was |
| 7 | a | Yes | Return a |

```text
Hashmap:
{
    once: true,
    upon: true,
    a: true,
    time: true,
    there: true,
    was: true
}

First repeated word: a
```

The algorithm stops when the first duplicate is found.

## Algorithm / Pseudocode

```text
FUNCTION normalizeWords(text)
    CONVERT text to lowercase
    EXTRACT words while ignoring surrounding punctuation
    RETURN array of words

FUNCTION repeatedWord(text)
    words = normalizeWords(text)
    CREATE empty hashmap called seen

    FOR each word in words
        IF seen contains word
            RETURN word

        STORE word in seen

    RETURN null
```

## Verify

Input:

```text
apple banana banana apple
```

1. Normalize the input into individual words.
2. Check apple against the empty hashmap.
3. Store apple because it has not been seen.
4. Check banana against the hashmap.
5. Store banana because it has not been seen.
6. Check the second occurrence of banana.
7. Banana already exists in the hashmap.
8. Return banana immediately.

Expected output:

```text
banana
```

This confirms that the algorithm returns the first
duplicate encountered, rather than the first word
that eventually repeats.

## Approach and Efficiency

The implementation uses two independent functions.

### normalizeWords

Responsible for converting text to lowercase and
extracting individual words.

### repeatedWord

Responsible for tracking previously encountered words
using JavaScript's Map data structure.

This separation follows the single-responsibility
principle and allows both functions to be tested
independently.

## Big O

Let n represent the number of characters in the input.

### Time Complexity: O(n)

Normalizing the input requires processing its characters.

The resulting words are scanned once, with hashmap
lookups and insertions assumed to take constant time
on average.

### Space Complexity: O(n)

The normalized word array and hashmap require additional
storage proportional to the input size.

## Testing

### Repeated Word

- Finds the first repeated word.
- Handles capitalization.
- Handles punctuation.
- Returns the first duplicate encountered.
- Handles strings without repeated words.
- Handles empty strings.
- Handles single words.
- Handles consecutive repeated words.

### Normalize Words

- Converts words to lowercase.
- Removes surrounding punctuation.
- Handles extra whitespace.
- Handles empty strings.
- Handles punctuation without words.
- Preserves contractions.

### Test Results

- Test Suites: 1 passed
- Tests: 14 passed
- Statement Coverage: 100%
- Branch Coverage: 100%
- Function Coverage: 100%
- Line Coverage: 100%

### Run Tests

From the javascript directory:

```bash
npm test -- --runInBand hashmap-repeated-word
```

## Solution

- [Implementation](index.js)
- [Unit Tests](__tests__/repeated-word.test.js)

## Assignment Notes

The implementation assumes English words and supports
ASCII letters, digits, and straight-apostrophe contractions.

Case-insensitive comparisons, punctuation handling,
and returning null when no duplicate exists are
implementation decisions for unspecified edge cases.

The linked classroom image could not be verified.
A text-based whiteboard visualization is included
in this README.

The optional word-count and most-frequently-used-word
stretch goals were not implemented.