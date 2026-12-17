import { test, expect } from '../utils/fixtures';
import { AuthAPI } from '../drivers/auth-api';
import { ArticleAPI } from '../drivers/article-api';
import { randomUUID } from 'node:crypto';

import type { ArticleData, ArticleResponse } from '../models/article';

test.describe('Article API Driver', () => {
  test('Verify create article with valid data', async ({ api }) => {
    const authAPI = new AuthAPI(api);
    const token = await authAPI.login();

    const articleAPI = new ArticleAPI(api, token);

    const articleData: ArticleData = {
      title: `Testing-${randomUUID()}`,
      description: 'API Automation Testing',
      body: 'Building a DSL Framework',
      tagList: [],
    };

    let slug: string | undefined;

    try {
      const response = await articleAPI.createArticle(articleData);

      expect(response.status()).toBe(201);

      const responseBody: ArticleResponse = await response.json();

      slug = responseBody.article.slug;

      expect(slug).toBeTruthy();

      expect(responseBody.article.title).toBe(articleData.title);

      expect(responseBody.article.description).toBe(articleData.description);

      expect(responseBody.article.body).toBe(articleData.body);

      expect(responseBody.article.tagList).toEqual(articleData.tagList);

      console.log('Article created successfully');
      console.log('Article slug:', slug);
    } finally {
      // Temporary cleanup until we implement deleteArticle()
      if (slug) {
        const deleteResponse = await api
          .path(`/articles/${encodeURIComponent(slug)}`)
          .headers({
            Authorization: `Token ${token}`,
          })
          .delete();

        expect(deleteResponse.status()).toBe(204);

        console.log('Test article cleaned up');
      }
    }
  });

  test('Verify create article without title', async ({ api }) => {
    const authAPI = new AuthAPI(api);
    const token = await authAPI.login();

    const articleAPI = new ArticleAPI(api, token);

    const articleData: ArticleData = {
      title: '',
      description: 'API Testing',
      body: 'Negative Testing',
      tagList: [],
    };

    const response = await articleAPI.createArticle(articleData);

    // Clean up if the API unexpectedly creates an article.
    if (response.status() === 201) {
      const result: ArticleResponse = await response.json();

      await api
        .path(`/articles/${encodeURIComponent(result.article.slug)}`)
        .headers({ Authorization: `Token ${token}` })
        .delete();
    }

    console.log('Missing title status:', response.status());

    expect(response.status()).toBe(422);
  });

  test('Verify create article without valid authentication', async ({
    api,
  }) => {
    const articleAPI = new ArticleAPI(api, 'invalid-token');

    const articleData: ArticleData = {
      title: `Unauthorized-${randomUUID()}`,
      description: 'API Testing',
      body: 'Authentication Negative Testing',
      tagList: [],
    };

    const response = await articleAPI.createArticle(articleData);

    console.log('Invalid token status:', response.status());

    expect(response.status()).toBe(401);
  });
});
