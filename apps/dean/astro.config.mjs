import sitemap from '@astrojs/sitemap';
import { markdown, vite } from '@blog/core/markdown';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dinh144.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown,
  vite,
  integrations: [sitemap({ i18n: { defaultLocale: 'vi', locales: { vi: 'vi-VN', en: 'en-GB' } } })],
});
