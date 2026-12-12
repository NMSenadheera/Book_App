import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';

import { authApi } from '../features/auth/api/authApi';
import { openLibraryApi } from '../features/books/api/openLibraryApi';
import authReducer from '../features/auth/authSlice';
import favouritesReducer from '../features/favourites/favouritesSlice';
import themeReducer from '../features/settings/themeSlice';

const rootReducer = combineReducers({
  [authApi.reducerPath]: authApi.reducer,
  [openLibraryApi.reducerPath]: openLibraryApi.reducer,
  auth: authReducer,
  favourites: favouritesReducer,
  theme: themeReducer,
});

const persistedReducer = persistReducer(
  {
    key: 'readlist',
    storage: AsyncStorage,
    whitelist: ['favourites', 'theme'],
  },
  rootReducer,
);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(authApi.middleware, openLibraryApi.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
