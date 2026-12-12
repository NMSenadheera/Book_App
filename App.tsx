import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { persistor, store } from './src/app/store';
import { RootNavigator } from './src/app/navigation/RootNavigator';
import { ThemeProvider } from './src/theme/ThemeProvider';

function ReadListApp() {
  return (
    <>
      <RootNavigator />
      <StatusBar style="auto" />
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <ThemeProvider>
          <ReadListApp />
        </ThemeProvider>
      </PersistGate>
    </Provider>
  );
}
