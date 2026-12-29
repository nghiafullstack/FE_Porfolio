import { request } from '@/common/fetch';
import type { SeoMetadata } from '@/common/interfaces';

export const seoService = {
  /** null khi đường dẫn chưa được cấu hình */
  getByUrl: (url: string) => request<SeoMetadata | null>('/seo', { params: { url } }),
  save: (body: SeoMetadata) => request<SeoMetadata>('/seo', { method: 'POST', body, auth: true }),
};
