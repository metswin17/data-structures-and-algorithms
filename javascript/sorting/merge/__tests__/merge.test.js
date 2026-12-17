'use strict';

const mergeSort = require('../index');

describe('Merge Sort', () => {
  test('sorts the primary sample array', () => {
    expect(mergeSort([8, 4, 23, 42, 16, 15]))
      .toEqual([4, 8, 15, 16, 23, 42]);
  });

  test('sorts a reverse-sorted array', () => {
    expect(mergeSort([20, 18, 12, 8, 5, -2]))
      .toEqual([-2, 5, 8, 12, 18, 20]);
  });

  test('sorts an array with duplicate values', () => {
    expect(mergeSort([5, 12, 7, 5, 5, 7]))
      .toEqual([5, 5, 5, 7, 7, 12]);
  });

  test('sorts a nearly-sorted array', () => {
    expect(mergeSort([2, 3, 5, 7, 13, 11]))
      .toEqual([2, 3, 5, 7, 11, 13]);
  });

  test('handles an already sorted array', () => {
    expect(mergeSort([1, 2, 3, 4]))
      .toEqual([1, 2, 3, 4]);
  });

  test('handles an empty array', () => {
    expect(mergeSort([])).toEqual([]);
  });

  test('handles a single element', () => {
    expect(mergeSort([42])).toEqual([42]);
  });

  test('handles identical values', () => {
    expect(mergeSort([5, 5, 5]))
      .toEqual([5, 5, 5]);
  });

  test('sorts negative numbers and zero', () => {
    expect(mergeSort([-3, 0, -8, 4, -1]))
      .toEqual([-8, -3, -1, 0, 4]);
  });

  test('sorts and returns the original array', () => {
    const arr = [3, 1, 2];

    expect(mergeSort(arr)).toBe(arr);
    expect(arr).toEqual([1, 2, 3]);
  });
});