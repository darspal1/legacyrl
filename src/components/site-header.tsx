'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Locale } from '../../i18n-config';
import { LOCALES, localizedPath, pageKeyFromPath, type PageKey } from '@/lib/site';

export type NavItem = { key: PageKey; label: string };

export default function SiteHeader({ locale, nav, contactLabel }: { locale: Locale; nav: NavItem[]; contactLabel: string }) {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pageKeyFromPath(pathname) === 'home';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);

  const dark = isHome && !scrolled && !open;
  const currentKey = pageKeyFromPath(pathname);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${dark ? 'text-[#FAF7F2]' : 'bg-[#FAF7F2]/92 text-foreground backdrop-blur-md border-b border-border/70'}`}>
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-6 px-5 md:px-10">
        <Link href={localizedPath('home', locale)} className="font-headline text-[26px] leading-none tracking-wide whitespace-nowrap" aria-label="R.L. Legacy S.A.">
          R.L. Legacy <small className="text-[11px] tracking-[0.18em] align-baseline">S. A.</small>
        </Link>
        <nav className="hidden lg:flex items-center gap-9" aria-label="Principal">
          {nav.map((item) => (
            <Link key={item.key} href={localizedPath(item.key, locale)}
              className={`link-underline text-[11px] font-medium uppercase tracking-[0.2em] ${currentKey === item.key ? 'text-primary' : ''}`}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-7">
          <nav className="flex items-center gap-2 text-[11px] tracking-[0.18em]" aria-label="Language">
            {LOCALES.map((l, i) => (
              <span key={l} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden className="opacity-40">|</span>}
                <Link href={localizedPath(currentKey, l)} hrefLang={l} aria-current={l === locale ? 'true' : undefined}
                  className={l === locale ? 'text-primary font-semibold' : 'opacity-80 hover:opacity-100'}>
                  {l.toUpperCase()}
                </Link>
              </span>
            ))}
          </nav>
          <Link href={localizedPath('contact', locale)}
            className={`inline-flex h-11 items-center px-6 text-[11px] font-medium uppercase tracking-[0.22em] border transition-colors duration-500 ${dark ? 'border-[#FAF7F2]/70 hover:bg-[#FAF7F2] hover:text-[#1C1A17]' : 'border-foreground/70 hover:bg-foreground hover:text-[#FAF7F2]'}`}>
            {contactLabel}
          </Link>
        </div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu"
          className="lg:hidden flex h-11 w-11 flex-col items-center justify-center gap-[7px]">
          <span className={`block h-px w-7 bg-current transition-transform duration-500 ${open ? 'translate-y-[8px] rotate-45' : ''}`} />
          <span className={`block h-px w-7 bg-current transition-opacity duration-500 ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-px w-7 bg-current transition-transform duration-500 ${open ? '-translate-y-[8px] -rotate-45' : ''}`} />
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-[#FAF7F2] text-foreground border-t border-border/70 max-h-[calc(100dvh-72px)] overflow-y-auto">
          <nav className="px-6 py-8 flex flex-col" aria-label="Menu">
            {nav.map((item, i) => (
              <Link key={item.key} href={localizedPath(item.key, locale)} className="flex items-baseline gap-5 border-b border-border/60 py-4">
                <span className="text-[11px] tracking-[0.2em] text-primary-strong">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-headline text-3xl">{item.label}</span>
              </Link>
            ))}
            <Link href={localizedPath('contact', locale)} className="flex items-baseline gap-5 border-b border-border/60 py-4">
              <span className="text-[11px] tracking-[0.2em] text-primary-strong">06</span>
              <span className="font-headline text-3xl">{contactLabel}</span>
            </Link>
            <div className="flex gap-6 pt-7 text-[12px] tracking-[0.2em]">
              {LOCALES.map((l) => (
                <Link key={l} href={localizedPath(currentKey, l)} hrefLang={l} className={l === locale ? 'text-primary font-semibold' : ''}>{l.toUpperCase()}</Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
