import { test, expect } from '@playwright/test';
import { request } from 'node:http';
import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

//validate environment varibles
const email = process.env.API_EMAIL;
const password = process.env.API_PASSWORD;
const baseURL = process.env.API_BASE_URL;

function generateRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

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

test('Create and Delete Article', async ({ request }) => {
  //validate environment varibles
  // const email = process.env.API_EMAIL;
  // const password = process.env.API_PASSWORD;
  const articleTitle = `testing${generateRandomNumber(1000, 9999)}`;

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

test('Create and Update and Delete Article', async ({ request }) => {
  if (!email || !password) {
    throw new Error('API credentials are missing in .env file');
  }
  //Create Article Request
  const tokenResponse = await request.post(`${baseURL}/api/users/login`, {
    data: { user: { email: email, password: password } },
  });
  const tokenResponseJSON = await tokenResponse.json();
  const authToken = 'Token ' + tokenResponseJSON.user.token;
  const articleTitle = `testing${generateRandomNumber(1000, 9999)}`;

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
  //Update Article Request
  const updatedArticleResponse = await request.put(
    `${baseURL}/api/articles/${slugId}`,
    {
      data: {
        article: {
          title: 'updated ' + articleTitle,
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
  const updatedArticleResponseJSON = await updatedArticleResponse.json();

  expect(updatedArticleResponse.status()).toEqual(200);
  expect(updatedArticleResponseJSON.article.title).toEqual(
    'updated ' + articleTitle,
  );
  // Retrieve the created article using slug
  const newSlugId = updatedArticleResponseJSON.article.slug;
  //Article Request Retreive by newSlugId
  const articleResponse = await request.get(
    baseURL + `/api/articles/${newSlugId}`,
    {
      headers: {
        Authorization: authToken,
      },
    },
  );
  const articleResponseJSON = await articleResponse.json();
  expect(articleResponse.status()).toEqual(200);
  expect(articleResponseJSON.article.title).toEqual('updated ' + articleTitle);
  // Delete Article
  const deleteArticleResponse = await request.delete(
    `${baseURL}/api/articles/${newSlugId}`,
    {
      headers: {
        Authorization: authToken,
      },
    },
  );
  expect(deleteArticleResponse.status()).toEqual(204);
});
