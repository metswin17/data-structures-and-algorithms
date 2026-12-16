'use strict';

const validateBrackets = require('../stack-queue-brackets');

describe('Multi-Bracket Validation', () => {
  test('validates matching round brackets', () => {
    expect(validateBrackets('()')).toBe(true);
  });

  test('validates multiple bracket types', () => {
    expect(validateBrackets('{}[]()')).toBe(true);
  });

  test('validates nested brackets', () => {
    expect(validateBrackets('([{}])')).toBe(true);
  });

  test('rejects incorrectly ordered brackets', () => {
    expect(validateBrackets('([)]')).toBe(false);
  });

  test('rejects unmatched opening brackets', () => {
    expect(validateBrackets('(((')).toBe(false);
  });

  test('rejects unmatched closing brackets', () => {
    expect(validateBrackets(']')).toBe(false);
  });

  test('validates an empty string', () => {
    expect(validateBrackets('')).toBe(true);
  });

  test('ignores non-bracket characters', () => {
    expect(validateBrackets('hello(world)')).toBe(true);
  });
});