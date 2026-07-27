'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import projectService from '@/service/projectService';
import { queryKeys } from '@/lib/queryKeys';
import { ProjectRequest, ProjectResponse } from '@/type/project';

/** Danh sách dự án. isAdmin = true sẽ lấy cả dự án chưa publish. */
export function useProjects(isAdmin = false) {
  return useQuery<ProjectResponse[]>({
    queryKey: queryKeys.projects.list(isAdmin ? 'admin' : 'public'),
    queryFn: () => (isAdmin ? projectService.getAllForAdmin() : projectService.getAllPublished()),
    select: (data) =>
      [...(data ?? [])].sort(
        (a, b) =>
          (a.sortOrder ?? 0) - (b.sortOrder ?? 0) ||
          new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime(),
      ),
  });
}

export function useProjectBySlug(slug?: string) {
  return useQuery<ProjectResponse>({
    queryKey: queryKeys.projects.bySlug(slug ?? ''),
    queryFn: () => projectService.getBySlug(slug as string),
    enabled: Boolean(slug),
  });
}

export function useProjectById(id?: number) {
  return useQuery<ProjectResponse>({
    queryKey: queryKeys.projects.byId(id ?? 0),
    queryFn: () => projectService.getById(id as number),
    enabled: Boolean(id),
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ProjectRequest) => projectService.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.projects.all }),
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: ProjectRequest }) =>
      projectService.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.projects.all }),
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => projectService.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.projects.all }),
  });
}
