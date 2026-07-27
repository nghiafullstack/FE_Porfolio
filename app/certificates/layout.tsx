import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/lib/config';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata('/certificates', {
    title: `Chứng chỉ | ${SITE.name}`,
    description:
      'Các chứng chỉ chuyên môn về lập trình web, backend và công nghệ đám mây đã đạt được, kèm liên kết xác thực.',
    keywords: 'chứng chỉ lập trình, certificate developer, portfolio chứng chỉ',
  });
}

export default function CertificatesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
