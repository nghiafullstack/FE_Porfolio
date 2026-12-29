import { QueryClient } from '@tanstack/react-query';
import { ApiError } from '@/common/fetch';

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        refetchOnWindowFocus: false,
        // Lỗi 4xx thử lại cũng vô ích, chỉ thử lại khi mất mạng hoặc máy chủ lỗi.
        // Trên server thì không thử lại để trang không bị treo khi API sập.
        retry: (count, error) =>
          typeof window !== 'undefined' &&
          !(error instanceof ApiError && error.status >= 400 && error.status < 500) &&
          count < 2,
      },
    },
  });
}
