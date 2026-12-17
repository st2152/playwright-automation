import { test, expect } from '@playwright/test';
import { env } from '../config/env';

test('Verify environment configuration', async () => {
  console.log('Base URL:', env.baseURL);
  console.log('Email configured:', Boolean(env.email));
  console.log('Password configured:', Boolean(env.password));

  expect(env.baseURL).toBeTruthy();
  expect(env.email).toBeTruthy();
  expect(env.password).toBeTruthy();
});
