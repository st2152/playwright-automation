import { test, expect } from '../utils/fixtures';
import { env } from '../config/env';

import { LoginRequest, LoginResponse } from '../models/auth';

test.describe('Request Handler - POST Requests', () => {
  test('Verify login with valid credentials', async ({ api }) => {
    const loginData: LoginRequest = {
      user: {
        email: env.email,
        password: env.password,
      },
    };

    const response = await api.path('/users/login').body(loginData).post();

    expect(response.status()).toBe(200);

    const responseBody: LoginResponse = await response.json();

    expect(responseBody.user.token).toBeTruthy();

    console.log('Login status:', response.status());

    console.log(
      'Authentication token received:',
      Boolean(responseBody.user.token),
    );
  });

  test('Verify login without credentials', async ({ api }) => {
    const loginData: LoginRequest = {
      user: {
        email: '',
        password: '',
      },
    };

    const response = await api.path('/users/login').body(loginData).post();

    console.log('Invalid login status:', response.status());

    expect(response.status()).toBe(422);
  });
});
