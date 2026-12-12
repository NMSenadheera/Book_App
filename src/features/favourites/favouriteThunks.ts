import { createAsyncThunk } from '@reduxjs/toolkit';

import type { RootState } from '../../app/store';
import { removeFavourite } from './favouritesSlice';
import { deleteStoredPhoto } from './photoStorage';

export const removeFavouriteAndCleanup = createAsyncThunk<
  void,
  string,
  { state: RootState; rejectValue: string }
>(
  'favourites/removeAndCleanup',
  async (workId, { dispatch, getState, rejectWithValue }) => {
    const photoUri = getState().favourites.photoUris?.[workId];

    if (photoUri) {
      try {
        await deleteStoredPhoto(photoUri);
      } catch (error) {
        const detail =
          error instanceof Error ? ` ${error.message}` : '';
        return rejectWithValue(
          `Could not delete the attached photo.${detail}`,
        );
      }
    }

    dispatch(removeFavourite(workId));
  },
);
