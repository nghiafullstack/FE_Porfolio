'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/common/constants';
import type { TechStackRequest } from '@/common/interfaces';
import { techStackService } from './tech-stack.service';

/** Có id thì sửa, không có thì thêm mới. */
export function useSaveTechStack(id?: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: TechStackRequest) =>
      id === undefined ? techStackService.create(body) : techStackService.update(id, body),
    onSuccess: () => {
      // Dữ liệu dự án có kèm tên và logo công nghệ nên cũng phải tải lại
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.PROJECTS });
      return queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TECH_STACKS });
    },
  });
}

export function useDeleteTechStack() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: techStackService.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.TECH_STACKS }),
  });
}
