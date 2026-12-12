import { createAsyncThunk } from '@reduxjs/toolkit';

import { authApi, type AuthUser } from './api/authApi';
import { getAuthErrorMessage } from './api/errorMessage';
import { clearAccessToken, getAccessToken } from './secureStorage';

export const restoreSession = createAsyncThunk<
  AuthUser | null,
  void,
  { rejectValue: string }
>('auth/restoreSession', async (_arg, { dispatch, rejectWithValue }) => {
  try {
    const token = await getAccessToken();

    if (!token) {
      return null;
    }

    return await dispatch(
      authApi.endpoints.getCurrentUser.initiate(undefined, {
        forceRefetch: true,
      }),
    ).unwrap();
  } catch (error) {
    try {
      await clearAccessToken();
    } catch {
      return rejectWithValue(
        'Could not restore the saved session or clear its secure token. Please try again.',
      );
    }

    return rejectWithValue(getAuthErrorMessage(error));
  }
});

export const logout = createAsyncThunk<void, void, { rejectValue: string }>(
  'auth/logout',
  async (_arg, { dispatch, rejectWithValue }) => {
    try {
      await clearAccessToken();
      dispatch(authApi.util.resetApiState());
    } catch {
      return rejectWithValue('Could not clear the secure session. Please try again.');
    }
  },
);
