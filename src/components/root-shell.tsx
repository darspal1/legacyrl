import Link from 'next/link';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import type { Locale } from '../../i18n-config';
import { getDictionary } from '@/dictionaries';
import { localizedPath, organizationJsonLd, type PageKey } from '@/lib/site';
import SiteHeader from '@/components/site-header';
import '../app/globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'],
  variable: '--font-cormorant', display: 'swap',
});
const inter = Inter({
  subsets: ['latin'], weight: ['400', '500', '600'],
  variable: '--font-inter', display: 'swap',
});

const NAV_KEYS: PageKey[] = ['realEstate', 'automobiles', 'wines', 'founders', 'direction'];

export default async function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const dictionary = await getDictionary(locale);
  const menuByHref = new Map(dictionary.mainMenu.items.map((i) => [i.href, i.title]));
  const nav = NAV_KEYS.map((key) => ({
    key,
    label: menuByHref.get(localizedPath(key, locale).replace(`/${locale}`, '')) || key,
  }));
  const contactItem = dictionary.mainMenu.items[dictionary.mainMenu.items.length - 1];
  const f = dictionary.footer;
  const footerLinks: { key: PageKey; label: string }[] = [
    { key: 'governance', label: f.governance },
    { key: 'faq', label: f.faq },
    { key: 'privacy', label: f.privacy },
    { key: 'terms', label: f.terms },
    { key: 'contact', label: f.contact },
  ];

  return (
    <html lang={locale} className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd(locale)) }} />
        <SiteHeader locale={locale} nav={nav} contactLabel={contactItem.title} />
        <main>{children}</main>
        <footer className="border-t border-border/80 bg-background">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10 py-16">
            <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-headline text-3xl">R.L. Legacy <small className="text-[11px] tracking-[0.18em]">S. A.</small></p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{dictionary.splash.heritage}</p>
              </div>
              <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer">
                {footerLinks.map((l) => (
                  <Link key={l.key} href={localizedPath(l.key, locale)} className="link-underline text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground">
                    {l.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="mt-12 flex flex-col gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground md:flex-row md:justify-between">
              <p>{f.copyright.replace('{year}', String(new Date().getFullYear()))}</p>
              <a href="mailto:private@rozualafayette.com" className="link-underline w-fit">private@rozualafayette.com</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
