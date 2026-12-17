# Class 18 - FizzBuzz Tree

## Summary
Create a new k-ary tree by applying FizzBuzz
to every node in the original tree.

## Description
Write a function called fizzBuzzTree(tree).

- Arguments: k-ary tree.
- Returns: a new k-ary tree.
- Divisible by 3 and 5: FizzBuzz.
- Divisible by 3: Fizz.
- Divisible by 5: Buzz.
- Otherwise: convert the number to a string.
- Preserve the original tree and its structure.

## Problem Domain
Traverse a k-ary tree and transform each node
without modifying the original tree.

## Test Cases

| Input | Expected Output |
|---|---|
| 15 | FizzBuzz |
| 3 | Fizz |
| 5 | Buzz |
| 7 | "7" |
| 0 | FizzBuzz |
| -3 | Fizz |
| Empty tree | New empty tree |
| Null tree | New empty tree |

Additional tests verify deeper tree structure,
single nodes and original tree preservation.

## Visualization

Original tree:

```text
          15
       /   |   \
      3    5    7
```

New tree:

```text
        FizzBuzz
       /    |    \
    Fizz   Buzz   "7"
```

The original tree remains unchanged.

## Algorithm / Pseudocode

```text
FIZZ BUZZ TREE(tree)
  Create a new empty tree

  IF tree or root is empty
    Return new tree

  CLONE NODE(node)
    IF value is divisible by 15
      Set new value to FizzBuzz
    ELSE IF value is divisible by 3
      Set new value to Fizz
    ELSE IF value is divisible by 5
      Set new value to Buzz
    ELSE
      Convert value to string

    Create a new node with the new value

    FOR each child
      Clone child recursively
      Append cloned child to new node

    Return new node

  Set new tree root to cloned original root
  Return new tree
```

## Verify

1. Visit root value 15 and create FizzBuzz.
2. Visit child value 3 and create Fizz.
3. Visit child value 5 and create Buzz.
4. Visit child value 7 and create string "7".
5. Preserve the original child order.
6. Return the newly created tree.
7. Verify the original tree remains unchanged.

## Approach & Efficiency
Use recursive depth-first traversal to create
a new node for every original node.

Check divisibility by 15 first to correctly
handle values divisible by both 3 and 5.

- Time Complexity: O(n)
- Auxiliary Space Complexity: O(h)
- Worst-case Auxiliary Space Complexity: O(n)
- Output Space Complexity: O(n)

Where n is the number of nodes and h is
the height of the tree.

## Solution

[JavaScript Implementation](./index.js)

[Unit Tests](./__tests__/tree-fizz-buzz.test.js)

## Testing

- All 7 unit tests passed.
- 100% statement coverage.
- 100% branch coverage.
- 100% function coverage.
- 100% line coverage.

## Additional Notes

Created KaryNode and KaryTree classes using
a children array to support multiple children.

Returning a new empty tree for empty or null
input is an implementation decision because
these cases were not specified.

The original tree is not modified.