import { notFound } from 'next/navigation';
import type { Locale } from '../../../i18n-config';
import RootShell from '@/components/root-shell';

export function generateStaticParams() {
  return [{ lang: 'es' }, { lang: 'fr' }, { lang: 'it' }];
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!['es', 'fr', 'it'].includes(lang)) notFound();
  return <RootShell locale={lang as Locale}>{children}</RootShell>;
}
