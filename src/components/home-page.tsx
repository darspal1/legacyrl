import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '../../i18n-config';
import { getDictionary } from '@/dictionaries';
import { localizedPath, type PageKey } from '@/lib/site';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import HeroVideo from '@/components/hero-video';
import Reveal from '@/components/reveal';

const INDEX: { key: PageKey; imageId: string }[] = [
  { key: 'realEstate', imageId: 'card-inmuebles' },
  { key: 'automobiles', imageId: 'card-automoviles' },
  { key: 'wines', imageId: 'card-vinos' },
  { key: 'founders', imageId: 'card-fundadores' },
  { key: 'direction', imageId: 'card-direccion' },
  { key: 'contact', imageId: 'card-contacto' },
];

export default async function HomePage({ locale }: { locale: Locale }) {
  const dictionary = await getDictionary(locale);
  const s = dictionary.splash;
  const subtitle = s.subtitle.charAt(0) + s.subtitle.slice(1).toLowerCase();
  const items = dictionary.mainMenu.items;
  const t = dictionary.testimonials;

  return (
    <>
      {/* Hero: video yate, contenido CENTRADO */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#10181B] text-[#FAF7F2]">
        <HeroVideo playLabel={s.playVideo} />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,20,20,.55)_0%,rgba(16,20,20,.18)_32%,rgba(16,20,20,.28)_62%,rgba(16,20,20,.72)_100%)]" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,20,20,.42)_0%,transparent_68%)]" />
        <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-24 pt-36 text-center md:px-10">
          <p className="flex items-center justify-center gap-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#E9E1D3]">
            <span aria-hidden className="h-px w-10 bg-[#C8A96A]" />{s.eyebrow}<span aria-hidden className="h-px w-10 bg-[#C8A96A]" />
          </p>
          <h1 className="mt-8 font-headline text-[clamp(3.2rem,10vw,7.5rem)] font-medium leading-[0.98] [text-shadow:0_2px_30px_rgba(0,0,0,.35)]">
            R.L. Legacy S.A.
          </h1>
          <p className="mt-5 font-headline text-[clamp(1.5rem,4vw,2.6rem)] italic leading-snug text-[#F3EDE1] [text-shadow:0_1px_18px_rgba(0,0,0,.4)]">
            {subtitle}
          </p>
          <div className="mx-auto mt-9 max-w-2xl space-y-5 text-[15px] leading-relaxed text-[#FAF7F2]/92 md:text-base [text-shadow:0_1px_12px_rgba(0,0,0,.45)]">
            <p>{s.description1}</p>
            <p>{s.description2}</p>
          </div>
          <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#indice" className="btn-luxury bg-[#FAF7F2] text-[#1C1A17] hover:bg-[#E9E1D3]">{s.enterButton}</a>
            <Link href={localizedPath('contact', locale)} className="btn-luxury border border-[#FAF7F2]/80 text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#1C1A17]">
              {s.contactPrivate}
            </Link>
          </div>
        </div>
      </section>

      {/* Índice editorial 01–06 */}
      <section id="indice" className="mx-auto max-w-[1280px] scroll-mt-20 px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <p className="eyebrow">{s.heritage}</p>
        </Reveal>
        <div className="mt-14 border-t border-border">
          {INDEX.map(({ key, imageId }, i) => {
            const item = items[i];
            const image = PlaceHolderImages.find((p) => p.id === imageId);
            return (
              <Reveal key={key} delay={i * 60}>
                <Link href={localizedPath(key, locale)} className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-border py-7 md:grid-cols-[72px_1fr_320px_40px] md:gap-10 md:py-9">
                  <span className="text-[11px] tracking-[0.24em] text-primary-strong">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-headline text-4xl leading-none transition-colors duration-500 group-hover:text-primary-strong md:text-6xl">{item.title}</span>
                    <span className="mt-2 block text-sm text-muted-foreground">{item.subtitle}</span>
                  </span>
                  {image && (
                    <span className="relative hidden h-[120px] overflow-hidden md:block">
                      <Image src={image.imageUrl} alt={item.title} fill sizes="320px"
                        className="object-cover saturate-[.88] transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]" />
                    </span>
                  )}
                  <span aria-hidden className="font-headline text-3xl text-primary-strong transition-transform duration-700 group-hover:translate-x-1.5">→</span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Manifiesto */}
      <section className="bg-secondary/60 px-5 py-28 text-center md:py-40">
        <Reveal>
          <div aria-hidden className="mx-auto mb-10 h-px w-16 bg-primary" />
          <blockquote className="mx-auto max-w-4xl font-headline text-[clamp(2rem,5.5vw,4rem)] italic leading-tight">
            {s.description2.split(':').pop()?.trim() || s.description2}
          </blockquote>
          <p className="mx-auto mt-10 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{s.heritage}</p>
          <Link href={localizedPath('founders', locale)} className="link-underline mt-8 inline-block text-[11px] font-medium uppercase tracking-[0.22em] text-primary-strong">
            {items[3].title} →
          </Link>
        </Reveal>
      </section>

      {/* Testimonios */}
      <section className="mx-auto max-w-[1280px] px-5 py-24 md:px-10 md:py-36">
        <Reveal className="text-center">
          <h2 className="font-headline text-5xl md:text-6xl">{t.title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{t.subtitle}</p>
        </Reveal>
        <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-4">
          {t.items.map((item, i) => (
            <Reveal key={i} delay={i * 80} className="bg-background">
              <figure className="flex h-full flex-col justify-between p-9">
                <blockquote className="font-headline text-[22px] italic leading-snug">“{item.quote}”</blockquote>
                <figcaption className="mt-10">
                  <p className="text-sm font-medium">{item.author}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{item.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
