import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { locales } from './src/i18n/locales.ts';

// Production base URL — change here when the final domain is confirmed.
export const SITE_URL = 'https://cmendm.com';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      // Truthful lastmod: command pages carry their guide's `updated` date
      // guides updated in the 2026-12-10 audit pass carry that date site-wide.
      serialize(item) {
        item.lastmod = '2026-12-10';
        return item;
      },
      i18n: {
        defaultLocale: 'en',
        locales: Object.fromEntries(locales.map((l) => [l.code, l.code])),
      },
    }),
  ],
});
