import { defineConfig } from 'astro/config';
import trustKit, { datesPages } from './src/integrations/trust-kit.mjs';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  trailingSlash: 'always',  site: 'https://mydebtpayoff.com',
  integrations: [
    trustKit({ lang: 'en', siteUrl: 'https://mydebtpayoff.com', siteName: 'My Debt Payoff', founded: '2026-06-27', about: '/about/', method: '/methodology/' }), react(),
    // /embed/ : page d'iframe en noindex, hors sitemap
    sitemap({
      filter: (page) => !new URL(page).pathname.startsWith('/embed/'),
      // trust-kit (déclaré avant) a daté chaque page par git : même date que la page affiche.
      serialize: (item) => {
        const d = datesPages.get(new URL(item.url).pathname);
        return d ? { ...item, lastmod: d } : item;
      },
    })],
  vite: {
    plugins: [tailwindcss()],
  },
});
