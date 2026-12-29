import { queryOptions } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/common/constants';
import { certificateService } from './certificate.service';

export const certificateQueries = {
  all: () =>
    queryOptions({
      queryKey: QUERY_KEYS.CERTIFICATES,
      queryFn: certificateService.getAll,
      select: (items) =>
        [...items].sort((a, b) => (b.issueDate ?? '').localeCompare(a.issueDate ?? '')),
    }),
};
