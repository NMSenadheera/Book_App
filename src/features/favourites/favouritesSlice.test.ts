import { describe, expect, it } from '@jest/globals';

import reducer, {
  addFavourite,
  removeNote,
  removePhoto,
  removeFavourite,
  setNote,
  setPhotoUri,
} from './favouritesSlice';

describe('favourites reducer', () => {
  it('adds a favourite work ID once', () => {
    const withFavourite = reducer(undefined, addFavourite('OL123W'));
    const duplicate = reducer(withFavourite, addFavourite('OL123W'));

    expect(duplicate.workIds).toEqual(['OL123W']);
  });

  it('removes a favourite work ID', () => {
    const initial = {
      workIds: ['OL123W', 'OL456W'],
      notes: {},
      photoUris: {},
    };

    expect(reducer(initial, removeFavourite('OL123W')).workIds).toEqual([
      'OL456W',
    ]);
  });

  it('stores notes and photo URIs and clears them when removing the favourite', () => {
    const withFavourite = reducer(undefined, addFavourite('OL123W'));
    const withPersonalData = reducer(
      reducer(
        withFavourite,
        setNote({ workId: 'OL123W', note: 'Read this later' }),
      ),
      setPhotoUri({ workId: 'OL123W', photoUri: 'file:///photo.jpg' }),
    );
    const removed = reducer(withPersonalData, removeFavourite('OL123W'));

    expect(removed.workIds).toEqual([]);
    expect(removed.notes).toEqual({});
    expect(removed.photoUris).toEqual({});
  });

  it('limits notes to 200 characters and supports removing notes and photos', () => {
    const initial = {
      workIds: ['OL123W'],
      notes: {},
      photoUris: {},
    };
    const withPersonalData = reducer(
      reducer(
        initial,
        setNote({ workId: 'OL123W', note: 'x'.repeat(205) }),
      ),
      setPhotoUri({ workId: 'OL123W', photoUri: 'file:///photo.jpg' }),
    );
    const withoutPersonalData = reducer(
      reducer(withPersonalData, removeNote('OL123W')),
      removePhoto('OL123W'),
    );

    expect(withPersonalData.notes.OL123W).toHaveLength(200);
    expect(withoutPersonalData.notes).toEqual({});
    expect(withoutPersonalData.photoUris).toEqual({});
  });
});
