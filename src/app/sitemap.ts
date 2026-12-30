import type { MetadataRoute } from 'next';
import { PATH, SITE_URL } from '@/common/constants';
import { projectService } from '@/features/share/project/project.service';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await projectService.getPublished().catch(() => []);
  const pages = ['', PATH.PROJECTS, PATH.CERTIFICATES, PATH.CONTACT, PATH.PRIVACY, PATH.TERMS];

  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...projects.map((project) => ({
      url: `${SITE_URL}${PATH.PROJECTS}/${project.slug}`,
      // API trả giờ không kèm múi giờ, sai chuẩn sitemap nên chỉ lấy phần ngày
      lastModified: (project.updatedAt ?? project.createdAt)?.slice(0, 10),
    })),
  ];
}
