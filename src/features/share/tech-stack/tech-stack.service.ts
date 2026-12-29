import { request } from '@/common/fetch';
import type { TechStack, TechStackRequest } from '@/common/interfaces';

export const techStackService = {
  getAll: () => request<TechStack[]>('/tech-stacks'),
  create: (body: TechStackRequest) =>
    request<TechStack>('/tech-stacks', { method: 'POST', body, auth: true }),
  update: (id: number, body: TechStackRequest) =>
    request<TechStack>(`/tech-stacks/${id}`, { method: 'PUT', body, auth: true }),
  remove: (id: number) => request<null>(`/tech-stacks/${id}`, { method: 'DELETE', auth: true }),
};
