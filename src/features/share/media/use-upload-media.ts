'use client';

import { useMutation } from '@tanstack/react-query';
import { request } from '@/common/fetch';
import type { UploadedMedia } from '@/common/interfaces';

export const MAX_UPLOAD_MB = 10;

export function useUploadMedia(folder: string) {
  return useMutation({
    mutationFn: (file: File) => {
      if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
        throw new Error(`"${file.name}" lớn hơn ${MAX_UPLOAD_MB} MB.`);
      }
      const body = new FormData();
      body.append('file', file);
      body.append('folder', folder);
      return request<UploadedMedia>('/media/upload', {
        method: 'POST',
        body,
        auth: true,
        timeout: 120_000,
      });
    },
  });
}
