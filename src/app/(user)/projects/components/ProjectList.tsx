'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { PATH } from '@/common/constants';
import PageHeading from '@/components/shared/PageHeading';
import ProjectCard from '@/components/shared/ProjectCard';
import { EmptyState, ErrorState } from '@/components/shared/StateMessage';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { projectQueries } from '@/features/share/project/project.queries';
import { seoQueries } from '@/features/share/seo/seo.queries';
import { cn } from '@/lib/utils';

export default function ProjectList() {
  const { data: seo } = useQuery(seoQueries.byUrl(PATH.PROJECTS));
  const { data: projects = [], isPending, error, refetch } = useQuery(projectQueries.published());
  const [tech, setTech] = useState<string | null>(null);

  const techNames = [...new Set(projects.flatMap((p) => p.techStacks.map((t) => t.name)))].sort();
  const visible = tech
    ? projects.filter((p) => p.techStacks.some((t) => t.name === tech))
    : projects;

  return (
    <>
      <PageHeading title={seo?.h1Override?.trim() || 'Dự án đã làm'}>
        Mỗi dự án kể bài toán, cách giải quyết và công nghệ phía sau.
      </PageHeading>

      <div className="container pb-24">
        {isPending ? (
          <div className="grid gap-8 md:grid-cols-2">
            <Skeleton className="aspect-[16/10]" />
            <Skeleton className="aspect-[16/10]" />
          </div>
        ) : error ? (
          <ErrorState message={error.message} onRetry={() => refetch()} />
        ) : projects.length === 0 ? (
          <EmptyState
            title="Các dự án đang được cập nhật"
            description="Bạn muốn xem sản phẩm tương tự với nhu cầu của mình? Nhắn tôi, tôi gửi trực tiếp."
            action={
              <Button asChild>
                <Link href={PATH.CONTACT}>Nhắn cho tôi</Link>
              </Button>
            }
          />
        ) : (
          <>
            {techNames.length > 1 ? (
              <div
                role="group"
                aria-label="Lọc theo công nghệ"
                className="mb-10 flex flex-wrap gap-2"
              >
                {[null, ...techNames].map((name) => (
                  <button
                    key={name ?? 'all'}
                    type="button"
                    aria-pressed={tech === name}
                    onClick={() => setTech(name)}
                    className={cn(
                      'rounded-md border px-3.5 py-2 text-sm transition-colors',
                      tech === name
                        ? 'border-foreground bg-foreground text-background'
                        : 'bg-surface text-muted hover:border-foreground/40 hover:text-foreground'
                    )}
                  >
                    {name ?? 'Tất cả'}
                  </button>
                ))}
              </div>
            ) : null}
            <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
              {visible.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
