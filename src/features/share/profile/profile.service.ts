import { request } from '@/common/fetch';
import type { SiteProfile } from '@/common/interfaces';

export const profileService = {
  get: () => request<SiteProfile>('/profile'),
  save: (body: SiteProfile) =>
    request<SiteProfile>('/profile', { method: 'PUT', body, auth: true }),
};
