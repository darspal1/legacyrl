import type { MetadataRoute } from 'next';
import { ROUTES, LOCALES, absoluteUrl, type PageKey } from '@/lib/site';

// Fecha real de la última actualización de contenido (rediseño 2027).
// Actualizar a mano cuando cambie el contenido; nunca usar la fecha del build,
// porque Google ignora lastmod si cambia sin que cambie la página.
const LAST_MODIFIED = '2026-12-27';

const PRIORITY: Record<PageKey, number> = {
  home: 1, realEstate: 0.9, automobiles: 0.9, wines: 0.9, founders: 0.8,
  direction: 0.7, contact: 0.9, governance: 0.8, faq: 0.8, privacy: 0.3, terms: 0.3,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(ROUTES) as PageKey[]).flatMap((key) => {
    const languages: Record<string, string> = { 'x-default': absoluteUrl(key, 'en') };
    for (const l of LOCALES) languages[l] = absoluteUrl(key, l);
    return LOCALES.map((locale) => ({
      url: absoluteUrl(key, locale),
      lastModified: LAST_MODIFIED,
      changeFrequency: (key === 'home' ? 'weekly' : key === 'privacy' || key === 'terms' ? 'yearly' : 'monthly') as MetadataRoute.Sitemap[number]['changeFrequency'],
      priority: PRIORITY[key],
      alternates: { languages },
    }));
  });
}
