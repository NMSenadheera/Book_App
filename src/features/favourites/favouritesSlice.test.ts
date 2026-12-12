import { describe, expect, it } from '@jest/globals';

import reducer, {
  addFavourite,
  removeFavourite,
  toggleFavourite,
} from './favouritesSlice';

describe('favourites reducer', () => {
  it('adds a favourite work ID once', () => {
    const withFavourite = reducer(undefined, addFavourite('OL123W'));
    const duplicate = reducer(withFavourite, addFavourite('OL123W'));

    expect(duplicate.workIds).toEqual(['OL123W']);
  });

  it('removes a favourite work ID', () => {
    const initial = { workIds: ['OL123W', 'OL456W'] };

    expect(reducer(initial, removeFavourite('OL123W')).workIds).toEqual([
      'OL456W',
    ]);
  });

  it('toggles a work ID on and off', () => {
    const added = reducer(undefined, toggleFavourite('OL123W'));
    const removed = reducer(added, toggleFavourite('OL123W'));

    expect(added.workIds).toEqual(['OL123W']);
    expect(removed.workIds).toEqual([]);
  });
});
