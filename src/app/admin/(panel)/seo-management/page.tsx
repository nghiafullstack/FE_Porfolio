import type { Metadata } from 'next';
import SeoManager from '@/features/admin/seo-management/components/SeoManager';

export const metadata: Metadata = { title: 'SEO' };

export default function Page() {
  return <SeoManager />;
}
