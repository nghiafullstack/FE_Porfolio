import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { SITE } from '@/lib/config';

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata('/projects', {
    title: `Dự án | ${SITE.name}`,
    description:
      'Danh sách dự án fullstack đã thực hiện: bài toán, giải pháp kỹ thuật, công nghệ sử dụng và bản demo trực tiếp.',
    keywords: 'dự án fullstack, portfolio dự án, nextjs, spring boot, reactjs',
  });
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
