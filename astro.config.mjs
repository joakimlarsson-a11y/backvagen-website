// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Fully static site hosted on GitHub Pages — every page is rendered at build
// time and served as plain HTML. No server, no adapter, no runtime bindings.
export default defineConfig({
  site: 'https://asabackvag.se',
  // Emit `kontakt.html` instead of `kontakt/index.html`. GitHub Pages serves
  // `/kontakt` straight from `kontakt.html`, so our slash-less links resolve
  // without a 301 redirect to `/kontakt/`.
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  integrations: [sitemap()],
});
