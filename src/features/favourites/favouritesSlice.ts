import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface FavouritesState {
  workIds: string[];
}

const initialState: FavouritesState = {
  workIds: [],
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
    },
  },
});

export const { addFavourite, removeFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
