// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set this to the real domain once the site is deployed (used for canonical URLs and the sitemap).
  site: 'https://terraway.example',
  trailingSlash: 'ignore',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
