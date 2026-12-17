import { test, expect } from '../utils/fixtures';
import { TagsResponse } from '../models/tags';
import { ArticlesResponse } from '../models/article';

test('Verify GET Tags using Request Handler', async ({ api }) => {
  const response = await api.path('/tags').get();

  expect(response.status()).toBe(200);

  const responseBody: TagsResponse = await response.json();

  console.log(responseBody);

  expect(Array.isArray(responseBody.tags)).toBe(true);

  expect(responseBody.tags).toContain('Test');
});

test('Verify GET Articles using Request Handler', async ({ api }) => {
  const response = await api
    .path('/articles')
    .params({ limit: 10, offset: 0 })
    .get();

  expect(response.status()).toBe(200);

  const responseBody: ArticlesResponse = await response.json();

  console.log('Articles returned:', responseBody.articles.length);

  expect(Array.isArray(responseBody.articles)).toBe(true);

  expect(responseBody.articles.length).toBeLessThanOrEqual(10);
});
