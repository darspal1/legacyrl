import type { NextConfig } from 'next';
import { ROUTES, LOCALES, localizedPath, type PageKey } from './src/lib/routes';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'www.weekendinitaly.com' },
      { protocol: 'https', hostname: 'www.fondazionealberodoro.org' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https', hostname: 'www.whitemad.pl' },
    ],
  },
  async redirects() {
    const redirects: { source: string; destination: string; permanent: boolean }[] = [
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/:path*', destination: '/:path*', permanent: true },
    ];
    // Slugs cruzados entre idiomas -> URL canónica de ese idioma (301)
    for (const key of Object.keys(ROUTES) as PageKey[]) {
      if (key === 'home') continue;
      const allSlugs = new Set(LOCALES.map((l) => ROUTES[key][l]));
      for (const locale of ['es', 'fr', 'it'] as const) {
        for (const slug of allSlugs) {
          if (slug !== ROUTES[key][locale]) {
            redirects.push({ source: `/${locale}${slug}`, destination: localizedPath(key, locale), permanent: true });
          }
        }
      }
    }
    return redirects;
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      ],
    }];
  },
};

export default nextConfig;
