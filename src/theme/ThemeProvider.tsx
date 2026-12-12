import { createContext, useContext, type PropsWithChildren } from 'react';
import { useColorScheme } from 'react-native';

import { useAppSelector } from '../app/hooks';
import { themes, type ThemeTokens } from './tokens';

const ThemeContext = createContext<ThemeTokens | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const systemColorScheme = useColorScheme();
  const mode = useAppSelector((state) => state.theme.mode);
  const resolvedMode =
    mode === 'system' ? systemColorScheme ?? 'light' : mode;

  return (
    <ThemeContext.Provider value={themes[resolvedMode]}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeTokens {
  const theme = useContext(ThemeContext);

  if (!theme) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }

  return theme;
}
