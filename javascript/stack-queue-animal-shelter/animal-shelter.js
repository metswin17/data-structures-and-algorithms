'use strict';

class AnimalShelter {
  constructor() {
    this.dogs = [];
    this.cats = [];
  }

  enqueue(animal) {
    if (!animal || typeof animal.name !== 'string') {
      return null;
    }

    if (animal.species === 'dog') {
      this.dogs.push(animal);
    } else if (animal.species === 'cat') {
      this.cats.push(animal);
    } else {
      return null;
    }
  }

  dequeue(pref) {
    if (pref === 'dog') {
      return this.dogs.shift() || null;
    }

    if (pref === 'cat') {
      return this.cats.shift() || null;
    }

    return null;
  }
}

module.exports = AnimalShelter;