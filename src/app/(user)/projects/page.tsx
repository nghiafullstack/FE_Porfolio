import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { PATH, SITE } from '@/common/constants';
import { makeQueryClient } from '@/common/providers/query-client';
import { projectQueries } from '@/features/share/project/project.queries';
import { buildMetadata } from '@/features/share/seo/build-metadata';
import { seoQueries } from '@/features/share/seo/seo.queries';
import ProjectList from './components/ProjectList';

export const revalidate = 60;

export const generateMetadata = () =>
  buildMetadata(PATH.PROJECTS, {
    title: `Dự án | ${SITE.name}`,
    description: `Các sản phẩm web ${SITE.name} đã xây dựng, từ backend đến giao diện.`,
  });

export default async function ProjectsPage() {
  const queryClient = makeQueryClient();
  await Promise.all([
    queryClient.prefetchQuery(projectQueries.published()),
    queryClient.prefetchQuery(seoQueries.byUrl(PATH.PROJECTS)),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProjectList />
    </HydrationBoundary>
  );
}
