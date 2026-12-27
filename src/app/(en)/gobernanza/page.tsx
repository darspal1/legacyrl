import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import HomePage from '@/components/home-page';
import { VerticalPage, FoundersPage, DirectionPage, GovernancePage, FaqPage, ContactPage, LegalPage } from '@/components/section-pages';

export function generateMetadata(): Promise<Metadata> { return pageMetadata('governance', 'en'); }
export default function Page() { return <GovernancePage locale="en" />; }
