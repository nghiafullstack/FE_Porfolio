'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import techStackService from '@/service/techStackService';
import { queryKeys } from '@/lib/queryKeys';
import { TechStackRequest, TechStackResponse } from '@/type/techstack';

export function useTechStacks() {
  return useQuery<TechStackResponse[]>({
    queryKey: queryKeys.techStacks.list(),
    queryFn: () => techStackService.getAll(),
    staleTime: 30 * 60 * 1000,
  });
}

export function useCreateTechStack() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TechStackRequest) => techStackService.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.techStacks.all }),
  });
}

export function useDeleteTechStack() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => techStackService.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.techStacks.all }),
  });
}
