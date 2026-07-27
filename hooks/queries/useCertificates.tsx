'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import certificateService from '@/service/certificateService';
import { queryKeys } from '@/lib/queryKeys';
import { CertificateRequest, CertificateResponse } from '@/type/certificate';

export function useCertificates() {
  return useQuery<CertificateResponse[]>({
    queryKey: queryKeys.certificates.list(),
    queryFn: () => certificateService.getAll(),
    select: (data) =>
      [...(data ?? [])].sort(
        (a, b) => new Date(b.issueDate ?? 0).getTime() - new Date(a.issueDate ?? 0).getTime(),
      ),
  });
}

export function useCreateCertificate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CertificateRequest) => certificateService.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.certificates.all }),
  });
}
