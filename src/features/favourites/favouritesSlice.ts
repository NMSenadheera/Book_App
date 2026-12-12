import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface FavouritesState {
  workIds: string[];
  notes: Record<string, string>;
  photoUris: Record<string, string>;
}

export const MAX_NOTE_LENGTH = 200;

const initialState: FavouritesState = {
  workIds: [],
  notes: {},
  photoUris: {},
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    addFavourite(state, action: PayloadAction<string>) {
      if (!state.workIds.includes(action.payload)) {
        state.workIds.push(action.payload);
      }
    },
    removeFavourite(state, action: PayloadAction<string>) {
      state.workIds = state.workIds.filter((workId) => workId !== action.payload);
      if (state.notes) {
        delete state.notes[action.payload];
      }
      if (state.photoUris) {
        delete state.photoUris[action.payload];
      }
    },
    setNote(
      state,
      action: PayloadAction<{ workId: string; note: string }>,
    ) {
      state.notes ??= {};
      const { workId, note } = action.payload;
      if (note.length === 0) {
        delete state.notes[workId];
      } else {
        state.notes[workId] = note.slice(0, MAX_NOTE_LENGTH);
      }
    },
    removeNote(state, action: PayloadAction<string>) {
      if (state.notes) {
        delete state.notes[action.payload];
      }
    },
    setPhotoUri(
      state,
      action: PayloadAction<{ workId: string; photoUri: string }>,
    ) {
      state.photoUris ??= {};
      state.photoUris[action.payload.workId] = action.payload.photoUri;
    },
    removePhoto(state, action: PayloadAction<string>) {
      if (state.photoUris) {
        delete state.photoUris[action.payload];
      }
    },
  },
});

export const {
  addFavourite,
  removeFavourite,
  setNote,
  removeNote,
  setPhotoUri,
  removePhoto,
} = favouritesSlice.actions;
export default favouritesSlice.reducer;
