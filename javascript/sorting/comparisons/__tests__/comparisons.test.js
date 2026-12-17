'use strict';

const movies = require('../movies');

const {
  removeLeadingArticle,
  compareYear,
  compareTitle,
  sortByYear,
  sortByTitle,
} = require('../index');

describe('Movie Sorting', () => {
  test('sorts movies by most recent year first', () => {
    const result = sortByYear(movies);

    expect(result.map(movie => movie.year))
      .toEqual([2018, 2012, 2010, 2009, 2008, 1994]);
  });

  test('sorts titles while ignoring leading articles', () => {
    const result = sortByTitle(movies);

    expect(result.map(movie => movie.title))
      .toEqual([
        'The Avengers',
        'The Dark Knight',
        'An Education',
        'Inception',
        'A Quiet Place',
        'The Shawshank Redemption',
      ]);
  });

  test('handles empty arrays', () => {
    expect(sortByYear([])).toEqual([]);
    expect(sortByTitle([])).toEqual([]);
  });

  test('handles a single movie', () => {
    expect(sortByYear([movies[0]]))
      .toEqual([movies[0]]);

    expect(sortByTitle([movies[0]]))
      .toEqual([movies[0]]);
  });

  test('does not modify the original array', () => {
    const original = [...movies];

    expect(sortByYear(movies)).not.toBe(movies);
    expect(sortByTitle(movies)).not.toBe(movies);
    expect(movies).toEqual(original);
  });
});

describe('Year Comparator', () => {
  test('returns negative when first movie is newer', () => {
    expect(compareYear(
      { year: 2020 },
      { year: 2000 }
    )).toBeLessThan(0);
  });

  test('returns positive when first movie is older', () => {
    expect(compareYear(
      { year: 2000 },
      { year: 2020 }
    )).toBeGreaterThan(0);
  });

  test('returns zero for equal years', () => {
    expect(compareYear(
      { year: 2020 },
      { year: 2020 }
    )).toBe(0);
  });
});

describe('Title Comparator', () => {
  test('returns negative for earlier alphabetical title', () => {
    expect(compareTitle(
      { title: 'The Avengers' },
      { title: 'A Quiet Place' }
    )).toBeLessThan(0);
  });

  test('returns positive for later alphabetical title', () => {
    expect(compareTitle(
      { title: 'A Quiet Place' },
      { title: 'The Avengers' }
    )).toBeGreaterThan(0);
  });

  test('returns zero for equivalent comparison titles', () => {
    expect(compareTitle(
      { title: 'The Avengers' },
      { title: 'Avengers' }
    )).toBe(0);
  });
});

describe('Leading Article Removal', () => {
  test('removes A', () => {
    expect(removeLeadingArticle('A Quiet Place'))
      .toBe('Quiet Place');
  });

  test('removes An', () => {
    expect(removeLeadingArticle('An Education'))
      .toBe('Education');
  });

  test('removes The', () => {
    expect(removeLeadingArticle('The Dark Knight'))
      .toBe('Dark Knight');
  });

  test('handles lowercase articles', () => {
    expect(removeLeadingArticle('the Avengers'))
      .toBe('Avengers');
  });

  test('preserves titles without leading articles', () => {
    expect(removeLeadingArticle('Inception'))
      .toBe('Inception');
  });

  test('does not remove partial words', () => {
    expect(removeLeadingArticle('Ant-Man'))
      .toBe('Ant-Man');
  });

  test('preserves articles within titles', () => {
    expect(removeLeadingArticle('Gone with the Wind'))
      .toBe('Gone with the Wind');
  });
});