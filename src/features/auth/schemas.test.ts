import { describe, expect, it } from '@jest/globals';

import { loginSchema, registerSchema } from './schemas';

describe('loginSchema', () => {
  it('accepts a username and password with the required length', () => {
    expect(
      loginSchema.safeParse({ username: 'emilys', password: 'emilyspass' })
        .success,
    ).toBe(true);
  });

  it('requires a username and a password of at least six characters', () => {
    const result = loginSchema.safeParse({ username: ' ', password: '12345' });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.map((issue) => issue.message)).toEqual(
        expect.arrayContaining([
          'Username is required',
          'Password must be at least 6 characters',
        ]),
      );
    }
  });
});

describe('registerSchema', () => {
  const validRegistration = {
    username: 'reader',
    email: 'reader@example.com',
    password: 'readlist123',
    confirmPassword: 'readlist123',
  };

  it('accepts valid details with matching passwords', () => {
    expect(registerSchema.safeParse(validRegistration).success).toBe(true);
  });

  it('rejects invalid email addresses', () => {
    const result = registerSchema.safeParse({
      ...validRegistration,
      email: 'not-an-email',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path[0] === 'email')).toBe(
        true,
      );
    }
  });

  it('requires the confirmation password to match', () => {
    const result = registerSchema.safeParse({
      ...validRegistration,
      confirmPassword: 'different',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(
        result.error.issues.some(
          (issue) =>
            issue.path[0] === 'confirmPassword' &&
            issue.message === 'Passwords do not match',
        ),
      ).toBe(true);
    }
  });
});
