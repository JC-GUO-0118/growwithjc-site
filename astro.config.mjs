// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = 'https://www.growwithjc.com';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site,
  devToolbar: {
    enabled: false,
  },
  integrations: [sitemap({ filter: (page) => !page.includes('/courses') })],
});
