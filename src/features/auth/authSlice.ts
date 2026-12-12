import { createSlice } from '@reduxjs/toolkit';

import { authApi, type AuthUser } from './api/authApi';
import { logout, restoreSession } from './sessionThunks';

interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  isRestoring: boolean;
  restoreError: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  isRestoring: true,
  restoreError: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(restoreSession.pending, (state) => {
        state.isRestoring = true;
        state.restoreError = null;
      })
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.isRestoring = false;
        state.user = action.payload;
        state.isAuthenticated = action.payload !== null;
        state.restoreError = null;
      })
      .addCase(restoreSession.rejected, (state, action) => {
        state.isRestoring = false;
        state.isAuthenticated = false;
        state.user = null;
        state.restoreError =
          action.payload ?? action.error.message ?? 'Session restore failed.';
      })
      .addCase(logout.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.user = null;
        state.restoreError = null;
      })
      .addMatcher(authApi.endpoints.login.matchFulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.user = action.payload;
        state.isRestoring = false;
        state.restoreError = null;
      });
  },
});

export default authSlice.reducer;
