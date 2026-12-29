/** Nguồn duy nhất định nghĩa cache key, dùng chung để invalidate không bị lệch. */
export const QUERY_KEYS = {
  PROJECTS: ['projects'],
  PROJECTS_PUBLIC: ['projects', 'public'],
  PROJECTS_ADMIN: ['projects', 'admin'],
  PROJECT_BY_SLUG: (slug: string) => ['projects', 'slug', slug],
  PROJECT_BY_ID: (id: number) => ['projects', 'id', id],
  CERTIFICATES: ['certificates'],
  TECH_STACKS: ['tech-stacks'],
  SEO: (url: string) => ['seo', url],
  PROFILE: ['profile'],
  CONTACTS: ['contacts'],
  DASHBOARD: ['dashboard'],
  ME: ['me'],
} as const;
