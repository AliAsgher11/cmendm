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
      // Truthful lastmod: command pages carry their guide's `updated` date
      // (all guides: 2026-12-09 at launch); static pages use the launch date.
      serialize(item) {
        item.lastmod = '2026-12-09';
        return item;
      },
      i18n: {
        defaultLocale: 'en',
        locales: Object.fromEntries(locales.map((l) => [l.code, l.code])),
      },
    }),
  ],
});
