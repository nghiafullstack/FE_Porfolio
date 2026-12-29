'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight } from 'lucide-react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { PATH } from '@/common/constants';
import { formatMonth } from '@/common/helpers/format';
import SmartImage from '@/components/shared/SmartImage';
import { ErrorState } from '@/components/shared/StateMessage';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { projectQueries } from '@/features/share/project/project.queries';
import { TECH_CATEGORIES } from '@/features/share/tech-stack/tech-stack.queries';
import MediaItem from './MediaItem';

export default function ProjectDetail({ slug }: { slug: string }) {
  const { data: project, isPending, error, refetch } = useQuery(projectQueries.bySlug(slug));
  const { data: allProjects = [] } = useQuery(projectQueries.published());

  if (isPending) {
    return (
      <div className="container pb-24 pt-40">
        <Skeleton className="h-14 w-2/3" />
        <Skeleton className="mt-10 aspect-video w-full" />
      </div>
    );
  }
  if (error) {
    return (
      <div className="container pb-24 pt-40">
        <ErrorState message={error.message} onRetry={() => refetch()} />
      </div>
    );
  }

  const index = allProjects.findIndex((item) => item.slug === slug);
  const next = allProjects.length > 1 ? allProjects[(index + 1) % allProjects.length] : null;
  // Ảnh trùng ảnh bìa đã hiện ở đầu trang rồi
  const gallery = project.mediaList.filter((media) => media.mediaUrl !== project.thumbnail);
  const techGroups = TECH_CATEGORIES.map((category) => ({
    ...category,
    names: project.techStacks.filter((t) => t.category === category.value).map((t) => t.name),
  })).filter((group) => group.names.length > 0);

  // Link đầu tiên có được làm nút chính
  const links = [
    { label: 'Mở trang thật', href: project.demoUrl },
    { label: 'Tải trên App Store', href: project.appStoreUrl },
    { label: 'Tải trên Google Play', href: project.googlePlayUrl },
    { label: 'Xem mã nguồn', href: project.githubUrl },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));
  const platforms = [project.appStoreUrl && 'iOS', project.googlePlayUrl && 'Android'].filter(
    Boolean
  );

  return (
    <article>
      <header className="container pb-12 pt-32 sm:pt-40">
        <Link href={PATH.PROJECTS} className="text-link">
          Tất cả dự án
        </Link>
        <h1 className="page-title mt-6 max-w-[20ch]">{project.title}</h1>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted">
          {project.shortDescription}
        </p>
        {links.length > 0 ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {links.map((link, i) => (
              <Button key={link.label} asChild variant={i === 0 ? 'primary' : 'outline'}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} <ArrowUpRight />
                </a>
              </Button>
            ))}
          </div>
        ) : null}
      </header>

      <div className="container">
        <div className="relative aspect-video overflow-hidden rounded-lg border bg-surface">
          <SmartImage src={project.thumbnail} alt={`Ảnh bìa ${project.title}`} priority />
        </div>
      </div>

      <div className="container grid gap-12 py-16 lg:grid-cols-[1fr_17rem] lg:gap-20">
        <div className="min-w-0">
          {project.content ? (
            <div className="prose-content">
              <Markdown remarkPlugins={[remarkGfm]}>{project.content}</Markdown>
            </div>
          ) : null}
          {gallery.length > 0 ? (
            <div className="mt-12 space-y-6 first:mt-0">
              {gallery.map((media) => (
                <MediaItem key={media.id ?? media.mediaUrl} media={media} title={project.title} />
              ))}
            </div>
          ) : null}
        </div>

        <aside className="row-start-1 lg:col-start-2">
          <dl className="grid gap-6 sm:grid-cols-2 lg:sticky lg:top-24 lg:grid-cols-1">
            {project.createdAt ? (
              <div className="border-t pt-3">
                <dt className="text-sm text-muted">Đăng</dt>
                <dd className="mt-1 font-medium">{formatMonth(project.createdAt)}</dd>
              </div>
            ) : null}
            {project.hasMobileApp ? (
              <div className="border-t pt-3">
                <dt className="text-sm text-muted">App mobile</dt>
                <dd className="mt-1 font-medium">{platforms.join(', ') || 'Có'}</dd>
              </div>
            ) : null}
            {techGroups.map((group) => (
              <div key={group.value} className="border-t pt-3">
                <dt className="text-sm text-muted">{group.label}</dt>
                <dd className="mt-1 font-medium">{group.names.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {next ? (
        <div className="border-t">
          <Link
            href={`${PATH.PROJECTS}/${next.slug}`}
            className="container group block py-14 sm:py-20"
          >
            <span className="text-muted">Dự án tiếp theo</span>
            <span className="mt-2 block font-display text-3xl font-semibold decoration-primary decoration-2 underline-offset-8 group-hover:underline sm:text-4xl">
              {next.title}
            </span>
          </Link>
        </div>
      ) : null}
    </article>
  );
}
