import type { Locale } from '../../i18n-config';

export const SITE_URL = 'https://www.rozualafayette.com';
export type PageKey =
  | 'home' | 'realEstate' | 'automobiles' | 'wines' | 'founders'
  | 'direction' | 'contact' | 'governance' | 'faq' | 'privacy' | 'terms';

/** Canonical slugs per locale. English (default) keeps its existing URLs. */
export const ROUTES: Record<PageKey, Record<Locale, string>> = {
  home:        { en: '', es: '', fr: '', it: '' },
  realEstate:  { en: '/inmuebles', es: '/inmuebles', fr: '/immobilier', it: '/immobili' },
  automobiles: { en: '/automoviles', es: '/automoviles', fr: '/automobiles', it: '/automobili' },
  wines:       { en: '/vinos', es: '/vinos', fr: '/vins', it: '/vini' },
  founders:    { en: '/fundadores', es: '/fundadores', fr: '/fondateurs', it: '/fondatori' },
  direction:   { en: '/direccion', es: '/direccion', fr: '/direction', it: '/direzione' },
  contact:     { en: '/contacto', es: '/contacto', fr: '/contact', it: '/contatto' },
  governance:  { en: '/gobernanza', es: '/gobernanza', fr: '/gouvernance', it: '/governance' },
  faq:         { en: '/faq', es: '/faq', fr: '/faq', it: '/faq' },
  privacy:     { en: '/politica-de-privacidad', es: '/politica-de-privacidad', fr: '/politique-de-confidentialite', it: '/politica-sulla-privacy' },
  terms:       { en: '/terminos-y-condiciones', es: '/terminos-y-condiciones', fr: '/conditions-generales', it: '/termini-e-condizioni' },
};

export const LOCALES: Locale[] = ['en', 'es', 'fr', 'it'];
export const OG_LOCALE: Record<Locale, string> = { en: 'en_US', es: 'es_ES', fr: 'fr_FR', it: 'it_IT' };

export function localizedPath(key: PageKey, locale: Locale): string {
  const slug = ROUTES[key][locale];
  if (locale === 'en') return slug || '/';
  return `/${locale}${slug}`;
}

export function absoluteUrl(key: PageKey, locale: Locale): string {
  const p = localizedPath(key, locale);
  return p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}`;
}

/** Reverse lookup used by the language switcher: any localized path -> page key. */
export function pageKeyFromPath(pathname: string): PageKey {
  const clean = pathname.replace(/\/$/, '') || '/';
  for (const key of Object.keys(ROUTES) as PageKey[]) {
    for (const locale of LOCALES) {
      if (localizedPath(key, locale) === clean) return key;
    }
  }
  return 'home';
}

