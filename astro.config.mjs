import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: put your real domain here (also in src/i18n.ts → SITE.url)
export default defineConfig({
  site: 'https://example.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fa', locales: { fa: 'fa-IR', en: 'en-US' } },
    }),
  ],
});
