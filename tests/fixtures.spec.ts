import { test, expect } from '../utils/fixtures';
import { RequestHandler } from '../utils/request-handler';
import { env } from '../config/env';

import type { TagsResponse } from '../models/tags';
import type { ArticlesResponse } from '../models/article';

test.describe('Fixture Integration', () => {
  test('Verify RequestHandler fixture initialization', ({ api }) => {
    expect(api).toBeInstanceOf(RequestHandler);

    expect(api.getUrl()).toBe(`${env.baseURL}/`);
  });

  test('Verify multiple requests using the same fixture', async ({ api }) => {
    // First request
    const articlesResponse = await api
      .path('/articles')
      .params({ limit: 5, offset: 0 })
      .get();

    expect(articlesResponse.status()).toBe(200);

    const articlesBody: ArticlesResponse = await articlesResponse.json();

    expect(articlesBody.articles.length).toBeLessThanOrEqual(5);

    // Second request
    const tagsResponse = await api.path('/tags').get();

    expect(tagsResponse.status()).toBe(200);

    const tagsBody: TagsResponse = await tagsResponse.json();

    expect(Array.isArray(tagsBody.tags)).toBe(true);

    console.log('Multiple requests executed successfully');
  });

  test('Verify fixture allows custom configuration', ({ api }) => {
    const url = api
      .url('https://example.com/api')
      .path('/users')
      .params({ limit: 5 })
      .getUrl();

    expect(url).toBe('https://example.com/api/users?limit=5');

    // Intentionally leave the state without executing a request.
  });

  test('Verify new test receives clean fixture state', ({ api }) => {
    expect(api.getUrl()).toBe(`${env.baseURL}/`);

    const url = api.path('/tags').getUrl();

    expect(url).toBe(`${env.baseURL}/tags`);
  });
});
