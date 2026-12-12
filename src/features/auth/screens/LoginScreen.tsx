import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { StyleSheet, Text } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { AuthStackParamList } from '../../../app/navigation/types';
import { ActionButton } from '../../../components/ActionButton';
import { ScreenLayout } from '../../../components/ScreenLayout';
import { authApi, useLoginMutation } from '../api/authApi';
import { getAuthErrorMessage } from '../api/errorMessage';
import { AuthTextField } from '../components/AuthTextField';
import { loginSchema, type LoginFormValues } from '../schemas';
import { restoreSession } from '../sessionThunks';
import { useTheme } from '../../../theme/ThemeProvider';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation, route }: Props) {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const restoreError = useAppSelector((state) => state.auth.restoreError);
  const [login, { error: loginError, isLoading }] = useLoginMutation();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });
  const [formError, setFormError] = useState<string | null>(null);
  const styles = StyleSheet.create({
    message: {
      color: theme.colors.primary,
      fontSize: theme.typography.body,
    },
    error: {
      color: theme.colors.error,
      fontSize: theme.typography.body,
    },
  });

  const submit: SubmitHandler<LoginFormValues> = async (values) => {
    setFormError(null);
    const result = await login(values);
    if ('error' in result) {
      setFormError(getAuthErrorMessage(result.error));
    } else {
      dispatch(authApi.util.resetApiState());
    }
  };

  return (
    <ScreenLayout
      title="Welcome to ReadList"
      description="Sign in with your DummyJSON account to discover and save books."
    >
      {route.params?.registrationSuccess ? (
        <Text style={styles.message}>
          Account created. You can now sign in.
        </Text>
      ) : null}
      {formError ? <Text style={styles.error}>{formError}</Text> : null}
      {!formError && loginError ? (
        <Text style={styles.error}>{getAuthErrorMessage(loginError)}</Text>
      ) : null}
      {restoreError ? (
        <>
          <Text style={styles.error}>{restoreError}</Text>
          <ActionButton
            label="Retry session restore"
            onPress={() => void dispatch(restoreSession())}
            secondary
          />
        </>
      ) : null}
      <Controller
        control={control}
        name="username"
        render={({ field: { onBlur, onChange, value } }) => (
          <AuthTextField
            autoCapitalize="none"
            error={errors.username?.message}
            label="Username"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { onBlur, onChange, value } }) => (
          <AuthTextField
            error={errors.password?.message}
            label="Password"
            onBlur={onBlur}
            onChangeText={onChange}
            secureTextEntry
            value={value}
          />
        )}
      />
      <ActionButton
        disabled={isLoading}
        label={isLoading ? 'Signing in…' : 'Sign in'}
        onPress={() => void handleSubmit(submit)()}
      />
      <ActionButton
        label="Create account"
        onPress={() => navigation.navigate('Register')}
        secondary
      />
    </ScreenLayout>
  );
}
