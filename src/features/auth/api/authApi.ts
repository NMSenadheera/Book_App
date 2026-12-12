import {
  createApi,
  fetchBaseQuery,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';

import type { LoginFormValues, RegisterFormValues } from '../schemas';
import { getAccessToken, saveAccessToken } from '../secureStorage';

export interface AuthUser {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email?: string;
}

interface LoginResponse extends AuthUser {
  accessToken: string;
}

interface RegistrationResponse {
  id: number;
  username: string;
}

interface RegisteredUser {
  id: number;
  username: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isAuthUser(value: unknown): value is AuthUser {
  return (
    isRecord(value) &&
    typeof value.id === 'number' &&
    typeof value.firstName === 'string' &&
    typeof value.lastName === 'string' &&
    typeof value.username === 'string'
  );
}

function isLoginResponse(value: unknown): value is LoginResponse {
  if (!isRecord(value)) {
    return false;
  }

  const accessToken = value.accessToken;
  return isAuthUser(value) && typeof accessToken === 'string';
}

function isRegistrationResponse(value: unknown): value is RegistrationResponse {
  return (
    isRecord(value) &&
    typeof value.id === 'number' &&
    typeof value.username === 'string'
  );
}

function customError(message: string): FetchBaseQueryError {
  return {
    status: 'CUSTOM_ERROR',
    error: message,
  };
}

const baseQuery = fetchBaseQuery({
  baseUrl: 'https://dummyjson.com',
});

export const authApi = createApi({
  reducerPath: 'dummyJsonAuthApi',
  baseQuery,
  endpoints: (builder) => ({
    login: builder.mutation<AuthUser, LoginFormValues>({
      async queryFn(credentials, _api, _extraOptions, runBaseQuery) {
        const result = await runBaseQuery({
          url: '/auth/login',
          method: 'POST',
          body: credentials,
        });

        if (result.error) {
          return { error: result.error };
        }

        if (!isLoginResponse(result.data)) {
          return { error: customError('The login response was incomplete.') };
        }

        try {
          await saveAccessToken(result.data.accessToken);
        } catch {
          return {
            error: customError('Could not securely save your session. Please try again.'),
          };
        }

        const { id, firstName, lastName, username, email } = result.data;
        return {
          data: { id, firstName, lastName, username, email },
        };
      },
    }),
    register: builder.mutation<RegisteredUser, RegisterFormValues>({
      async queryFn(values, _api, _extraOptions, runBaseQuery) {
        const { username, email, password } = values;
        const result = await runBaseQuery({
          url: '/users/add',
          method: 'POST',
          body: { username, email, password },
        });

        if (result.error) {
          return { error: result.error };
        }

        if (!isRegistrationResponse(result.data)) {
          return {
            error: customError('The registration response was incomplete.'),
          };
        }

        return {
          data: { id: result.data.id, username: result.data.username },
        };
      },
    }),
    getCurrentUser: builder.query<AuthUser, void>({
      async queryFn(_arg, _api, _extraOptions, runBaseQuery) {
        let token: string | null;
        try {
          token = await getAccessToken();
        } catch {
          return {
            error: customError('Could not read the saved secure session.'),
          };
        }

        if (!token) {
          return { error: customError('No saved session was found.') };
        }

        const result = await runBaseQuery({
          url: '/auth/me',
          headers: { authorization: `Bearer ${token}` },
        });

        if (result.error) {
          return { error: result.error };
        }

        if (!isAuthUser(result.data)) {
          return {
            error: customError('The saved session returned incomplete user data.'),
          };
        }

        const { id, firstName, lastName, username, email } = result.data;
        return {
          data: { id, firstName, lastName, username, email },
        };
      },
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
} = authApi;
