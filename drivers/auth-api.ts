import type { APIResponse } from '@playwright/test';

import { RequestHandler } from '../utils/request-handler';
import { env } from '../config/env';

import type { LoginRequest, LoginResponse } from '../models/auth';

export class AuthAPI {
  constructor(private readonly api: RequestHandler) {}

  async loginResponse(email: string, password: string): Promise<APIResponse> {
    const loginData: LoginRequest = {
      user: {
        email,
        password,
      },
    };

    return this.api.path('/users/login').body(loginData).post();
  }

  async login(
    email: string = env.email,
    password: string = env.password,
  ): Promise<string> {
    const response = await this.loginResponse(email, password);

    if (response.status() !== 200) {
      throw new Error(
        `Authentication failed. HTTP status: ${response.status()}`,
      );
    }

    const responseBody: LoginResponse = await response.json();

    const token = responseBody.user?.token;

    if (typeof token !== 'string' || !token.trim()) {
      throw new Error('Authentication token is missing or invalid');
    }

    return token;
  }
}
