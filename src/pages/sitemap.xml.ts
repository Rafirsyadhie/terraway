import type { APIRoute } from 'astro';
import { articles } from '../data/articles';
import { destinations } from '../data/destinations';
import { journeys } from '../data/journeys';

/** Static sitemap built from the same data that generates the pages, so it can never list a missing route. */
export const GET: APIRoute = ({ site }) => {
  const paths = [
    '/',
    '/destinations',
    '/journeys',
    '/experiences',
    '/our-story',
    '/journal',
    '/contact',
    '/credits',
    ...destinations.map((d) => `/destinations/${d.slug}`),
    ...journeys.map((j) => `/journeys/${j.slug}`),
    ...articles.map((a) => `/journal/${a.slug}`),
  ];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
