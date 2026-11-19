import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { projects } from './src/data/projects.js';

// images de chaque projet, déclarées dans le sitemap (Google Images et moteurs IA multimodaux)
const SITE_URL = 'https://www.brunierobadia.com';
const projectImages = Object.fromEntries(projects.map((p) => [p.slug, (p.allImages?.length ? p.allImages : [p.image]).map((src) => ({ url: SITE_URL + src, title: `${p.client} – ${p.name_fr}` }))]));

export default defineConfig({
  site: 'https://www.brunierobadia.com',
  trailingSlash: 'never',
  devToolbar: { enabled: false },
  // anciennes offres retirées (Performance digitale, puis Brand transformation) : leurs adresses mènent à la page Offres
  redirects: {
    '/offres/performance-digitale': '/offres',
    '/en/offres/performance-digitale': '/en/offres',
    '/offres/brand-transformation': '/offres',
    '/en/offres/brand-transformation': '/en/offres',
  },
  build: { inlineStylesheets: 'always' },
  // NOMIN=1 : construction non compressée, pour lire les traces de performance
  vite: process.env.NOMIN ? { build: { minify: false } } : {},
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'fr',
        locales: {
          fr: 'fr',
          en: 'en',
        },
      },
      serialize(item) {
        // date de mise à jour : signal de fraîcheur pour Google et les IA
        item.lastmod = new Date().toISOString();
        const slug = item.url.match(/\/projets\/([^/]+)\/?$/)?.[1];
        if (slug && projectImages[slug]) item.img = projectImages[slug];
        if (item.url !== 'https://www.brunierobadia.com/' && item.url.endsWith('/')) {
          item.url = item.url.slice(0, -1);
        }
        if (item.links) {
          const cleanLinks = item.links.map((link) => {
            let url = link.url;
            if (url !== 'https://www.brunierobadia.com/' && url.endsWith('/')) {
              url = url.slice(0, -1);
            }
            return { ...link, url };
          });
          const frLink = cleanLinks.find((l) => l.lang === 'fr');
          if (frLink && !cleanLinks.some((l) => l.lang === 'x-default')) {
            cleanLinks.push({ lang: 'x-default', url: frLink.url });
          }
          item.links = cleanLinks;
        }
        return item;
      },
      filter: (page) => !page.includes('/mentions-legales') && !page.includes('/confidentialite'),
    }),
  ],
});
