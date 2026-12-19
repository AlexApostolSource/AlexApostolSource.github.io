import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Cambia esto por tu dominio definitivo: lo usan el sitemap, el RSS y las etiquetas canonical.
  site: 'https://alexapostolsource.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { themes: { light: 'github-light-high-contrast', dark: 'github-dark' } },
  },
});
