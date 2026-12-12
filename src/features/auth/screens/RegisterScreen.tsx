import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Controller, useForm, type SubmitHandler } from 'react-hook-form';
import { StyleSheet, Text } from 'react-native';

import { useAppDispatch } from '../../../app/hooks';
import type { AuthStackParamList } from '../../../app/navigation/types';
import { ActionButton } from '../../../components/ActionButton';
import { ScreenLayout } from '../../../components/ScreenLayout';
import { authApi, useRegisterMutation } from '../api/authApi';
import { getAuthErrorMessage } from '../api/errorMessage';
import { AuthTextField } from '../components/AuthTextField';
import { registerSchema, type RegisterFormValues } from '../schemas';
import { useTheme } from '../../../theme/ThemeProvider';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const [registerUser, { error: registerError, isLoading }] =
    useRegisterMutation();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });
  const [formError, setFormError] = useState<string | null>(null);
  const styles = StyleSheet.create({
    error: {
      color: theme.colors.error,
      fontSize: theme.typography.body,
    },
  });

  const submit: SubmitHandler<RegisterFormValues> = async (values) => {
    setFormError(null);
    const result = await registerUser(values);
    if ('error' in result) {
      setFormError(getAuthErrorMessage(result.error));
      return;
    }
    dispatch(authApi.util.resetApiState());
    navigation.navigate('Login', { registrationSuccess: true });
  };

  return (
    <ScreenLayout
      title="Create your account"
      description="Register with an email, username, and password. You can sign in once your account is created."
    >
      {formError ? <Text style={styles.error}>{formError}</Text> : null}
      {!formError && registerError ? (
        <Text style={styles.error}>{getAuthErrorMessage(registerError)}</Text>
      ) : null}
      <Controller
        control={control}
        name="username"
        render={({ field: { onBlur, onChange, value } }) => (
          <AuthTextField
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
        name="email"
        render={({ field: { onBlur, onChange, value } }) => (
          <AuthTextField
            autoCapitalize="none"
            error={errors.email?.message}
            keyboardType="email-address"
            label="Email"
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
      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onBlur, onChange, value } }) => (
          <AuthTextField
            error={errors.confirmPassword?.message}
            label="Confirm password"
            onBlur={onBlur}
            onChangeText={onChange}
            secureTextEntry
            value={value}
          />
        )}
      />
      <ActionButton
        disabled={isLoading}
        label={isLoading ? 'Creating account…' : 'Create account'}
        onPress={() => void handleSubmit(submit)()}
      />
      <ActionButton
        label="Back to sign in"
        onPress={() => navigation.goBack()}
        secondary
      />
    </ScreenLayout>
  );
}
