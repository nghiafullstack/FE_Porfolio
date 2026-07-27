import fetchData from '../lib/fetchData';
import { ProjectRequest, ProjectResponse } from '../type/project';

const projectService = {
  // Cho khách xem (Chỉ các project đã publish)
  getAllPublished: (): Promise<ProjectResponse[]> => {
    return fetchData.get('/projects');
  },

  // Cho Admin quản lý (Toàn bộ project, bao gồm cả ẩn/hiện)
  getAllForAdmin: (): Promise<ProjectResponse[]> => {
    return fetchData.get('/projects/admin/all');
  },
  getById: (id: number): Promise<ProjectResponse> => {
    return fetchData.get(`/projects/admin/${id}`);
  },

  // Lấy chi tiết theo Slug (Dành cho trang chi tiết Next.js hoặc Admin xem trước)
  getBySlug: (slug: string): Promise<ProjectResponse> => {
    return fetchData.get(`/projects/${slug}`);
  },

  create: (data: ProjectRequest): Promise<ProjectResponse> => {
    return fetchData.post('/projects', data);
  },

  update: (id: number, data: ProjectRequest): Promise<ProjectResponse> => {
    return fetchData.put(`/projects/${id}`, data);
  },

  delete: (id: number): Promise<void> => {
    return fetchData.delete(`/projects/${id}`);
  }
};

export default projectService;
