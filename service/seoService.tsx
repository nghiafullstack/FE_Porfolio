import fetchData from '../lib/fetchData';
import { SeoMetadata } from '../type/seo';

const seoService = {
  // Lấy SEO theo URL
  getSeoByUrl: (url: string): Promise<SeoMetadata> => {
    return fetchData.get('/seo', { params: { url } });
  },

  // Lưu hoặc cập nhật SEO (Upsert)
  saveSeo: (data: SeoMetadata): Promise<SeoMetadata> => {
    return fetchData.post('/seo', data);
  }
};

export default seoService;
