import type { Metadata } from 'next';
import projectService from '@/service/projectService';
import { SITE, SITE_URL } from '@/lib/config';
import { absoluteUrl } from '@/lib/utils';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await projectService.getBySlug(params.slug).catch(() => null);

  if (!project) {
    return {
      title: `Dự án | ${SITE.name}`,
      description: 'Chi tiết dự án fullstack.',
    };
  }

  const url = absoluteUrl(`/projects/${project.slug}`, SITE_URL);
  const title = `${project.title} | ${SITE.name}`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: project.shortDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: 'vi_VN',
      title,
      description: project.shortDescription,
      url,
      ...(project.thumbnail
        ? { images: [{ url: project.thumbnail, width: 1200, height: 630, alt: project.title }] }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: project.shortDescription,
      ...(project.thumbnail ? { images: [project.thumbnail] } : {}),
    },
  };
}

export default function ProjectDetailLayout({ children }: { children: React.ReactNode }) {
  return children;
}
