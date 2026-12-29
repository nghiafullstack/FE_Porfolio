'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/common/constants';
import { profileService } from './profile.service';

export function useSaveProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: profileService.save,
    onSuccess: (data) => queryClient.setQueryData(QUERY_KEYS.PROFILE, data),
  });
}
