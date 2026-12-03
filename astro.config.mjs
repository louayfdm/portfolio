import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` to your real domain once it is connected in Vercel.
export default defineConfig({
  site: 'https://louay-portfolio.vercel.app',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  // Confidential case studies stay out of the sitemap (their lock pages are noindex too).
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } }, filter: (page) => !/\/work\/inscribe/.test(page) })],
});
