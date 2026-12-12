import { Feather } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { FavouritesNavigator } from './FavouritesNavigator';
import { HomeNavigator } from './HomeNavigator';
import type { AppTabParamList } from './types';
import { ProfileScreen } from '../../features/settings/screens/ProfileScreen';
import { useTheme } from '../../theme/ThemeProvider';

const Tabs = createBottomTabNavigator<AppTabParamList>();

export function AppNavigator() {
  const theme = useTheme();

  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.secondaryText,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          minHeight: 64,
          paddingBottom: theme.spacing.sm,
          paddingTop: theme.spacing.tabBarTop,
        },
        tabBarIcon: ({ color, size }) => {
          const iconName =
            route.name === 'Home'
              ? 'book-open'
              : route.name === 'Favourites'
                ? 'heart'
                : 'user';
          return (
            <Feather
              accessible
              accessibilityLabel={`${route.name} tab`}
              color={color}
              name={iconName}
              size={size}
            />
          );
        },
      })}
    >
      <Tabs.Screen
        component={HomeNavigator}
        name="Home"
        options={{ title: 'Home' }}
      />
      <Tabs.Screen
        component={FavouritesNavigator}
        name="Favourites"
        options={{ title: 'Favourites' }}
      />
      <Tabs.Screen
        component={ProfileScreen}
        name="Profile"
        options={{ headerShown: true, title: 'Profile' }}
      />
    </Tabs.Navigator>
  );
}
