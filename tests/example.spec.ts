import { test, expect } from '@playwright/test';
import { request } from 'node:http';

test('Get Test Tags', async ({ request }) => {
  const tagsResponse = await request.get(
    'https://conduit-api.bondaracademy.com/api/tags',
  );
  const tagsResponseJSON = await tagsResponse.json();

  expect(tagsResponse.status()).toEqual(200);
  expect(tagsResponseJSON.tags[0]).toEqual('Test');
  expect(tagsResponseJSON.tags.length).toBeLessThanOrEqual(10);
});

test('Get All Articles', async ({ request }) => {
  const articleResponse = await request.get(
    'https://conduit-api.bondaracademy.com/api/articles?limit=10&offset=0',
  );
  const articleResponseJSON = await articleResponse.json();

  expect(articleResponse.status()).toEqual(200);
  expect(articleResponseJSON.articles.length).toBeLessThanOrEqual(10);
  expect(articleResponseJSON.articlesCount).toEqual(10);
});
