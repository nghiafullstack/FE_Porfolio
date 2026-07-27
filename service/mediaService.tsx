import fetchData from '../lib/fetchData';

const mediaService = {
  uploadFile: async (file: File, folder: string): Promise<{ url: string; secure_url: string }> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);

    // Không set Content-Type: fetch tự sinh boundary cho multipart/form-data
    return fetchData.post('/media/upload', formData, { timeout: 60_000 });
  },
};

export default mediaService;
