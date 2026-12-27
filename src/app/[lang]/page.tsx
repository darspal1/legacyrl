import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import HomePage from '@/components/home-page';
import { VerticalPage, FoundersPage, DirectionPage, GovernancePage, FaqPage, ContactPage, LegalPage } from '@/components/section-pages';

import { notFound } from 'next/navigation';
import type { Locale } from '../../../i18n-config';
type Props = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata('home', (['es','fr','it'].includes(lang) ? lang : 'es') as Locale);
}
export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!['es','fr','it'].includes(lang)) notFound();
  return <HomePage locale={lang as Locale} />;
}
