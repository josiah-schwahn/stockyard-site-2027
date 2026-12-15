import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'stockyard-site-2027', // must match the Worker name in the Cloudflare dashboard
    compatibilityDate: '2026-12-15',
  },
});
