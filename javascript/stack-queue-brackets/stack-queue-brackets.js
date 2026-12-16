'use strict';

function validateBrackets(str) {
  const stack = [];

  const pairs = {
    ')': '(',
    ']': '[',
    '}': '{',
  };

  for (const char of str) {
    if (char === '(' || char === '[' || char === '{') {
      stack.push(char);
    } else if (char === ')' || char === ']' || char === '}') {
      if (stack.pop() !== pairs[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

module.exports = validateBrackets;