import type { Metadata } from 'next';
import type { Locale } from '../../i18n-config';
import { getDictionary } from '@/dictionaries';
import { SITE_URL, LOCALES, absoluteUrl, OG_LOCALE, type PageKey } from './routes';

export const SITE_NAME = 'R.L. Legacy S.A.';
export { SITE_URL, ROUTES, LOCALES, localizedPath, absoluteUrl, pageKeyFromPath, type PageKey } from './routes';

const SEO_SECTION: Record<Exclude<PageKey, 'home'>, string> = {
  realEstate: 'realEstatePage', automobiles: 'automobilesPage', wines: 'winesPage',
  founders: 'foundersPage', direction: 'directionPage', contact: 'contactPage',
  governance: 'governancePage', faq: 'faqPage', privacy: 'privacyPage', terms: 'termsPage',
};

export async function pageMetadata(key: PageKey, locale: Locale): Promise<Metadata> {
  const dictionary = await getDictionary(locale);
  const seo = key === 'home'
    ? dictionary.splash.seo
    : (dictionary as unknown as Record<string, { seo: { title: string; description: string } }>)[SEO_SECTION[key]].seo;
  const languages: Record<string, string> = { 'x-default': absoluteUrl(key, 'en') };
  for (const l of LOCALES) languages[l] = absoluteUrl(key, l);
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: absoluteUrl(key, locale), languages },
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      url: absoluteUrl(key, locale),
      siteName: SITE_NAME,
      title: seo.title,
      description: seo.description,
      images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: 'R.L. Legacy S.A. — Private Investment Firm' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [`${SITE_URL}/og-image.jpg`],
    },
    robots: {
      index: true, follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    // verification: { google: 'CODIGO_DE_SEARCH_CONSOLE' }, // pendiente: código real
  };
}

export const HERITAGE_EN =
  'R.L. Legacy S.A. is a private investment firm founded in Italy more than 30 years ago, ' +
  'specialising in tangible assets: historic real estate, collectible automobiles and fine wines. ' +
  'It preserves generational wealth with discretion and excellence.';

/** Organization + WebSite + people. Facts only: no invented profiles or founding date. */
export function organizationJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FinancialService',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: 'Legacy RL',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.png`,
        image: `${SITE_URL}/og-image.jpg`,
        description: HERITAGE_EN,
        slogan: 'True luxury does not shout, it whispers',
        foundingLocation: { '@type': 'Country', name: 'Italy' },
        email: 'private@rozualafayette.com',
        founder: [
          { '@id': `${SITE_URL}/#daniel-beniamino-rozua` },
          { '@id': `${SITE_URL}/#clement-lafayette` },
        ],
        employee: [{ '@id': `${SITE_URL}/#daniel-rozua` }],
        areaServed: [
          { '@type': 'Country', name: 'Italy' },
          { '@type': 'Country', name: 'Spain' },
          { '@type': 'Country', name: 'France' },
          { '@type': 'Continent', name: 'Europe' },
          { '@type': 'Continent', name: 'South America' },
          { '@type': 'Continent', name: 'North America' },
        ],
        serviceType: [
          'Private Investment Management', 'Wealth Preservation', 'Tangible Asset Investment',
          'Historic Real Estate Investment', 'Collectible Automobiles Investment', 'Fine Wine Investment',
        ],
        knowsAbout: [
          'Historic real estate', 'Collectible automobiles', 'Investment-grade fine wines',
          'Generational wealth preservation', 'Family legacies', 'Tangible asset investment',
          'Founded in Italy more than 30 years ago',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Investment Services',
          itemListElement: (['realEstate', 'automobiles', 'wines'] as PageKey[]).map((k) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: { realEstate: 'Historic Real Estate Investment', automobiles: 'Collectible Automobiles Investment', wines: 'Fine Wine Investment' }[k as string],
              url: absoluteUrl(k, locale),
              provider: { '@id': `${SITE_URL}/#organization` },
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: HERITAGE_EN,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: ['en', 'es', 'fr', 'it'],
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#daniel-beniamino-rozua`,
        name: 'Daniel Beniamino Rozúa',
        jobTitle: 'Founder',
        description: 'Founder of R.L. Legacy S.A. Automotive & Electronics Engineer.',
        worksFor: { '@id': `${SITE_URL}/#organization` },
        nationality: { '@type': 'Country', name: 'Italy' },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#clement-lafayette`,
        name: 'Clément Lafayette',
        jobTitle: 'Founder',
        description: 'Founder of R.L. Legacy S.A. BIM Architecture Specialist.',
        worksFor: { '@id': `${SITE_URL}/#organization` },
        nationality: { '@type': 'Country', name: 'France' },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#daniel-rozua`,
        name: 'Daniel Rozúa',
        jobTitle: 'Deputy Director',
        description:
          'Deputy Director of R.L. Legacy S.A., the private investment firm founded in Italy more than 30 years ago. ' +
          'He works alongside the founders in the general management of the firm, coordinating its historic real estate, ' +
          'collectible automobile and fine wine divisions. Son of the firm\u2019s founder, Daniel Beniamino Rozúa.',
        image: `${SITE_URL}/daniel-rozua-2026.jpg`,
        worksFor: { '@id': `${SITE_URL}/#organization` },
        parent: { '@id': `${SITE_URL}/#daniel-beniamino-rozua` },
      },
    ],
  };
}

export function breadcrumbJsonLd(key: PageKey, locale: Locale, label: string) {
  if (key === 'home') return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: absoluteUrl('home', locale) },
      { '@type': 'ListItem', position: 2, name: label, item: absoluteUrl(key, locale) },
    ],
  };
}

export function serviceJsonLd(key: PageKey, locale: Locale, name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: absoluteUrl(key, locale),
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: [{ '@type': 'Continent', name: 'Europe' }, { '@type': 'Continent', name: 'South America' }, { '@type': 'Continent', name: 'North America' }],
  };
}
