'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/common/constants';
import type { ProjectRequest } from '@/common/interfaces';
import { projectService } from './project.service';

function useRefreshProjects() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROJECTS });
}

/** Có id thì cập nhật, không có thì tạo mới. */
export function useSaveProject(id?: number) {
  return useMutation({
    mutationFn: (body: ProjectRequest) =>
      id ? projectService.update(id, body) : projectService.create(body),
    onSuccess: useRefreshProjects(),
  });
}

export function useDeleteProject() {
  return useMutation({ mutationFn: projectService.remove, onSuccess: useRefreshProjects() });
}
