import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// For a user site (D3nFaina.github.io) no `base` is needed.
export default defineConfig({
  site: 'https://d3nfaina.github.io',
  integrations: [sitemap({ filter: (page) => !page.includes('/cv-print') && !page.includes('/geo/') })],
});