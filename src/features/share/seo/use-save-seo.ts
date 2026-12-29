'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/common/constants';
import { seoService } from './seo.service';

export function useSaveSeo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: seoService.save,
    onSuccess: (data) => queryClient.setQueryData(QUERY_KEYS.SEO(data.pageUrl), data),
  });
}
