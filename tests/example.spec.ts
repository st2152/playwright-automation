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

test('Create Article', async ({ request }) => {
  const tokenResponse = await request.post(
    'https://conduit-api.bondaracademy.com/api/users/login',
    {
      data: { user: { email: 'srinit@att.com', password: 'Palomino123$' } },
    },
  );
  const tokenResponseJSON = await tokenResponse.json();
  const authToken = 'Token ' + tokenResponseJSON.user.token;

  function generateRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  const articleTitle = `testing${generateRandomNumber(1000, 9999)}`;

  const newArticleResponse = await request.post(
    'https://conduit-api.bondaracademy.com/api/articles/',
    {
      data: {
        article: {
          title: articleTitle,
          description: "It's list about API testing",
          body: 'This is my first API testing\n',
          tagList: [],
        },
      },
      headers: {
        Authorization: authToken,
      },
    },
  );
  const newArticleResponseJSON = await newArticleResponse.json();

  expect(newArticleResponse.status()).toEqual(201);
  expect(newArticleResponseJSON.article.title).toEqual(articleTitle);
});
