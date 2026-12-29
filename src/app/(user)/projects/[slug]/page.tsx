import { cache } from 'react';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { notFound } from 'next/navigation';
import { PATH, SITE } from '@/common/constants';
import { makeQueryClient } from '@/common/providers/query-client';
import { projectQueries } from '@/features/share/project/project.queries';
import { projectService } from '@/features/share/project/project.service';
import { buildMetadata } from '@/features/share/seo/build-metadata';
import ProjectDetail from './components/ProjectDetail';

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Backend trả 500 khi không có dự án, giống hệt lúc máy chủ lỗi. Vì vậy tìm trong danh sách
 * đã xuất bản: tải được danh sách mà không thấy slug thì mới chắc là 404.
 */
const findProject = cache(async (slug: string) => {
  const find = async (fresh: boolean) => {
    const projects = await projectService.getPublished(fresh).catch(() => null);
    return projects ? projects.find((project) => project.slug === slug) : null;
  };
  // Không thấy trong bản cache thì hỏi lại backend, để dự án vừa đăng mở được ngay
  const project = (await find(false)) ?? (await find(true));
  return project === undefined ? notFound() : project;
});

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = await findProject(slug);
  return buildMetadata(`${PATH.PROJECTS}/${slug}`, {
    title: `${project?.title ?? 'Dự án'} | ${SITE.name}`,
    description: project?.shortDescription || `Dự án của ${SITE.name}`,
    image: project?.thumbnail,
  });
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await findProject(slug);

  const queryClient = makeQueryClient();
  await queryClient.prefetchQuery(projectQueries.published());
  if (project) queryClient.setQueryData(projectQueries.bySlug(slug).queryKey, project);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProjectDetail slug={slug} />
    </HydrationBoundary>
  );
}
