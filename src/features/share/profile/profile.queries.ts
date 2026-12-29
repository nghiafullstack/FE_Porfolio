import { queryOptions } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/common/constants';
import { profileService } from './profile.service';

export const profileQueries = {
  detail: () => queryOptions({ queryKey: QUERY_KEYS.PROFILE, queryFn: profileService.get }),
};
