'use strict';

function removeLeadingArticle(title) {
  return title.replace(/^(a|an|the)\s+/i, '');
}

function compareYear(a, b) {
  return b.year - a.year;
}

function compareTitle(a, b) {
  const titleA = removeLeadingArticle(a.title);
  const titleB = removeLeadingArticle(b.title);

  return titleA.localeCompare(titleB, 'en');
}

function sortByYear(movies) {
  return [...movies].sort(compareYear);
}

function sortByTitle(movies) {
  return [...movies].sort(compareTitle);
}

module.exports = {
  removeLeadingArticle,
  compareYear,
  compareTitle,
  sortByYear,
  sortByTitle,
};