'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/common/constants';
import type { CertificateRequest } from '@/common/interfaces';
import { certificateService } from './certificate.service';

/** Có id thì sửa, không có thì thêm mới. */
export function useSaveCertificate(id?: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: CertificateRequest) =>
      id === undefined ? certificateService.create(body) : certificateService.update(id, body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CERTIFICATES }),
  });
}

export function useDeleteCertificate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: certificateService.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CERTIFICATES }),
  });
}
