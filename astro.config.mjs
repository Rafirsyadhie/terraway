// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set this to the real domain once the site is deployed (used for canonical URLs and the sitemap).
  site: 'https://terraway.example',
  trailingSlash: 'ignore',
  // Passes a parent's scope along with a class prop, so parents can position child components with scoped CSS.
  scopedStyleStrategy: 'class',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
