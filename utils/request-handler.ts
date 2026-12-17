import { APIRequestContext, APIResponse } from '@playwright/test';

import { env } from '../config/env';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export class RequestHandler {
  private baseUrl: string = env.baseURL;
  private apiPath: string = '';

  private queryParams: Record<string, string | number | boolean> = {};

  private apiHeaders: Record<string, string> = {};

  private apiBody: object | undefined = undefined;

  constructor(private readonly request: APIRequestContext) {}

  // Configure base URL
  url(url: string) {
    this.baseUrl = url;
    return this;
  }

  // Configure endpoint
  path(path: string) {
    this.apiPath = path;
    return this;
  }

  // Configure query parameters
  params(params: Record<string, string | number | boolean>) {
    this.queryParams = params;
    return this;
  }

  // Configure headers
  headers(headers: Record<string, string>) {
    this.apiHeaders = headers;
    return this;
  }

  // Configure request payload
  body(body: object) {
    this.apiBody = body;
    return this;
  }

  // Construct request URL
  getUrl(): string {
    const base = this.baseUrl.replace(/\/+$/, '');
    const path = this.apiPath.replace(/^\/+/, '');

    const url = new URL(`${base}/${path}`);

    for (const [key, value] of Object.entries(this.queryParams)) {
      url.searchParams.append(key, String(value));
    }

    return url.toString();
  }

  // Reset request state
  private reset(): void {
    this.baseUrl = env.baseURL;
    this.apiPath = '';
    this.queryParams = {};
    this.apiHeaders = {};
    this.apiBody = undefined;
  }

  // Common HTTP execution method
  private async execute(method: HttpMethod): Promise<APIResponse> {
    const url = this.getUrl();
    const headers = { ...this.apiHeaders };
    const data = this.apiBody;

    this.reset();

    return this.request.fetch(url, {
      method,
      headers,
      data: method === 'GET' || method === 'DELETE' ? undefined : data,
      failOnStatusCode: false,
    });
  }

  // GET request
  async get(): Promise<APIResponse> {
    return this.execute('GET');
  }

  // POST request
  async post(): Promise<APIResponse> {
    return this.execute('POST');
  }

  // PUT request
  async put(): Promise<APIResponse> {
    return this.execute('PUT');
  }

  // PATCH request
  async patch(): Promise<APIResponse> {
    return this.execute('PATCH');
  }

  // DELETE request
  async delete(): Promise<APIResponse> {
    return this.execute('DELETE');
  }
}
