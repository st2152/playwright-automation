import { test, expect } from '../utils/fixtures';
import { env } from '../config/env';

test.describe('Request Handler - URL Construction', () => {
  test('Verify default base URL and path', ({ api }) => {
    const url = api.path('/articles').getUrl();

    expect(url).toBe(`${env.baseURL}/articles`);
  });

  test('Verify URL with query parameters', ({ api }) => {
    const url = api.path('/articles').params({ limit: 10, offset: 0 }).getUrl();

    expect(url).toBe(`${env.baseURL}/articles?limit=10&offset=0`);
  });

  test('Verify custom base URL', ({ api }) => {
    const url = api.url('https://example.com/api').path('/users').getUrl();

    expect(url).toBe('https://example.com/api/users');
  });

  test('Verify URL without duplicate slashes', ({ api }) => {
    const url = api.url('https://example.com/api/').path('/articles').getUrl();

    expect(url).toBe('https://example.com/api/articles');
  });

  test('Verify headers are not included in URL', ({ api }) => {
    const url = api
      .path('/articles')
      .headers({ Authorization: 'Token sample-token' })
      .getUrl();

    expect(url).toBe(`${env.baseURL}/articles`);
  });
});
