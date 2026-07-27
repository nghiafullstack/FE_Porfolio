import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/lib/config';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata('/contact', {
    title: `Liên hệ | ${SITE.name}`,
    description:
      'Liên hệ hợp tác phát triển website, web app và hệ thống backend. Phản hồi trong vòng 24 giờ.',
    keywords: 'liên hệ freelancer, thuê lập trình viên fullstack, thiết kế website',
  });
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
