'use client';

import { useIsMutating, useMutation } from '@tanstack/react-query';
import { request } from '@/common/fetch';
import type { UploadedMedia } from '@/common/interfaces';

export const MAX_UPLOAD_MB = 10;

const UPLOAD_KEY = ['media-upload'];

/** Đang có file tải lên. Form khoá nút lưu lúc này để không lưu thiếu ảnh. */
export const useIsUploading = () => useIsMutating({ mutationKey: UPLOAD_KEY }) > 0;

export function useUploadMedia(folder: string) {
  return useMutation({
    mutationKey: UPLOAD_KEY,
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
