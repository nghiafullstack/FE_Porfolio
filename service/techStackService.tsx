import fetchData from '../lib/fetchData';
import { TechStackRequest, TechStackResponse } from '../type/techstack';

const techStackService = {
  // Lấy toàn bộ danh sách công nghệ
  getAll: (): Promise<TechStackResponse[]> => {
    return fetchData.get('/tech-stacks');
  },

  // Tạo mới một công nghệ
  create: (data: TechStackRequest): Promise<TechStackResponse> => {
    return fetchData.post('/tech-stacks', data);
  },

  // Xóa công nghệ theo ID
  delete: (id: number): Promise<void> => {
    return fetchData.delete(`/tech-stacks/${id}`);
  }
};

export default techStackService;
