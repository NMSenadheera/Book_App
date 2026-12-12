export interface ThemeTokens {
  mode: 'light' | 'dark';
  colors: {
    background: string;
    surface: string;
    text: string;
    secondaryText: string;
    primary: string;
    onPrimary: string;
    favourite: string;
    border: string;
    error: string;
  };
  spacing: {
    xs: number;
    sm: number;
    tabBarTop: number;
    md: number;
    lg: number;
    xl: number;
  };
  typography: {
    caption: number;
    body: number;
    subtitle: number;
    title: number;
  };
  radii: {
    sm: number;
    md: number;
    lg: number;
    pill: number;
  };
}

const spacing = {
  xs: 4,
  sm: 8,
  tabBarTop: 6,
  md: 16,
  lg: 24,
  xl: 32,
};

const typography = {
  caption: 12,
  body: 16,
  subtitle: 20,
  title: 28,
};

const radii = {
  sm: 8,
  md: 12,
  lg: 20,
  pill: 999,
};

export const themes: Record<'light' | 'dark', ThemeTokens> = {
  light: {
    mode: 'light',
    colors: {
      background: '#F7F5F0',
      surface: '#FFFFFF',
      text: '#24211D',
      secondaryText: '#6E6860',
      primary: '#6C4AB6',
      onPrimary: '#FFFFFF',
      favourite: '#C6285C',
      border: '#E5E0D8',
      error: '#B42318',
    },
    spacing,
    typography,
    radii,
  },
  dark: {
    mode: 'dark',
    colors: {
      background: '#17151B',
      surface: '#24212A',
      text: '#F5F1FA',
      secondaryText: '#B8B0C3',
      primary: '#B69AE8',
      onPrimary: '#211632',
      favourite: '#FF7FA4',
      border: '#3A3542',
      error: '#FF8A80',
    },
    spacing,
    typography,
    radii,
  },
};
