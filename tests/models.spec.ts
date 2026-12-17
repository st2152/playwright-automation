import { test, expect } from '@playwright/test';

import {
  ArticleRequest,
  ArticleResponse,
  UpdateArticleRequest,
} from '../models/article';

import { LoginRequest } from '../models/auth';
import { TagsResponse } from '../models/tags';

import { env } from '../config/env';

test('Verify Article Request model', () => {
  const request: ArticleRequest = {
    article: {
      title: 'Learning Playwright',
      description: 'API Testing',
      body: 'My first DSL framework',
      tagList: ['Playwright', 'TypeScript'],
    },
  };

  expect(request.article.title).toBe('Learning Playwright');
  expect(request.article.tagList).toHaveLength(2);
});

test('Verify Article Response model', () => {
  const response: ArticleResponse = {
    article: {
      title: 'Learning Playwright',
      description: 'API Testing',
      body: 'My first DSL framework',
      tagList: [],
      slug: 'learning-playwright-123',
    },
  };

  expect(response.article.slug).toBeTruthy();
});

test('Verify Update Article model', () => {
  const request: UpdateArticleRequest = {
    article: {
      title: 'Updated Article',
    },
  };

  expect(request.article.title).toBe('Updated Article');
});

test('Verify Login Request model', () => {
  const request: LoginRequest = {
    user: {
      email: env.email,
      password: env.password,
    },
  };

  expect(request.user.email).toBeTruthy();
  expect(request.user.password).toBeTruthy();
});

test('Verify Tags Response model', () => {
  const response: TagsResponse = {
    tags: ['Test', 'Playwright', 'Automation'],
  };

  expect(response.tags).toContain('Test');
});
