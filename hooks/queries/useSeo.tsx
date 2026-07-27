'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import seoService from '@/service/seoService';
import { queryKeys } from '@/lib/queryKeys';
import { SeoMetadata } from '@/type/seo';

/** SEO động theo từng đường dẫn, dùng cho H1 / mô tả hiển thị trên trang. */
export function useSeo(url: string) {
  return useQuery<SeoMetadata | null>({
    queryKey: queryKeys.seo.byUrl(url),
    queryFn: () => seoService.getSeoByUrl(url),
    staleTime: 10 * 60 * 1000,
  });
}

export function useSaveSeo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: SeoMetadata) => seoService.saveSeo(data),
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.seo.byUrl(data.pageUrl), data);
      queryClient.invalidateQueries({ queryKey: queryKeys.seo.all });
    },
  });
}
