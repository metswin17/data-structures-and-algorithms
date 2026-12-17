'use strict';

const {
  normalizeWords,
  repeatedWord,
} = require('../index');

describe('Repeated Word', () => {
  test('finds the first repeated word', () => {
    expect(repeatedWord(
      'Once upon a time, there was a brave knight.'
    )).toBe('a');
  });

  test('finds repeated words regardless of capitalization', () => {
    expect(repeatedWord('Hello world HELLO'))
      .toBe('hello');
  });

  test('handles punctuation', () => {
    expect(repeatedWord('Hello, world! Hello.'))
      .toBe('hello');
  });

  test('returns the first duplicate encountered', () => {
    expect(repeatedWord('apple banana banana apple'))
      .toBe('banana');
  });

  test('returns null when no words repeat', () => {
    expect(repeatedWord('One two three'))
      .toBeNull();
  });

  test('handles an empty string', () => {
    expect(repeatedWord(''))
      .toBeNull();
  });

  test('handles a single word', () => {
    expect(repeatedWord('Hello'))
      .toBeNull();
  });

  test('handles consecutive repeated words', () => {
    expect(repeatedWord('hello hello world'))
      .toBe('hello');
  });
});

describe('Normalize Words', () => {
  test('converts words to lowercase', () => {
    expect(normalizeWords('HELLO World'))
      .toEqual(['hello', 'world']);
  });

  test('removes surrounding punctuation', () => {
    expect(normalizeWords('Hello, world!'))
      .toEqual(['hello', 'world']);
  });

  test('handles extra whitespace', () => {
    expect(normalizeWords('  one   two  '))
      .toEqual(['one', 'two']);
  });

  test('handles an empty string', () => {
    expect(normalizeWords(''))
      .toEqual([]);
  });

  test('handles punctuation without words', () => {
    expect(normalizeWords('!?.,'))
      .toEqual([]);
  });

  test('preserves contractions', () => {
    expect(normalizeWords("Don't stop"))
      .toEqual(["don't", 'stop']);
  });
});