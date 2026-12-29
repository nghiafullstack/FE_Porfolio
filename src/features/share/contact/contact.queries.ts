import { queryOptions } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/common/constants';
import { contactService } from './contact.service';

export const contactQueries = {
  all: () =>
    queryOptions({
      queryKey: QUERY_KEYS.CONTACTS,
      queryFn: contactService.getAll,
      select: (items) =>
        [...items].sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? '')),
    }),
};
