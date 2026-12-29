'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { PATH, SITE } from '@/common/constants';
import ProjectCard from '@/components/shared/ProjectCard';
import { Skeleton } from '@/components/ui/skeleton';
import { projectQueries } from '@/features/share/project/project.queries';

export default function ProjectSection() {
  const { data: projects = [], isPending } = useQuery(projectQueries.published());

  return (
    <section className="container py-20 sm:py-28">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="section-title">Dự án</h2>
        {projects.length > 3 ? (
          <Link href={PATH.PROJECTS} className="text-link">
            Xem cả {projects.length} dự án
          </Link>
        ) : null}
      </div>

      {isPending ? (
        <Skeleton className="mt-10 aspect-[21/9] w-full" />
      ) : projects.length === 0 ? (
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted">
          Tôi đang viết lại phần giới thiệu dự án. Trong lúc chờ, bạn có thể xem mã nguồn trên{' '}
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="text-link">
            GitHub
          </a>{' '}
          hoặc{' '}
          <Link href={PATH.CONTACT} className="text-link">
            nhắn tôi
          </Link>{' '}
          để nghe kể trực tiếp.
        </p>
      ) : (
        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.slice(0, 3).map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              // Dự án đầu tiên chiếm cả hàng, sắp theo thứ tự đặt trong admin
              featured={index === 0}
            />
          ))}
        </div>
      )}
    </section>
  );
}
