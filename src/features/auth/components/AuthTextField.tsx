import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';

import { useTheme } from '../../../theme/ThemeProvider';

interface AuthTextFieldProps {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  onBlur: () => void;
  error?: string;
  autoCapitalize?: TextInputProps['autoCapitalize'];
  keyboardType?: TextInputProps['keyboardType'];
  secureTextEntry?: boolean;
}

export function AuthTextField({
  label,
  value,
  onChangeText,
  onBlur,
  error,
  autoCapitalize = 'none',
  keyboardType = 'default',
  secureTextEntry = false,
}: AuthTextFieldProps) {
  const theme = useTheme();
  const styles = StyleSheet.create({
    field: {
      gap: theme.spacing.xs,
    },
    label: {
      color: theme.colors.text,
      fontSize: theme.typography.body,
      fontWeight: '600',
    },
    input: {
      backgroundColor: theme.colors.surface,
      borderColor: error ? theme.colors.error : theme.colors.border,
      borderRadius: theme.radii.md,
      borderWidth: 1,
      color: theme.colors.text,
      fontSize: theme.typography.body,
      minHeight: 48,
      paddingHorizontal: theme.spacing.md,
    },
    error: {
      color: theme.colors.error,
      fontSize: theme.typography.caption,
    },
  });

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        keyboardType={keyboardType}
        onBlur={onBlur}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        style={styles.input}
        value={value}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}
