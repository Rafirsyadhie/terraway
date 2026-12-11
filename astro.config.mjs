// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // The deployed domain (used for canonical URLs and the sitemap).
  site: 'https://terraway-liart.vercel.app',
  trailingSlash: 'ignore',
  // Passes a parent's scope along with a class prop, so parents can position child components with scoped CSS.
  scopedStyleStrategy: 'class',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
