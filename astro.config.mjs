import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://azraa.org',
  trailingSlash: 'never',
  compressHTML: true,
  integrations: [sitemap()],
});
