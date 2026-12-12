import type { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { useTheme } from '../theme/ThemeProvider';

interface ActionButtonProps extends PropsWithChildren {
  label: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
}

export function ActionButton({
  label,
  onPress,
  secondary = false,
  disabled = false,
  children,
}: ActionButtonProps) {
  const theme = useTheme();
  const styles = StyleSheet.create({
    button: {
      alignItems: 'center',
      backgroundColor: secondary ? theme.colors.surface : theme.colors.primary,
      borderColor: theme.colors.border,
      borderRadius: theme.radii.md,
      borderWidth: secondary ? 1 : 0,
      flexDirection: 'row',
      gap: theme.spacing.sm,
      justifyContent: 'center',
      minHeight: 48,
      opacity: disabled ? 0.6 : 1,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
    },
    label: {
      color: secondary ? theme.colors.text : theme.colors.onPrimary,
      fontSize: theme.typography.body,
      fontWeight: '600',
    },
  });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={styles.button}
    >
      {children}
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}
