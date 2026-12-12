# ReadList

ReadList is a React Native book discovery app built with Expo and TypeScript. It uses Open Library to browse books and lets signed-in readers save favourites, personal notes, and photos.

## Requirements

- Node.js and npm
- Expo Go or an Android/iOS development environment
- An internet connection for Open Library and DummyJSON

## Setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Start the Expo development server:

   ```sh
   npm run start
   ```

3. Use the Expo CLI prompts to open the app on a device or emulator. Platform shortcuts are also available:

   ```sh
   npm run android
   npm run ios
   npm run web
   ```

4. Sign in with the DummyJSON sample account:

   - Username: `emilys`
   - Password: `emilyspass`

Registration calls DummyJSON's `/users/add` endpoint as a demo. DummyJSON simulates creating the user; it does not persist registrations as real login accounts.

## Development checks

```sh
npm run lint
npm test
npx tsc --noEmit
```

## Features

- Browse fiction, fantasy, science, history, and romance using Open Library subjects.
- View book details, descriptions, subjects, and available covers.
- Save and remove favourites.
- Add, edit, and remove a 200-character personal note on a favourite.
- Attach a camera or gallery photo to a favourite. The app copies photos into its document storage, handles permission denial, and deletes the copied file when removed.
- Choose light or dark mode, or return to the system appearance.
- Sign in and restore the session using a token stored in Expo SecureStore.

## Architecture overview

The source is organized by feature. API logic, application state, screen components, and shared UI are kept separate.

```text
src/
  app/
    navigation/       Root auth gate, auth stack, app tabs, and nested book stacks
    store.ts          Redux Toolkit store and persistence configuration
    hooks.ts          Typed Redux hooks
  components/         Shared buttons and screen layout
  features/
    auth/
      api/            DummyJSON RTK Query API
      screens/        Login and registration
      schemas.ts      Zod validation schemas
      secureStorage.ts Expo SecureStore access-token operations
    books/
      api/            Open Library RTK Query API
      components/     Subject chips and book cards
      screens/        Home and book details
      utils/          Cover URL and description helpers
    favourites/
      components/     Favourite controls, notes, photos, and list rows
      screens/        Favourites tab
      favouritesSlice.ts Favourite IDs, notes, and photo URIs
    settings/
      screens/        Profile and appearance settings
      themeSlice.ts   Theme preference state
  theme/              Shared light and dark design tokens and provider
```

### Navigation

`RootNavigator` chooses the Auth stack or the signed-in app based on restored auth state. The signed-in app uses Home, Favourites, and Profile tabs. Home and Favourites have nested Details routes. Navigation passes only a work ID; Details fetches its own data.

### State and persistence

- Redux Toolkit stores authentication, favourites, theme settings, and RTK Query API state.
- `redux-persist` with AsyncStorage persists only favourites and theme.
- The authentication access token is stored only with `expo-secure-store`; it is not included in Redux persistence.
- Favourited notes and copied photo URIs are stored with favourite state. Photo files themselves live in the app's document directory.

### Why RTK Query?

RTK Query keeps remote server data separate from local app state. It provides typed endpoints, request caching, loading and error states, and a simple retry path for Open Library and DummyJSON calls. Open Library and authentication use separate API slices, so each service's endpoints and cache remain easy to reason about. Redux slices are reserved for local state such as favourites, theme preferences, and the current signed-in user.

## Screenshots

Add current screenshots here after running the app.

| Screen | Screenshot |
| --- | --- |
| Home and subject filters | `[Add screenshot]` |
| Book details and favourites | `[Add screenshot]` |
| Notes and photo attachment | `[Add screenshot]` |
| Profile and dark mode | `[Add screenshot]` |

## Key decisions

Use this skeleton to record important implementation choices as the project develops.

### Decision: [Short title]

- **Context:** [What problem or requirement prompted this decision?]
- **Options considered:** [What alternatives were considered?]
- **Chosen approach:** [What was selected, and why?]
- **Consequences:** [What trade-offs or follow-up work does this create?]

### Decision: [Short title]

- **Context:**
- **Options considered:**
- **Chosen approach:**
- **Consequences:**
