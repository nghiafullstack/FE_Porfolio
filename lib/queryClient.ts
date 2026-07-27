import { QueryClient } from '@tanstack/react-query';
import { ApiError } from './fetchData';

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Dữ liệu portfolio đổi rất chậm nên cache lâu, đỡ gọi API lặp lại
        staleTime: 5 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => {
          // 4xx thì retry vô nghĩa, chỉ thử lại với lỗi mạng / 5xx
          if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
            return false;
          }
          return failureCount < 2;
        },
      },
      mutations: {
        retry: false,
      },
    },
  });
}
