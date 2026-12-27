import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '../../i18n-config';
import { getDictionary } from '@/dictionaries';
import { breadcrumbJsonLd, localizedPath, serviceJsonLd, type PageKey } from '@/lib/site';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Reveal from '@/components/reveal';
import ContactForm from '@/components/contact-form';

type Dict = Awaited<ReturnType<typeof getDictionary>>;

function JsonLd({ data }: { data: object | null }) {
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

function PageHero({ locale, title, hero, imageId, alt }: { locale: Locale; title: string; hero?: string; imageId?: string; alt: string }) {
  const image = imageId ? PlaceHolderImages.find((p) => p.id === imageId) : undefined;
  return (
    <section className="pt-[72px]">
      <div className="mx-auto max-w-[1280px] px-5 pb-12 pt-16 md:px-10 md:pb-16 md:pt-24">
        <p className="eyebrow">R.L. Legacy S. A.</p>
        <h1 className="mt-5 font-headline text-[clamp(3rem,8vw,6rem)] font-medium leading-[0.98]">{title}</h1>
        {hero && <p className="mt-6 max-w-2xl font-headline text-3xl italic leading-snug text-muted-foreground md:text-4xl">{hero}</p>}
      </div>
      {image && (
        <div className="relative mx-auto aspect-[16/10] max-w-[1280px] overflow-hidden px-0 md:aspect-[21/9] md:px-10">
          <div className="relative h-full w-full overflow-hidden">
            <Image src={image.imageUrl} alt={alt} fill priority sizes="(max-width:1280px) 100vw, 1280px" className="object-cover saturate-[.88]" />
          </div>
        </div>
      )}
      <span className="sr-only">{locale}</span>
    </section>
  );
}

function Intro({ paragraphs }: { paragraphs: (string | undefined)[] }) {
  return (
    <Reveal className="mx-auto max-w-3xl px-5 py-20 text-center md:py-28">
      {paragraphs.filter(Boolean).map((p, i) => (
        <p key={i} className={`${i ? 'mt-6 ' : ''}text-[17px] leading-relaxed text-muted-foreground`}>{p}</p>
      ))}
      <div aria-hidden className="mx-auto mt-14 h-px w-16 bg-primary" />
    </Reveal>
  );
}

function RelatedLinks({ locale, dict, exclude }: { locale: Locale; dict: Dict; exclude: PageKey }) {
  const keys: PageKey[] = ['realEstate', 'automobiles', 'wines', 'founders', 'governance', 'faq', 'contact'];
  const labels: Record<string, string> = {};
  dict.mainMenu.items.forEach((item, i) => { labels[['realEstate','automobiles','wines','founders','direction','contact'][i]] = item.title; });
  labels.governance = dict.footer.governance; labels.faq = dict.footer.faq;
  return (
    <nav aria-label="Related" className="mx-auto max-w-[1280px] px-5 pb-28 md:px-10">
      <div className="flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-10">
        {keys.filter((k) => k !== exclude).map((k) => (
          <Link key={k} href={localizedPath(k, locale)} className="link-underline text-[11px] font-medium uppercase tracking-[0.2em] text-primary-strong">
            {labels[k]} →
          </Link>
        ))}
      </div>
    </nav>
  );
}

type VerticalKey = 'realEstate' | 'automobiles' | 'wines';
const VERTICAL = {
  realEstate: { section: 'realEstatePage', hero: 'hero-inmuebles', services: ['inmuebles-adquisicion','inmuebles-auditoria','inmuebles-restauracion','inmuebles-gestion'], extra: 'architecturalFocus' },
  automobiles: { section: 'automobilesPage', hero: 'hero-automoviles', services: ['auto-adquisicion','auto-certificacion','auto-restauracion','auto-gestion'], extra: 'restorationExcellence' },
  wines: { section: 'winesPage', hero: 'hero-vinos', services: ['vinos-curaduria','vinos-inversion','vinos-bodegas','vinos-custodia'], extra: null },
} as const;

export async function VerticalPage({ locale, pageKey }: { locale: Locale; pageKey: VerticalKey }) {
  const dict = await getDictionary(locale);
  const cfg = VERTICAL[pageKey];
  const t = (dict as unknown as Record<string, any>)[cfg.section];
  const extra = cfg.extra ? t[cfg.extra] : null;
  const pieces = extra ? (extra.properties || extra.cars || []) : [];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(pageKey, locale, t.title)} />
      <JsonLd data={serviceJsonLd(pageKey, locale, t.seo.title.split('|')[0].trim(), t.seo.description)} />
      <PageHero locale={locale} title={t.title} hero={t.hero} imageId={cfg.hero} alt={t.title} />
      <Intro paragraphs={[t.intro1, t.intro2]} />
      <section className="mx-auto max-w-[1280px] px-5 pb-24 md:px-10 md:pb-32">
        <Reveal><h2 className="font-headline text-5xl md:text-6xl">{t.servicesTitle}</h2></Reveal>
        <div className="mt-14 border-t border-border">
          {t.services.map((service: any, i: number) => {
            const image = PlaceHolderImages.find((p) => p.id === cfg.services[i]);
            return (
              <Reveal key={service.title} delay={i * 60}>
                <article className="grid gap-6 border-b border-border py-10 md:grid-cols-[72px_1fr_1fr_300px] md:items-center md:gap-10">
                  <span className="text-[11px] tracking-[0.24em] text-primary-strong">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-headline text-4xl leading-tight">{service.title}</h3>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">{service.description}</p>
                  {image && (
                    <span className="group relative block aspect-[4/3] overflow-hidden">
                      <Image src={image.imageUrl} alt={service.title} fill sizes="300px" className="object-cover saturate-[.88] transition-transform duration-[1200ms] group-hover:scale-[1.04]" />
                    </span>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
      {extra && (
        <section className="bg-secondary/50 py-24 md:py-32">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10">
            <Reveal>
              <h2 className="font-headline text-5xl md:text-6xl">{extra.title}</h2>
              <p className="mt-6 max-w-3xl text-[16px] leading-relaxed text-muted-foreground">{extra.intro}</p>
            </Reveal>
            <div className="mt-16 grid gap-x-12 gap-y-16 md:grid-cols-2">
              {pieces.map((piece: any, i: number) => {
                const image = PlaceHolderImages.find((p) => p.id === piece.imageId);
                return (
                  <Reveal key={piece.name} delay={(i % 2) * 90}>
                    <article>
                      {image && (
                        <div className="group relative aspect-[16/10] overflow-hidden">
                          <Image src={image.imageUrl} alt={piece.name} fill sizes="(max-width:768px) 100vw, 600px" className="object-cover saturate-[.88] transition-transform duration-[1200ms] group-hover:scale-[1.04]" />
                        </div>
                      )}
                      <h3 className="mt-7 font-headline text-4xl">{piece.name}</h3>
                      {piece.location && <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-primary-strong">{piece.location}</p>}
                      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{piece.description}</p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}
      <div className="pt-20"><RelatedLinks locale={locale} dict={dict} exclude={pageKey} /></div>
    </>
  );
}

export async function FoundersPage({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const t = dict.foundersPage;
  const imageIds: Record<string, string> = { 'Daniel Beniamino Rozúa': 'founder-daniel', 'Clément Lafayette': 'founder-clement' };
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('founders', locale, t.title)} />
      <PageHero locale={locale} title={t.title} hero={t.hero} imageId="hero-fundadores" alt={t.title} />
      <Intro paragraphs={[t.intro1, t.intro2]} />
      <section className="mx-auto grid max-w-[1280px] gap-x-16 gap-y-20 px-5 pb-28 md:grid-cols-2 md:px-10">
        {t.founders.map((founder, i) => {
          const image = PlaceHolderImages.find((p) => p.id === imageIds[founder.name]);
          return (
            <Reveal key={founder.name} delay={i * 100}>
              <article>
                {image && (
                  <div className="relative aspect-[4/5] max-w-[440px] overflow-hidden">
                    <Image src={image.imageUrl} alt={founder.name} fill sizes="440px" className="object-cover object-top saturate-[.82]" />
                  </div>
                )}
                <h2 className="mt-8 font-headline text-5xl leading-tight">{founder.name}</h2>
                <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-primary-strong">{founder.title} · {founder.country}</p>
                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{founder.description}</p>
              </article>
            </Reveal>
          );
        })}
      </section>
      <RelatedLinks locale={locale} dict={dict} exclude="founders" />
    </>
  );
}

export async function DirectionPage({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const t = dict.directionPage;
  const leadership = (t as any).leadership as { name: string; title: string; description: string };
  const images: Record<string, string> = {
    'Facundo Stirling Ruaulth': 'director-facundo-stirling',
    'Victoria Spencer & Associates': 'director-victoria-spencer',
    'Victoria Spencer & Asociados': 'director-victoria-spencer',
    'Victoria Spencer & Associés': 'director-victoria-spencer',
    'Victoria Spencer & Associati': 'director-victoria-spencer',
    'Knight Frank S.A.': 'direccion-europa',
  };
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('direction', locale, t.title)} />
      <PageHero locale={locale} title={t.title} hero={t.hero} imageId="hero-direccion" alt={t.title} />
      <Intro paragraphs={[t.intro1, t.intro2]} />
      {/* Subdirector de la firma (general) */}
      <section className="mx-auto max-w-[1280px] px-5 pb-24 md:px-10">
        <Reveal>
          <article className="grid items-center gap-10 border-y border-border py-14 md:grid-cols-[320px_1fr] md:gap-16">
            <div className="relative aspect-[4/5] max-w-[320px] overflow-hidden">
              <Image src="/daniel-rozua-2026.jpg" alt={leadership.name} fill sizes="320px" className="object-cover object-top saturate-[.85]" />
            </div>
            <div>
              <p className="eyebrow">{leadership.title}</p>
              <h2 className="mt-4 font-headline text-6xl leading-none">{leadership.name}</h2>
              <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">{leadership.description}</p>
            </div>
          </article>
        </Reveal>
      </section>
      <section className="mx-auto grid max-w-[1280px] gap-x-14 gap-y-16 px-5 pb-28 md:grid-cols-3 md:px-10">
        {t.regions.filter((r) => r.id !== 'default').map((region: any, i: number) => {
          const people = region.id === 'south-america'
            ? [{ name: region.subDirector, label: region.subDirectorLabel, description: region.subDirectorDescription }]
            : [{ name: region.director, label: region.directorLabel, description: region.directorDescription || region.description }];
          return (
            <Reveal key={region.id} delay={i * 80}>
              <article className="border-t border-border pt-8">
                <h2 className="font-headline text-4xl">{region.title}</h2>
                {people.map((person: any) => {
                  const image = PlaceHolderImages.find((p) => p.id === images[person.name]);
                  return (
                    <div key={person.name} className="mt-8">
                      {image && (
                        <div className="relative aspect-[4/5] max-w-[240px] overflow-hidden">
                          <Image src={image.imageUrl} alt={person.name} fill sizes="240px" className="object-cover object-top saturate-[.85]" />
                        </div>
                      )}
                      <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-primary-strong">{person.label?.replace(/:$/, '')}</p>
                      <h3 className="mt-2 font-headline text-3xl leading-tight">{person.name}</h3>
                      {person.description && <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">{person.description}</p>}
                    </div>
                  );
                })}
              </article>
            </Reveal>
          );
        })}
      </section>
      <RelatedLinks locale={locale} dict={dict} exclude="direction" />
    </>
  );
}

export async function GovernancePage({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const t = dict.governancePage;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('governance', locale, t.title)} />
      <PageHero locale={locale} title={t.title} alt={t.title} />
      <Intro paragraphs={[t.intro, dict.splash.heritage]} />
      <section className="mx-auto max-w-[1280px] px-5 pb-24 md:px-10">
        <div className="border-t border-border">
          {t.principles.map((principle, i) => (
            <Reveal key={principle.title} delay={i * 50}>
              <article className="grid gap-4 border-b border-border py-10 md:grid-cols-[72px_1fr_1.4fr] md:gap-10">
                <span className="text-[11px] tracking-[0.24em] text-primary-strong">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="font-headline text-4xl leading-tight">{principle.title}</h2>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{principle.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mx-auto max-w-3xl py-24 text-center">
          <h2 className="font-headline text-5xl">{t.supervisionTitle}</h2>
          <p className="mt-6 text-[16px] leading-relaxed text-muted-foreground">{t.supervisionText}</p>
        </Reveal>
      </section>
      <RelatedLinks locale={locale} dict={dict} exclude="governance" />
    </>
  );
}

export async function FaqPage({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const t = dict.faqPage;
  const faqJsonLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: t.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  };
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('faq', locale, t.title)} />
      <JsonLd data={faqJsonLd} />
      <PageHero locale={locale} title={t.title} alt={t.title} />
      <Intro paragraphs={[t.intro]} />
      <section className="mx-auto max-w-4xl px-5 pb-28">
        {t.faqs.map((faq, i) => (
          <Reveal key={faq.question} delay={i * 40}>
            <details className="group border-b border-border py-7" open={i < 2}>
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 font-headline text-3xl leading-tight marker:hidden">
                {faq.question}
                <span aria-hidden className="text-primary-strong transition-transform duration-500 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">{faq.answer}</p>
            </details>
          </Reveal>
        ))}
      </section>
      <RelatedLinks locale={locale} dict={dict} exclude="faq" />
    </>
  );
}

export async function ContactPage({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);
  const t = dict.contactPage;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('contact', locale, t.title)} />
      <PageHero locale={locale} title={t.title} hero={t.hero} imageId="hero-contacto" alt={t.title} />
      <Intro paragraphs={[t.intro]} />
      <section className="mx-auto max-w-3xl px-5 pb-28">
        <ContactForm form={t.form} />
        <div className="mt-14 border-t border-border pt-8 text-center text-xs leading-relaxed text-muted-foreground">
          <p>{t.confidentialityNotice1}</p>
          <p className="mt-2">{t.confidentialityNotice2}</p>
        </div>
      </section>
      <RelatedLinks locale={locale} dict={dict} exclude="contact" />
    </>
  );
}

export async function LegalPage({ locale, pageKey }: { locale: Locale; pageKey: 'privacy' | 'terms' }) {
  const dict = await getDictionary(locale);
  const t = pageKey === 'privacy' ? dict.privacyPage : dict.termsPage;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(pageKey, locale, t.title)} />
      <PageHero locale={locale} title={t.title} alt={t.title} />
      <section className="mx-auto max-w-3xl px-5 pb-28 pt-4">
        <p className="text-[16px] leading-relaxed text-muted-foreground">{t.intro}</p>
        {t.sections.map((section) => (
          <article key={section.title} className="mt-12 border-t border-border pt-10">
            <h2 className="font-headline text-4xl">{section.title}</h2>
            <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed text-muted-foreground">{section.content}</p>
          </article>
        ))}
      </section>
      <RelatedLinks locale={locale} dict={dict} exclude={pageKey} />
    </>
  );
}
