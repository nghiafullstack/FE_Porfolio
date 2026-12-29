import { queryOptions } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/common/constants';
import { seoService } from './seo.service';

export const seoQueries = {
  byUrl: (url: string) =>
    queryOptions({ queryKey: QUERY_KEYS.SEO(url), queryFn: () => seoService.getByUrl(url) }),
};
