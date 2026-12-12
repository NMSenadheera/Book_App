import { useState } from 'react';
import {
  StyleSheet,
  Switch,
  Text,
  View,
  useColorScheme,
} from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { ActionButton } from '../../../components/ActionButton';
import { ScreenLayout } from '../../../components/ScreenLayout';
import { getAuthErrorMessage } from '../../auth/api/errorMessage';
import { logout } from '../../auth/sessionThunks';
import { useTheme } from '../../../theme/ThemeProvider';
import { setThemeMode, type ThemeMode } from '../themeSlice';

export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const themeMode = useAppSelector((state) => state.theme.mode);
  const theme = useTheme();
  const systemColorScheme = useColorScheme();
  const isDarkMode =
    themeMode === 'dark' ||
    (themeMode === 'system' && systemColorScheme === 'dark');
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const styles = StyleSheet.create({
    error: {
      color: theme.colors.error,
      fontSize: theme.typography.body,
    },
    themeRow: {
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderRadius: theme.radii.md,
      borderWidth: 1,
      flexDirection: 'row',
      gap: theme.spacing.md,
      minHeight: 64,
      paddingHorizontal: theme.spacing.md,
    },
    themeDescription: {
      color: theme.colors.secondaryText,
      flex: 1,
      fontSize: theme.typography.body,
    },
  });

  const changeTheme = (enabled: boolean) => {
    const mode: ThemeMode = enabled ? 'dark' : 'light';
    dispatch(setThemeMode(mode));
  };

  return (
    <ScreenLayout
      title={`Hello, ${user?.firstName ?? 'Reader'}`}
      description="Choose your appearance and manage your account."
    >
      <View style={styles.themeRow}>
        <Text style={styles.themeDescription}>Dark mode</Text>
        <Switch
          accessibilityLabel="Dark mode"
          accessibilityRole="switch"
          accessibilityState={{ checked: isDarkMode }}
          ios_backgroundColor={theme.colors.border}
          onValueChange={changeTheme}
          style={{ height: 48, width: 56 }}
          thumbColor={
            isDarkMode ? theme.colors.onPrimary : theme.colors.secondaryText
          }
          trackColor={{
            false: theme.colors.border,
            true: theme.colors.primary,
          }}
          value={isDarkMode}
        />
      </View>
      {themeMode !== 'system' ? (
        <ActionButton
          label="Use system appearance"
          onPress={() => dispatch(setThemeMode('system'))}
          secondary
        />
      ) : null}
      {logoutError ? <Text style={styles.error}>{logoutError}</Text> : null}
      <ActionButton
        label="Sign out"
        onPress={() => {
          setLogoutError(null);
          void dispatch(logout())
            .unwrap()
            .catch((error: unknown) => setLogoutError(getAuthErrorMessage(error)));
        }}
        secondary
      />
    </ScreenLayout>
  );
}
