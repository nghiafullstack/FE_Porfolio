import { request } from '@/common/fetch';
import type { Certificate, CertificateRequest } from '@/common/interfaces';

export const certificateService = {
  getAll: () => request<Certificate[]>('/certificates'),
  create: (body: CertificateRequest) =>
    request<Certificate>('/certificates', { method: 'POST', body, auth: true }),
  update: (id: number, body: CertificateRequest) =>
    request<Certificate>(`/certificates/${id}`, { method: 'PUT', body, auth: true }),
  remove: (id: number) => request<null>(`/certificates/${id}`, { method: 'DELETE', auth: true }),
};
