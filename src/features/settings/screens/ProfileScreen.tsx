import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { ActionButton } from '../../../components/ActionButton';
import { ScreenLayout } from '../../../components/ScreenLayout';
import { getAuthErrorMessage } from '../../auth/api/errorMessage';
import { logout } from '../../auth/sessionThunks';
import { useTheme } from '../../../theme/ThemeProvider';

export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const theme = useTheme();
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const styles = StyleSheet.create({
    error: {
      color: theme.colors.error,
      fontSize: theme.typography.body,
    },
  });

  return (
    <ScreenLayout
      title={`Hello, ${user?.firstName ?? 'Reader'}`}
      description="Account settings will be added in a later step."
    >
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
