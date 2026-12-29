import { request } from '@/common/fetch';
import type { Project, ProjectRequest } from '@/common/interfaces';

/** Backend đọc cờ ảnh đại diện bằng tên isThumbnail, nhưng trả về bằng tên thumbnail. */
const toBody = (project: ProjectRequest) => ({
  ...project,
  mediaList: project.mediaList.map(({ mediaUrl, mediaType, thumbnail }) => ({
    mediaUrl,
    mediaType,
    isThumbnail: thumbnail,
  })),
});

export const projectService = {
  getPublished: (fresh = false) => request<Project[]>('/projects', { fresh }),
  getBySlug: (slug: string) => request<Project>(`/projects/${encodeURIComponent(slug)}`),
  getAllForAdmin: () => request<Project[]>('/projects/admin/all', { auth: true }),
  getById: (id: number) => request<Project>(`/projects/admin/${id}`, { auth: true }),
  create: (project: ProjectRequest) =>
    request<Project>('/projects', { method: 'POST', body: toBody(project), auth: true }),
  update: (id: number, project: ProjectRequest) =>
    request<Project>(`/projects/${id}`, { method: 'PUT', body: toBody(project), auth: true }),
  remove: (id: number) => request<null>(`/projects/${id}`, { method: 'DELETE', auth: true }),
};
