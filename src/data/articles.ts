import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';
import type { BlogArticle } from './articleTypes';

export type { ArticleLink, ArticleSection, BlogArticle, WorkedExample } from './articleTypes';

export const ALL_ARTICLES: BlogArticle[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export const ARTICLE_CATEGORIES: string[] = Array.from(
  new Set(ALL_ARTICLES.map((article) => article.category))
);

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return ALL_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedArticles(article: BlogArticle): BlogArticle[] {
  return article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((item): item is BlogArticle => Boolean(item));
}
