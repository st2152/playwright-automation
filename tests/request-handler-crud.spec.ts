import { test, expect } from '../utils/fixtures';
import { createServer, Server } from 'node:http';
import { AddressInfo } from 'node:net';
import { env } from '../config/env';
let server: Server;
let serverUrl: string;

test.beforeAll(async () => {
  server = createServer((req, res) => {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', () => {
      res.writeHead(200, {
        'Content-Type': 'application/json',
      });

      res.end(
        JSON.stringify({
          method: req.method,
          path: req.url,
          authorization: req.headers.authorization,
          body: body ? JSON.parse(body) : null,
        }),
      );
    });
  });

  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  const address = server.address() as AddressInfo;

  serverUrl = `http://127.0.0.1:${address.port}`;
});

test.afterAll(async () => {
  if (server?.listening) {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  }
});

test('Verify PUT request', async ({ api }) => {
  const payload = {
    title: 'Updated Article',
    description: 'Updated Description',
  };

  const response = await api
    .url(serverUrl)
    .path('/articles/123')
    .headers({ Authorization: 'Token sample-token' })
    .body(payload)
    .put();

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.method).toBe('PUT');
  expect(responseBody.path).toBe('/articles/123');
  expect(responseBody.authorization).toBe('Token sample-token');
  expect(responseBody.body).toEqual(payload);
});

test('Verify PATCH request', async ({ api }) => {
  const payload = {
    title: 'Partially Updated Article',
  };

  const response = await api
    .url(serverUrl)
    .path('/articles/123')
    .body(payload)
    .patch();

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.method).toBe('PATCH');
  expect(responseBody.path).toBe('/articles/123');
  expect(responseBody.body).toEqual(payload);
});

test('Verify DELETE request', async ({ api }) => {
  const response = await api.url(serverUrl).path('/articles/123').delete();

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.method).toBe('DELETE');
  expect(responseBody.path).toBe('/articles/123');
  expect(responseBody.body).toBeNull();
});

test('Verify query parameters do not leak between requests', async ({
  api,
}) => {
  await api
    .url(serverUrl)
    .path('/articles')
    .params({ limit: 10, offset: 0 })
    .get();

  const response = await api.url(serverUrl).path('/tags').get();

  const responseBody = await response.json();

  expect(responseBody.path).toBe('/tags');
});

test('Verify headers do not leak between requests', async ({ api }) => {
  await api
    .url(serverUrl)
    .path('/articles')
    .headers({
      Authorization: 'Token sample-token',
    })
    .get();

  const response = await api.url(serverUrl).path('/tags').get();

  const responseBody = await response.json();

  expect(responseBody.authorization).toBeUndefined();
});

test('Verify request body does not leak between requests', async ({ api }) => {
  await api
    .url(serverUrl)
    .path('/articles')
    .body({ title: 'First Article' })
    .post();

  const response = await api.url(serverUrl).path('/articles').post();

  const responseBody = await response.json();

  expect(responseBody.body).toBeNull();
});
test('Verify custom base URL does not leak between requests', async ({
  api,
}) => {
  await api.url(serverUrl).path('/articles').get();

  const nextUrl = api.path('/tags').getUrl();

  expect(nextUrl).toBe(`${env.baseURL}/tags`);
});
