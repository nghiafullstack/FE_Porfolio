'use client';

import { useMutation } from '@tanstack/react-query';
import mediaService from '@/service/mediaService';

export function useUploadFile() {
  return useMutation({
    mutationFn: ({ file, folder }: { file: File; folder: string }) =>
      mediaService.uploadFile(file, folder),
  });
}
