import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { persistor, store } from './src/app/store';
import { ThemeProvider, useTheme } from './src/theme/ThemeProvider';

function ReadListApp() {
  const theme = useTheme();

  return (
    <View
      style={{
        alignItems: 'center',
        backgroundColor: theme.colors.background,
        flex: 1,
        justifyContent: 'center',
      }}
    >
      <Text style={{ color: theme.colors.text, fontSize: theme.typography.title }}>
        ReadList
      </Text>
      <StatusBar style="auto" />
    </View>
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
