# Class 13 - Multi-Bracket Validation

## Summary
Validate balanced brackets using a LIFO stack.

## Description
Create a function called validateBrackets that accepts
a string and returns a boolean.

## Problem Domain
Determine whether round, square and curly brackets
are balanced and correctly ordered.

## Test Cases
- "()" returns true
- "([{}])" returns true
- "([)]" returns false
- "(((" returns false
- Empty string returns true

## Visualization

```text
Input: ([{}])

Character    Stack
    (        (
    [        ( [
    {        ( [ {
    }        ( [
    ]        (
    )        Empty

Result: true
```

## Algorithm
1. Initialize an empty stack.
2. Push opening brackets onto the stack.
3. Match closing brackets against the stack's top.
4. Return false for mismatched brackets.
5. Return true if the stack is empty at the end.

## Pseudocode

```text
Initialize empty stack

FOR each character
  IF opening bracket
    Push onto stack
  ELSE IF closing bracket
    Pop from stack
    IF brackets do not match
      RETURN false

RETURN stack is empty
```

## Verify
Input: "([])"
- Push (
- Push [
- Match and remove [
- Match and remove (
- Stack is empty
- Return true

## Approach & Efficiency
- Time: O(n)
- Space: O(n)

## Solution
[Implementation](./stack-queue-brackets.js)

[Unit Tests](./__tests__/stack-queue-brackets.test.js)

## Testing
8 tests passed with 100% code coverage.