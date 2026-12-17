import { test, expect } from '../utils/fixtures';
import { AuthAPI } from '../drivers/auth-api';
import { env } from '../config/env';

test.describe('Authentication API Driver', () => {
  test('Verify login with default credentials', async ({ api }) => {
    const authAPI = new AuthAPI(api);

    const token = await authAPI.login();

    expect(typeof token).toBe('string');
    expect(token.trim().length).toBeGreaterThan(0);

    console.log('Authentication successful');
  });

  test('Verify login with explicit credentials', async ({ api }) => {
    const authAPI = new AuthAPI(api);

    const token = await authAPI.login(env.email, env.password);

    expect(token).toBeTruthy();
  });

  test('Verify login without credentials', async ({ api }) => {
    const authAPI = new AuthAPI(api);

    const response = await authAPI.loginResponse('', '');

    expect(response.status()).toBe(422);
  });

  test('Verify login throws error for invalid credentials', async ({ api }) => {
    const authAPI = new AuthAPI(api);

    await expect(authAPI.login('', '')).rejects.toThrow(
      'Authentication failed. HTTP status: 422',
    );
  });
});
