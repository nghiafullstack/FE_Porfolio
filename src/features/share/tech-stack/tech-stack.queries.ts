import { queryOptions } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/common/constants';
import type { TechCategory } from '@/common/interfaces';
import { techStackService } from './tech-stack.service';

export const TECH_CATEGORIES: { value: TechCategory; label: string }[] = [
  { value: 'FRONTEND', label: 'Giao diện' },
  { value: 'BACKEND', label: 'Xử lý và API' },
  { value: 'DATABASE', label: 'Dữ liệu' },
  { value: 'TOOLS', label: 'Công cụ' },
  { value: 'OTHERS', label: 'Khác' },
];

export const techStackQueries = {
  all: () => queryOptions({ queryKey: QUERY_KEYS.TECH_STACKS, queryFn: techStackService.getAll }),
};
