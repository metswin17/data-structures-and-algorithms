'use strict';

const AnimalShelter = require('../animal-shelter');

describe('AnimalShelter', () => {
  let shelter;

  beforeEach(() => {
    shelter = new AnimalShelter();
  });

  test('returns the oldest dog first', () => {
    shelter.enqueue({ species: 'dog', name: 'Max' });
    shelter.enqueue({ species: 'dog', name: 'Buddy' });

    expect(shelter.dequeue('dog').name).toBe('Max');
    expect(shelter.dequeue('dog').name).toBe('Buddy');
  });

  test('returns the oldest cat first', () => {
    shelter.enqueue({ species: 'cat', name: 'Luna' });
    shelter.enqueue({ species: 'cat', name: 'Bella' });

    expect(shelter.dequeue('cat').name).toBe('Luna');
    expect(shelter.dequeue('cat').name).toBe('Bella');
  });

  test('returns the requested species', () => {
    shelter.enqueue({ species: 'dog', name: 'Max' });
    shelter.enqueue({ species: 'cat', name: 'Luna' });

    expect(shelter.dequeue('cat').name).toBe('Luna');
    expect(shelter.dequeue('dog').name).toBe('Max');
  });

  test('returns null for an invalid preference', () => {
    expect(shelter.dequeue('bird')).toBeNull();
  });

  test('returns null when the shelter is empty', () => {
    expect(shelter.dequeue('dog')).toBeNull();
    expect(shelter.dequeue('cat')).toBeNull();
  });

  test('rejects unsupported animals', () => {
    expect(shelter.enqueue({
      species: 'bird', name: 'Rio',
    })).toBeNull();
  });

  test('rejects an animal without a name', () => {
    expect(shelter.enqueue({
      species: 'dog',
    })).toBeNull();
  });
});