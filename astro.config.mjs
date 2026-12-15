// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';

// Every public page is prerendered to static HTML (fast + free on Cloudflare).
// Only the Keystatic admin (/keystatic) and its API run on demand.
export default defineConfig({
  site: 'https://stockyardvfx.com',
  trailingSlash: 'ignore',
  output: 'static',
  session: false, // no KV needed; Keystatic uses GitHub OAuth cookies
  adapter: cloudflare({ imageService: 'compile' }),
  integrations: [
    react(),
    markdoc(),
    keystatic(),
    sitemap({ filter: (page) => !page.includes('/keystatic') && !page.includes('/lab') }),
  ],
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  vite: {
    plugins: [
      {
        // Keystatic's API imports `cookie` (CommonJS). Cloudflare's workerd runtime only runs ESM,
        // so pre-bundle it for the server environment.
        name: 'stockyard:prebundle-cjs',
        configEnvironment(name) {
          if (name === 'ssr') return { optimizeDeps: { include: ['cookie'] } };
        },
      },
    ],
  },
});
