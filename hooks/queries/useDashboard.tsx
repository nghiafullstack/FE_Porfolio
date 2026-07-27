'use client';

import { useQuery } from '@tanstack/react-query';
import dashboardService from '@/service/dashboardService';
import { queryKeys } from '@/lib/queryKeys';
import { DashboardSummaryResponse } from '@/type/dashboard';

export function useDashboardSummary() {
  return useQuery<DashboardSummaryResponse>({
    queryKey: queryKeys.dashboard.summary(),
    queryFn: () => dashboardService.getAll(),
  });
}
