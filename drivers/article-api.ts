import type { APIResponse } from '@playwright/test';

import { RequestHandler } from '../utils/request-handler';

import type { ArticleData, ArticleRequest } from '../models/article';

export class ArticleAPI {
  constructor(
    private readonly api: RequestHandler,
    private readonly token: string,
  ) {}

  private getAuthHeaders(): Record<string, string> {
    return {
      Authorization: `Token ${this.token}`,
    };
  }

  async createArticle(articleData: ArticleData): Promise<APIResponse> {
    const payload: ArticleRequest = {
      article: articleData,
    };

    return this.api
      .path('/articles/')
      .headers(this.getAuthHeaders())
      .body(payload)
      .post();
  }

  async getArticle(slug: string): Promise<APIResponse> {
    return this.api
      .path(`/articles/${encodeURIComponent(slug)}`)
      .headers(this.getAuthHeaders())
      .get();
  }
}
