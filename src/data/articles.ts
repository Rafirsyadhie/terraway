import type { PhotoKey } from '../lib/photos';

export const articleCategories = [
  { slug: 'travel-guides', name: 'Travel Guides' },
  { slug: 'destinations', name: 'Destinations' },
  { slug: 'culture-heritage', name: 'Culture & Heritage' },
  { slug: 'adventure-stories', name: 'Adventure Stories' },
  { slug: 'travel-tips', name: 'Travel Tips' },
] as const;

export type ArticleCategory = (typeof articleCategories)[number]['slug'];

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'photo'; photo: PhotoKey }
  /** a short margin note in the field-notebook style */
  | { type: 'note'; label: string; text: string }
  /** the best-months calendar for every destination */
  | { type: 'seasons' };

export interface Article {
  slug: string;
  title: string;
  dek: string;
  category: ArticleCategory;
  /** ISO date */
  date: string;
  hero: PhotoKey;
  /** destination slugs the article relates to */
  destinations: string[];
  featured?: boolean;
  body: Block[];
}

export const articleCategoryName = (slug: ArticleCategory) => articleCategories.find((c) => c.slug === slug)!.name;

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Reading time at 220 words a minute, rounded up, never below one minute. */
export function readingTime(article: Article): number {
  const words = article.body
    .map((b) => (b.type === 'list' ? b.items.join(' ') : 'text' in b ? b.text : ''))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export { articles } from './articles-content';
