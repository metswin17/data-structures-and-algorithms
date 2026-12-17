'use strict';

function normalizeWords(text) {
  return text.toLowerCase().match(/[a-z0-9]+(?:'[a-z0-9]+)*/g) || [];
}

function repeatedWord(text) {
  const words = normalizeWords(text);
  const seen = new Map();

  for (const word of words) {
    if (seen.has(word)) {
      return word;
    }

    seen.set(word, true);
  }

  return null;
}

module.exports = {
  normalizeWords,
  repeatedWord,
};