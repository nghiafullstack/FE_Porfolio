/**
 * Nguồn duy nhất định nghĩa cache key cho TanStack Query.
 * Dùng chung ở mọi nơi để invalidate không bị lệch key.
 */
export const queryKeys = {
  projects: {
    all: ['projects'] as const,
    list: (scope: 'public' | 'admin') => ['projects', 'list', scope] as const,
    bySlug: (slug: string) => ['projects', 'detail', 'slug', slug] as const,
    byId: (id: number) => ['projects', 'detail', 'id', id] as const,
  },
  certificates: {
    all: ['certificates'] as const,
    list: () => ['certificates', 'list'] as const,
  },
  techStacks: {
    all: ['tech-stacks'] as const,
    list: () => ['tech-stacks', 'list'] as const,
  },
  seo: {
    all: ['seo'] as const,
    byUrl: (url: string) => ['seo', url] as const,
  },
  dashboard: {
    all: ['dashboard'] as const,
    summary: () => ['dashboard', 'summary'] as const,
  },
} as const;
