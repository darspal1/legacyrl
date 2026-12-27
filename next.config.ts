import type { NextConfig } from 'next';
import { ROUTES, LOCALES, localizedPath, type PageKey } from './src/lib/routes';

const nextConfig: NextConfig = {
  poweredByHeader: false,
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
    // Slugs cruzados entre idiomas -> URL canónica de ese idioma (308 permanente).
    // Incluye la raíz inglesa: /immobilier -> /inmuebles, /contact -> /contacto…
    for (const key of Object.keys(ROUTES) as PageKey[]) {
      if (key === 'home') continue;
      const allSlugs = new Set(LOCALES.map((l) => ROUTES[key][l]));
      for (const locale of LOCALES) {
        for (const slug of allSlugs) {
          if (slug !== ROUTES[key][locale]) {
            redirects.push({ source: locale === 'en' ? slug : `/${locale}${slug}`, destination: localizedPath(key, locale), permanent: true });
          }
        }
      }
    }
    return redirects;
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()' },
        ],
      },
      {
        // Medios estáticos de public/ (video del hero, póster, og-image…):
        // 7 días de caché con revalidación en segundo plano. Sin esto Next los
        // sirve con max-age=0 y cada visita revalida el video de ~0,9 MB.
        source: '/:path*.(mp4|jpg|jpeg|png|webp|avif|ico)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
        ],
      },
    ];
  },
};

export default nextConfig;
