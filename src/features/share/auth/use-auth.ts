'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/common/constants';
import { clearToken, setToken } from '@/common/helpers/token';
import { useToken } from '@/lib/hooks/useToken';
import { authService } from './auth.service';

export function useMe() {
  const token = useToken();
  return useQuery({ queryKey: QUERY_KEYS.ME, queryFn: authService.me, enabled: Boolean(token) });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      // Bỏ dữ liệu của phiên trước rồi mới lưu token mới
      queryClient.removeQueries();
      setToken(data.accessToken);
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return () => {
    clearToken();
    queryClient.removeQueries();
  };
}
