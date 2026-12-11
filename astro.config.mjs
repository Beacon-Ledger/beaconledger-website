// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.beaconledger.com',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  adapter: vercel(),
  integrations: [
    sitemap({
      // Leave out the hidden /event page (banner QR landing), the form thank-you page (blocked in robots.txt) and
      // business-advisory (redirects to fractional-cfo in vercel.json).
      filter: (page) =>
        !page.endsWith('/thank-you/') &&
        !page.endsWith('/event/') &&
        !page.endsWith('/services/business-advisory/'),
      changefreq: 'weekly',
      priority: 0.7,
    }),
  ],
});