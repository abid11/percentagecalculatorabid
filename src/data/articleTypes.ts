import type { CalculatorMode } from '../lib/calculator';

export interface ArticleLink {
  label: string;
  href: string;
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface ArticleSection {
  heading: string;
  subheading?: string;
  paragraphs: string[];
  bullets?: string[];
  examples?: WorkedExample[];
  formula?: string;
  inlineLink?: ArticleLink;
}

export interface BlogArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  publishedDate: string;
  readTimeMinutes: number;
  recommendedMode: CalculatorMode;
  recommendedModeLabel: string;
  excerpt: string;
  intro: string[];
  sections: ArticleSection[];
  conclusion: string[];
  relatedSlugs: string[];
}
