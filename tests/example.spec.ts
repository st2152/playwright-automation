import { test, expect } from '@playwright/test';
import { request } from 'node:http';
import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

const baseURL = process.env.API_BASE_URL;
function generateRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
const articleTitle = `testing${generateRandomNumber(1000, 9999)}`;

test('Get Test Tags', async ({ request }) => {
  const tagsResponse = await request.get(`${baseURL}/api/tags`);
  const tagsResponseJSON = await tagsResponse.json();

  expect(tagsResponse.status()).toEqual(200);
  expect(tagsResponseJSON.tags[0]).toEqual('Test');
  expect(tagsResponseJSON.tags.length).toBeLessThanOrEqual(10);
});

test('Get All Articles', async ({ request }) => {
  const articleResponse = await request.get(
    baseURL + '/api/articles?limit=10&offset=0',
  );
  const articleResponseJSON = await articleResponse.json();

  expect(articleResponse.status()).toEqual(200);
  expect(articleResponseJSON.articles.length).toBeLessThanOrEqual(10);
  expect(articleResponseJSON.articlesCount).toEqual(10);
});

test('Create Article', async ({ request }) => {
  //validate environment varibles
  const email = process.env.API_EMAIL;
  const password = process.env.API_PASSWORD;

  if (!email || !password) {
    throw new Error('API credentials are missing in .env file');
  }

  // console.log('Email loaded:', !!process.env.API_EMAIL);
  // console.log('Password loaded:', !!process.env.API_PASSWORD);

  const tokenResponse = await request.post(`${baseURL}/api/users/login`, {
    data: { user: { email: email, password: password } },
  });
  const tokenResponseJSON = await tokenResponse.json();
  const authToken = 'Token ' + tokenResponseJSON.user.token;

  const newArticleResponse = await request.post(`${baseURL}/api/articles/`, {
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
  });
  const newArticleResponseJSON = await newArticleResponse.json();

  expect(newArticleResponse.status()).toEqual(201);
  expect(newArticleResponseJSON.article.title).toEqual(articleTitle);
  // Retrieve the created article using slug
  const slugId = newArticleResponseJSON.article.slug;

  const articleResponse = await request.get(
    baseURL + `/api/articles/${slugId}`,
    {
      headers: {
        Authorization: authToken,
      },
    },
  );
  const articleResponseJSON = await articleResponse.json();
  expect(articleResponse.status()).toEqual(200);
  expect(articleResponseJSON.article.title).toEqual(articleTitle);

  const deleteArticleResponse = await request.delete(
    `${baseURL}/api/articles/${slugId}`,
    {
      headers: {
        Authorization: authToken,
      },
    },
  );
  expect(deleteArticleResponse.status()).toEqual(204);
});
