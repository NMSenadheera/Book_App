# ReadList project instructions

Build ReadList as a React Native (Expo, TypeScript) book discovery app for a university assignment.

## Domain and APIs

Books & Reading. Use Open Library; no API key is needed.

- Browse by subject: `https://openlibrary.org/subjects/{subject}.json?limit=20`
- Search: `https://openlibrary.org/search.json?q={query}&limit=20`
- Work details by ID: `https://openlibrary.org/works/{workId}.json`
- A work description can be a string or an object with a `value` property; handle both.
- Covers: `https://covers.openlibrary.org/b/id/{cover_id}-M.jpg`
- Handle missing covers with a Feather `book` icon placeholder.
- Navigation passes only the work ID (for example, `OL45883W`), never the whole object. The Details screen loads its own data.

## Authentication

Use DummyJSON (`https://dummyjson.com`).

- Login: `POST /auth/login` with `{username, password}`; the response returns `accessToken`, `firstName`, etc. Test user: `emilys` / `emilyspass`.
- Registration is simulated with `POST /users/add`, then redirect to Login with a success message.
- Store the token only in `expo-secure-store` (never AsyncStorage or MMKV). Logout clears it. Restore the session from secure store on app start.
- Validate with `react-hook-form` and Zod. Show clear errors: email format, password minimum 6 characters, required username, and matching confirm password.
- After login, navigate to Home and show the user's name in the header.

## Tech stack

- Expo + strict TypeScript.
- React Navigation (`native-stack` + `bottom-tabs`) with typed route params (`RootStackParamList`, etc.).
- Navigation: Auth stack (Login, Register) versus App bottom tabs (Home, Favourites, Profile/Settings), with Home -> Details stack. The Favourites tab can also open Details.
- State: Redux Toolkit + RTK Query for API calls, with Open Library and DummyJSON as separate APIs/endpoints.
- Slices: auth, favourites, theme.
- Use `redux-persist` with AsyncStorage for favourites and theme, never for the token.
- Icons: `@expo/vector-icons` Feather only, for every icon.
- Testing: Jest (`jest-expo`) with at least four meaningful tests: Zod validation rules, favourites reducer, a utility (for example, description parser or cover URL builder), and theme reducer.
- Bonus-friendly: add 1-2 React Native Testing Library component tests (for example, login form error display).
- ESLint must pass with zero errors; set up ESLint with Expo config + TypeScript.

## Features

1. **Home:** Book cards (cover, title, author, first publish year); subject chips to switch category (fiction, fantasy, science, history, romance); loading skeleton/spinner, error state with Retry button, and empty state.
2. **Details:** Load by work ID via RTK Query; show cover, title, description, subjects, and a favourite toggle using a Feather heart.
3. **Favourites:** Add/remove from Home cards and Details; show a list in the Favourites tab; persist across restarts.
4. **Personal notes and photos on any favourite:**
   - Details screen for favourited books has a "My Notes" section. Support adding, editing, and removing a short note (maximum 200 characters) with a character counter.
   - A photo can be attached via camera or gallery (`expo-image-picker`). Request permissions on demand. If denied, show a friendly explanation and a button opening app settings with `Linking.openSettings()`. Handle the "ask again" permission-blocked case too. Never crash on denial.
   - Copy the chosen photo into the app's document directory (`expo-file-system`) so it persists. Delete the file when its photo is removed or its favourite is removed.
   - Store notes and photo URIs in the favourites slice and persist them. Show them on Details and in the Favourites list (small thumbnail + note preview). Support editing and removing.
   - If a book is unfavourited, confirm that its note/photo will be deleted.
5. **Bonus dark mode:** Theme slice (light/dark), toggle switch on Profile/Settings, persist across restarts, and apply through a `ThemeProvider`/`useTheme` hook. Default to the system colour scheme on first launch.

## UI rules

- Keep all colours, spacing, typography, and radii in one theme file under `src/theme/`, with light and dark palettes. No hardcoded colours in components.
- Touch targets must be at least 48dp.
- Use a responsive layout (`useWindowDimensions`, flexible widths); two columns on wide screens/tablets are optional.
- Provide accessible labels on buttons and icons.

## Feature-based architecture

```text
src/
  app/ (store.ts, hooks.ts, navigation/)
  features/auth/ (screens, api, slice, schemas, secureStorage)
  features/books/ (screens, components, api (RTK Query), types, utils)
  features/favourites/ (screens, slice, components, notes/photos logic)
  features/settings/ (ProfileScreen, themeSlice)
  theme/
  components/ (shared UI: Button, Input, EmptyState, ErrorState, Loader)
  utils/
```

Keep API calls, state, and UI separated. Write small, readable code, comment where needed, and do not use `any`.

## Working rules

- Work in small steps. The user will commit after each step; when finishing a step, provide a suggested commit message.
- Briefly explain what was done and why in simple language so the user can explain it in their demo video.
- Install packages using `npx expo install` where possible.
