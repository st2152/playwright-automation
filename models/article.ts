export interface ArticleData {
  title: string;
  description: string;
  body: string;
  tagList: string[];
}

export interface ArticleRequest {
  article: ArticleData;
}

export interface Article extends ArticleData {
  slug: string;
}

export interface ArticleResponse {
  article: Article;
}

export interface ArticlesResponse {
  articles: Article[];
  articlesCount: number;
}

export interface UpdateArticleRequest {
  article: Partial<ArticleData>;
}
