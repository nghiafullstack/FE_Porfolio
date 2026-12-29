import { queryOptions } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/common/constants';
import { request } from '@/common/fetch';
import type { DashboardSummary } from '@/common/interfaces';

export const dashboardQueries = {
  summary: () =>
    queryOptions({
      queryKey: QUERY_KEYS.DASHBOARD,
      queryFn: () => request<DashboardSummary>('/dashboard/summary', { auth: true }),
    }),
};
