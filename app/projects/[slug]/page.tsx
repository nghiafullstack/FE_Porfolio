'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  CalendarDays,
  Database,
  ExternalLink,
  Github,
  Layout,
  Server,
  Wrench,
  PlayCircle,
  Layers,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import SmartImage from '@/components/SmartImage';
import ProjectCard from '@/components/ProjectCard';
import ErrorState from '@/components/ErrorState';
import { Skeleton } from '@/components/ui/skeleton';
import { useProjectBySlug, useProjects } from '@/hooks/queries';
import { MediaType, ProjectMediaResponse } from '@/type/project';
import { TechStackResponse } from '@/type/techstack';
import { formatDate } from '@/lib/utils';

const techGroups = [
  { key: 'FRONTEND', label: 'Giao diện', icon: Layout },
  { key: 'BACKEND', label: 'Xử lý & API', icon: Server },
  { key: 'DATABASE', label: 'Dữ liệu', icon: Database },
  { key: 'TOOL', label: 'Công cụ', icon: Wrench },
  { key: 'OTHERS', label: 'Khác', icon: Layers },
] as const;

function youtubeEmbedUrl(url: string) {
  if (!url.includes('youtube.com') && !url.includes('youtu.be')) return null;
  const id = url.includes('v=') ? url.split('v=')[1]?.split('&')[0] : url.split('/').pop();
  return id ? `https://www.youtube.com/embed/${id}` : null;
}

function MediaBlock({ media, title }: { media: ProjectMediaResponse; title: string }) {
  if (media.mediaType === MediaType.VIDEO) {
    const embed = youtubeEmbedUrl(media.mediaUrl);
    return (
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-muted">
        {embed ? (
          <iframe
            src={embed}
            title={`Video demo ${title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-none"
          />
        ) : (
          <video controls preload="metadata" className="h-full w-full object-cover">
            <source src={media.mediaUrl} type="video/mp4" />
          </video>
        )}
      </div>
    );
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-muted">
      <SmartImage
        src={media.mediaUrl}
        alt={`Ảnh dự án ${title}`}
        sizes="(max-width: 1024px) 100vw, 720px"
        className="object-cover"
      />
    </div>
  );
}

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : undefined;

  const { data: project, isLoading, isError, refetch, isFetching } = useProjectBySlug(slug);
  const { data: allProjects = [] } = useProjects();

  const related = useMemo(
    () => allProjects.filter((item) => item.slug !== slug).slice(0, 3),
    [allProjects, slug],
  );

  const grouped = useMemo(() => {
    const map = new Map<string, TechStackResponse[]>();
    project?.techStacks?.forEach((tech) => {
      map.set(tech.category, [...(map.get(tech.category) ?? []), tech]);
    });
    return map;
  }, [project]);

  if (isLoading) {
    return (
      <div className="container-page px-5 pb-24 pt-28 sm:px-8 md:pt-36">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="mt-8 h-12 w-3/4" />
        <Skeleton className="mt-4 h-5 w-1/2" />
        <Skeleton className="mt-10 aspect-video w-full rounded-2xl" />
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="container-page px-5 pb-24 pt-28 sm:px-8 md:pt-36">
        <ErrorState
          title="Không tìm thấy dự án"
          description="Dự án có thể đã bị gỡ hoặc đường dẫn không đúng. Bạn quay lại danh sách để xem các dự án khác nhé."
          onRetry={() => refetch()}
          isRetrying={isFetching}
        />
        <div className="mt-6 text-center">
          <Link href="/projects" className="text-sm font-medium text-primary hover:underline">
            Quay lại danh sách dự án
          </Link>
        </div>
      </div>
    );
  }

  const gallery = (project.mediaList ?? []).filter((media) => !media.thumbnail);
  const createdAt = formatDate(project.createdAt, 'long');

  return (
    <article className="px-5 pb-24 pt-28 sm:px-8 md:pt-36">
      <div className="container-page">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          Tất cả dự án
        </Link>

        <header className="mt-8 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1 font-medium text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Đang vận hành
            </span>
            {createdAt ? (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                {createdAt}
              </span>
            ) : null}
          </div>

          <h1 className="mt-6 text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                Xem bản demo
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium transition-colors hover:bg-muted"
              >
                <Github className="h-4 w-4" />
                Mã nguồn
              </a>
            ) : null}
          </div>
        </header>

        <div className="relative mt-14 aspect-video overflow-hidden rounded-3xl border border-border bg-muted shadow-lift">
          <SmartImage
            src={project.thumbnail}
            alt={project.title}
            priority
            sizes="(max-width: 1024px) 100vw, 1100px"
            className="object-cover"
          />
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 space-y-16">
            {project.content ? (
              <section>
                <h2 className="mb-6 text-2xl font-semibold tracking-tight">Bài toán & giải pháp</h2>
                <div
                  className="prose-content"
                  dangerouslySetInnerHTML={{ __html: project.content }}
                />
              </section>
            ) : null}

            {gallery.length > 0 ? (
              <section>
                <h2 className="mb-6 flex items-center gap-2 text-2xl font-semibold tracking-tight">
                  <PlayCircle className="h-5 w-5 text-primary" />
                  Hình ảnh & demo
                </h2>
                <div className="space-y-5">
                  {gallery.map((media, index) => (
                    <Reveal key={media.id} delay={index * 60}>
                      <MediaBlock media={media} title={project.title} />
                    </Reveal>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="space-y-6 rounded-2xl border border-border bg-card p-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Vai trò
                </p>
                <p className="mt-1.5 text-sm font-medium">Fullstack Developer</p>
              </div>

              {project.techStacks?.length ? (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Công nghệ
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.techStacks.map((tech) => (
                      <li
                        key={tech.id}
                        className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {tech.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="space-y-2 border-t border-border pt-5">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm font-medium transition-colors hover:text-primary"
                  >
                    Bản demo
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm font-medium transition-colors hover:text-primary"
                  >
                    GitHub
                    <Github className="h-4 w-4" />
                  </a>
                ) : null}
              </div>
            </div>
          </aside>
        </div>

        {/* KIẾN TRÚC CÔNG NGHỆ */}
        {grouped.size > 0 ? (
          <section className="mt-20 border-t border-border pt-16">
            <h2 className="text-2xl font-semibold tracking-tight">Kiến trúc công nghệ</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Các lớp công nghệ được sử dụng trong dự án
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {techGroups.map((group) => {
                const items = grouped.get(group.key);
                if (!items?.length) return null;

                return (
                  <Reveal key={group.key}>
                    <div className="h-full rounded-2xl border border-border bg-card p-6">
                      <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                        <group.icon className="h-5 w-5" />
                      </span>
                      <p className="text-sm font-semibold">{group.label}</p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {items.map((tech) => (
                          <li
                            key={tech.id}
                            className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
                          >
                            {tech.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </section>
        ) : null}

        {/* DỰ ÁN KHÁC */}
        {related.length > 0 ? (
          <section className="mt-20 border-t border-border pt-16">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-2xl font-semibold tracking-tight">Dự án khác</h2>
              <Link href="/projects" className="text-sm font-medium text-primary hover:underline">
                Xem tất cả
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProjectCard key={item.id} project={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
