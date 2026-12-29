import { queryOptions } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/common/constants';
import type { Project } from '@/common/interfaces';
import { projectService } from './project.service';

const byOrder = (projects: Project[]) =>
  [...projects].sort(
    (a, b) =>
      a.sortOrder - b.sortOrder ||
      new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime()
  );

/** Khai báo riêng khỏi hook để server prefetch được bằng đúng key và hàm gọi này. */
export const projectQueries = {
  published: () =>
    queryOptions({
      queryKey: QUERY_KEYS.PROJECTS_PUBLIC,
      queryFn: () => projectService.getPublished(),
      select: byOrder,
    }),
  bySlug: (slug: string) =>
    queryOptions({
      queryKey: QUERY_KEYS.PROJECT_BY_SLUG(slug),
      queryFn: () => projectService.getBySlug(slug),
    }),
  admin: () =>
    queryOptions({
      queryKey: QUERY_KEYS.PROJECTS_ADMIN,
      queryFn: projectService.getAllForAdmin,
      select: byOrder,
    }),
  byId: (id: number) =>
    queryOptions({
      queryKey: QUERY_KEYS.PROJECT_BY_ID(id),
      queryFn: () => projectService.getById(id),
    }),
};
